# Security Specification — Guestbook (`/guestbook/{entryId}`)

## 1. Data Invariants
1. Every document in `/guestbook/{entryId}` has the exact keys `name`, `message`, `parentId`, `isOwner`, `ownerUid`, and `createdAt` (no shadow fields).
2. `name` is a non-empty string between 1 and 40 characters.
3. `message` is a non-empty string between 1 and 1000 characters.
4. `parentId` is either `null` (top-level comment) or a valid ID string matching `^[a-zA-Z0-9_\-]+$` (<= 128 chars) referencing an existing top-level comment (`parent.parentId == null`, preventing deep nesting or orphaned replies).
5. `createdAt` MUST equal `request.time` (server timestamp only).
6. Guest writes (`isOwner == false`) MUST set `ownerUid == null`.
7. Owner writes (`isOwner == true`) require verified Google Auth (`request.auth != null && request.auth.token.email_verified == true`), an allowlisted owner email (`zaskiaskibidi@gmail.com` or `anggasubekti996@gmail.com`), and `ownerUid == request.auth.uid`.
8. Documents are immutable after creation (`allow update: if false`).
9. Only the verified Owner may delete any document (`allow delete: if isOwner() && isValidId(entryId)`).
10. Public `list` queries are explicitly bounded (`request.query.limit <= 100`) and constrained to valid entries (`resource.data.name is string && resource.data.message is string && resource.data.createdAt is timestamp`).

## 2. "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Owner Badge Spoof (Unauthenticated)**: `{ name: "Hacker", message: "Fake owner", parentId: null, isOwner: true, ownerUid: null, createdAt: <server> }`
2. **Owner Badge Spoof (Non-owner Auth)**: Signed in as `random@gmail.com` with `isOwner: true, ownerUid: randomUid`.
3. **Email Unverified Owner Spoof**: Signed in as `anggasubekti996@gmail.com` with `email_verified: false`.
4. **Shadow / Ghost Field Injection**: Valid guest payload plus `isAdmin: true` or `badge: "MOD"`.
5. **Oversized Message (> 1000 chars)**: `message` containing 1,001 characters.
6. **Oversized Name (> 40 chars)**: `name` containing 41 characters.
7. **Empty Message / Name**: `name: ""` or `message: ""`.
8. **Fake Client Timestamp**: `createdAt` set to a past/future Date instead of `request.time`.
9. **Orphaned / Invalid Parent Reply**: `parentId: "non-existent-id"` or `parentId: "bad/../id!"`.
10. **Multi-level Nesting Attack**: Replying to a reply (`parent.parentId != null`).
11. **Guest Mutating `ownerUid`**: Guest post with `isOwner: false, ownerUid: "fake-uid-123"`.
12. **Unauthorized Update / Delete**: Any client calling `updateDoc` or non-owner calling `deleteDoc`.
