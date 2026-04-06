# Prompt: Admin UI + Paid Multiplayer Unlock (Manual Payment + Receipt)

Use this document as the **full specification** to implement an **admin dashboard**, a **multiplayer paywall** for end users, and a **manual payment confirmation** flow. Stack assumption: **Supabase** (Postgres, Storage, Realtime, optional Edge Functions) + existing **VS Code extension / webview** game client.

---

## 1. Product goals

1. **Multiplayer is locked by default** for all users until their account is marked as **multiplayer unlocked** after verified payment.
2. Users **do not pay inside the app** with a card API (initial version). They pay **manually** (bank transfer, PayPal sent externally, etc.), then **upload a receipt** (image/PDF) and enter the **amount paid** (and any reference note).
3. **Admins** see **unlock requests** in a dedicated **Admin UI**, review the receipt, and **Confirm** or **Reject**.
4. On **Confirm**, the user’s client should **unlock multiplayer automatically** (no app restart required if possible) via **Realtime** or next sync.

---

## 2. What the admin UI must do

### 2.1 User overview

- Show a **paginated list of users** (pilots) derived from your existing identity model:
  - **Display name** (and/or pilot name from `lot_games` profile if that’s the source of truth).
  - **Stable user id** (Supabase `auth.users.id` if using auth, or `install_id` / custom `user_id` if anonymous — **pick one canonical id** and document it).
  - **Multiplayer status**: `locked` | `unlocked` (and optional `pending_review`).
- Show **counts** useful for admin:
  - Total registered / known users (define what “user” means: auth account vs install).
  - Count **pending** unlock requests.
  - Count **unlocked** users.

> Clarification for implementers: If the product only has **anonymous installs**, map “user” to **`install_id`** + **display name** from your pilot table; admin still needs a stable key to attach unlock state and requests.

### 2.2 Unlock request queue

For each **payment / unlock request**, show:

| Field | Notes |
|--------|--------|
| Submitted at | Timestamp |
| User display name + id | Link to user detail |
| Declared amount | Number + currency (default one currency, e.g. USD or local) |
| Payment method / note | Short text from user |
| Receipt file | Thumbnail + link to full file in Storage |
| Status | `pending` / `approved` / `rejected` |
| Admin notes | Internal, optional |

**Actions:**

- **Confirm** → set request `approved`, set user `multiplayer_unlocked = true` (and `unlocked_at`, `unlocked_by_admin_id` if using admin auth).
- **Reject** → set `rejected`, optional reason shown or not to user (product decision).

### 2.3 Admin access control

- **Only** users with `role = admin` (or membership in an `admins` table) can open the Admin UI and call admin RPCs.
- Do **not** expose unlock approval through anon key from the game client.
- Prefer **service role** on a **separate admin web app** (hosted dashboard), or **Edge Function** with **verify_jwt** + admin claim, or **Supabase RLS** with a dedicated `is_admin()` function reading from `admin_users`.

---

## 3. End-user flow (in the game / extension)

1. User opens **Multiplayer** → if not unlocked, show **paywall screen**:
   - Short explanation: multiplayer is premium; pay via [instructions], then submit proof.
   - Form: **amount**, **currency** (if needed), **optional transaction id**, **receipt upload** (file), **submit**.
2. After submit → status **“Pending review”**; multiplayer stays **locked**.
3. When admin **confirms** → user sees **unlocked** on next **Realtime event** or within a few seconds if subscribing to a `user_entitlements` row or `profiles` column.
4. If **rejected** → notify user (toast + message in paywall UI) with generic text (“Could not verify payment”).

---

## 4. Suggested database schema (Supabase)

Implementers should add a migration; names can be adjusted but concepts stay.

### 4.1 User entitlement

```sql
-- Example: extend existing pilot/profile table OR new table keyed by user/install
-- multiplayer_unlocked boolean default false
-- multiplayer_unlocked_at timestamptz
-- multiplayer_unlock_reason text  -- optional: 'payment_approved', 'admin_grant'
```

Or dedicated table:

```sql
create table public.lot_games_entitlements (
  user_key text primary key,  -- auth user id uuid as text, or install_id
  multiplayer_unlocked boolean not null default false,
  updated_at timestamptz not null default now()
);
```

### 4.2 Unlock requests

```sql
create table public.lot_games_unlock_requests (
  id uuid primary key default gen_random_uuid(),
  user_key text not null,
  display_name text,
  amount numeric not null,
  currency text not null default 'USD',
  payer_note text,
  receipt_storage_path text not null,  -- Supabase Storage path
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
```

### 4.3 Admin users

```sql
create table public.lot_games_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
```

**RLS:**

- `unlock_requests`: **insert** allowed for authenticated user **only for own `user_key`** (or disable insert from client and use Edge Function with upload — stricter).
- **select/update** on requests: **only admins**.
- `entitlements`: user can **select own** row; **update** only via **security definer RPC** called after admin approval (not from client directly).

---

## 5. Storage (receipts)

- Bucket: `payment-receipts` (private).
- Path pattern: `{user_key}/{request_id}.ext`
- Upload: **signed upload URL** from Edge Function or **authenticated upload** with RLS policy limiting path prefix to `user_key`.
- Admin UI: use **signed download URL** or service role to view files.

---

## 6. Backend logic (RPC / Edge Function)

### 6.1 User: `submit_unlock_request`

- Input: amount, currency, note, `receipt_path` (after upload) or file handled in one shot in Edge Function.
- Validates: one **pending** request per user optional (product rule).
- Inserts row `status = pending`.

### 6.2 Admin: `admin_list_unlock_requests` / `admin_list_users`

- **Security definer**, checks `exists(select 1 from lot_games_admins where user_id = auth.uid())`.
- Returns joined data for the admin UI.

### 6.3 Admin: `admin_confirm_unlock_request(request_id uuid)`

- Transaction:
  1. Lock request row; ensure `pending`.
  2. Set `status = approved`, `reviewed_by`, `reviewed_at`.
  3. Set `entitlements.multiplayer_unlocked = true` for that `user_key`.

### 6.4 Admin: `admin_reject_unlock_request(request_id uuid, note text)`

- Same pattern; do **not** unlock.

---

## 7. Real-time unlock on the user client

- Enable **Supabase Realtime** on `lot_games_entitlements` (or profile table column).
- Game webview subscribes: `postgres_changes` on own `user_key` row when multiplayer modal opens or on app boot.
- On `multiplayer_unlocked === true` → set local flag, hide paywall, enable Multiplayer UI.

If Realtime is not available in webview CSP, fallback: **poll** `get_my_entitlement` every 30s while paywall visible.

---

## 8. Admin UI stack (recommended)

- **Separate small app**: Vite + React (or Next.js) deployed on Vercel/Netlify.
- **Supabase JS** with **auth** (email magic link or Google) **only for admins**.
- **Never** ship service role key to the game extension; only the admin app (server-side or build-time env) if using service role — prefer **admin JWT + RLS** instead.

**Pages:**

1. **Login** (admin only).
2. **Dashboard**: counts + link to queues.
3. **Users**: table with display name, id, unlock status.
4. **Unlock requests**: table + detail drawer (receipt preview, Confirm / Reject).

---

## 9. Security & anti-abuse

- Rate-limit **submit** per `user_key`.
- Max file size and allowed MIME types for receipts.
- Admins must be **explicitly seeded** in `lot_games_admins` (SQL insert).
- Audit log optional: `admin_actions` table (who confirmed what, when).

---

## 10. Acceptance criteria (checklist)

- [ ] New user: Multiplayer shows **paywall**; cannot start matchmaking until unlocked.
- [ ] User submits amount + receipt → appears in admin queue as **pending**.
- [ ] Admin **Confirm** → DB shows user **unlocked**; game client receives update and **Multiplayer works** without reinstall.
- [ ] Admin **Reject** → user stays locked; sensible UI feedback.
- [ ] Non-admin cannot list all users, cannot approve requests, cannot read others’ receipts.
- [ ] Admin can see **user counts** and list by **display name** (and id).

---

## 11. Integration notes for this repo (`lot-code-game`)

- **Gate** `syncMpCloudUiVisibility`, duel panel, and `connectMp` / `createDuelBattleFlow` behind `entitlements.multiplayer_unlocked` (or equivalent flag from Supabase).
- **Paywall UI**: new modal or section in Multiplayer flow before `mp-duel-panel` is usable.
- Reuse existing **Supabase URL + anon key** from settings; entitlement reads use same client with RLS.
- Document in README: how to **seed first admin** and open the **admin dashboard URL**.

---

## 12. Optional future work (out of scope for v1)

- In-app Stripe / PayPal → auto-approve on webhook.
- Subscription expiry.
- Regional pricing.

---

*End of prompt — hand this file to an engineer or AI agent to implement the schema, RLS, RPCs, admin app, and client paywall + Realtime hook.*
