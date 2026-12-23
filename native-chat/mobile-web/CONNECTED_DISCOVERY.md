# Activate connected Discover

The mobile app calls GET /api/social?recommend=connections. The server applies eligibility before the profile limit. The normal directory, username lookup, QR lookup, friends and requests remain separate. A client connected to an older server shows an update message and no suggestions.

## Provider setup

Use the public HTTPS origin of the Express backend, without a trailing slash or /api. Register these exact web redirects, substituting the correct host.

| Service | Web redirect | Provider setup |
|---|---|---|
| Google | https://api.example.test/api/social/connections/google/callback | Enable the People API. Create a Web application OAuth client. Configure consent for openid, email and https://www.googleapis.com/auth/contacts.readonly. Add test users while in testing. |
| Facebook | https://api.example.test/api/social/connections/facebook/callback | Configure Facebook Login for web with email and user_friends. Use the same Meta app for both accounts. Test with approved app roles and eligible friends. |

Set these variables in the backend secret manager only. No provider secret belongs in Expo config, the generated bundle or an EXPO_PUBLIC variable.

| Name | Value |
|---|---|
| DISCOVERY_PUBLIC_ORIGIN | HTTPS backend origin |
| DISCOVERY_MATCH_KEY | Stable, independent high-entropy secret of at least 32 characters shared across backend instances. Rotating it invalidates existing matches. |
| GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET | Google Web client credentials |
| FACEBOOK_APP_ID, FACEBOOK_APP_SECRET | Facebook Login credentials |
| FACEBOOK_GRAPH_VERSION | Supported Graph version for this Meta app, including the leading v |

Ensure Mongoose creates the unique and TTL indexes for DiscoveryLink and DiscoveryFlow. Suppress callback query strings in reverse-proxy and hosting logs. Complete the providers' applicable consent, privacy, data deletion and review requirements before public rollout. Do not enable a provider until its redirect and credentials are ready.

## Matching and consent

1. Sign in with a synthetic account. Open Discover, Connect accounts and choose a service. The system browser handles provider credentials. The returned email must match that user's signup email after trimming and lowercasing. Google must return a verified email. No plus-tag or dot rewriting is performed.
2. Return to NexChat and enter the eight-digit browser code once within ten minutes of starting. Never send it to another user. If the app restarts or the code expires, start again.
3. Repeat for a second account. A Google match requires the second account's linked email in the first user's saved contacts. The reverse direction is independent. A Facebook match requires both friend snapshots to include one another. Refresh both after new Facebook links. No provider tokens, raw imported email addresses or contact names are stored in the discovery collections.
4. Verify a noncontact, a hidden account and a blocked account are absent. Pending introductions are suppressed in the swipe deck. Use Manage connections to refresh or disconnect, then reopen Discover to verify the result.

Matches are snapshots. A provider-side removal may take until the next refresh or expiry to take effect. Active links expire after 24 hours. Disconnect removes the local link and pending flow. To revoke provider consent, also remove NexChat in that provider's account settings. MongoDB TTL cleanup runs asynchronously. An expired record is excluded even before cleanup. A sync over 20 pages or 25,000 distinct identifiers is rejected rather than silently truncated.

## Local checks

From native-chat, run `node ../backend/test_connections.js` with a disposable MongoDB binary available to mongodb-memory-server. The test simulates provider responses and never uses provider credentials. Run `npm run sync:web` then `npm run test:mobile` for the embedded client. Deploy the updated backend and mobile bundle together after sandbox verification. A local test cannot establish live provider approval or browser return behavior.
