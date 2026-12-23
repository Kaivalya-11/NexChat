# NexChat mobile discovery · 23 December 2026 IST

**Source-confirmed.** Git HEAD ffb064d24c87ffb35fe531fc2989df24b4924be9 is the parent repository revision. Native-chat is untracked as a directory in that repository, and shared client files have local changes. It is not possible to identify the installed app by Git HEAD. See [initial status](../EVIDENCE/discovery/commands.md) and [content fingerprints](../EVIDENCE/discovery/sources.md).

| Property | Source or host observation |
|---|---|
| App | NexChat, slug native-chat, portrait, version 1.0.0, Android versionCode 1. Android package and configured iOS bundle com.nativechat.app. iOS build number unknown. app.json and android/app/build.gradle:92–96 |
| SDK | Expo ~58.1.4 installed 58.1.4, React Native 0.88.2, React 19.3.0, expo-router 58.1.1, expo-dev-client 58.0.23, WebView 14.0.1. package.json, package-lock.json, npm. No Bun lock. |
| Build intent | eas.json:6–19 development internal with developmentClient true. Preview internal APK and production APK are separate. No verified installed variant, EAS build ID, signing provenance, updates runtime or JS revision. No explicit runtimeVersion in app.json. |
| Entry | index.js:1 → expo-router/entry. app/{_layout,index,login,chat}.jsx re-export src/app files. src/app/_layout.jsx:11–33 switches on RNCWebViewModule. With it, MobileClient replaces the route Slot. Without it, fallback providers and Slot show /, /login and /chat. src/app/index.jsx:10–16 redirects. No dynamic filesystem routes identified. App.js is outside configured entry. |
| Mobile surface | src/components/MobileClient.jsx:10–87 loads mobile-web/client.generated.json SHA-256 18cced4392b0b9deae5924cba2e26223c3e35c901360b2136df913497a9cece9. mobile-web/entry.jsx mounts shared App with styles and bridge. mobile-web/build.cjs:33–240 rewrites shared components at generation time. The artifact exists, but source parity and the installed bundle are unknown. No rebuild. |
| Navigation | Workspace uses in-memory page state, activeChannelId, dialog state and dock. No native tab navigator in this path. mobile-web/back.txt orders overlays, thread and home before Android exit. Settings handles nested back. No desktop admin routes counted. |
| Links | nexchat and exp+native-chat declared in Android manifest:40–41. QR values use nexchat: plus handle in SocialHub.jsx:670–693. Scheme registration does not establish a deep link to a particular conversation. External HTTPS opens via Linking. |
| Plugins | expo-secure-store, expo-router, expo-audio, expo-status-bar, expo-splash-screen. Android native project present, ios directory absent. android/app/src/main/AndroidManifest.xml:1–18 includes network, camera, recording, notifications, audio, foreground playback, vibration, overlay and legacy storage declarations. iOS camera and microphone descriptions configured. Runtime grants unknown. |
| API environment | app.json extra API_URL and SOCKET_URL point to nexchat-backend-oez5.onrender.com. Both configured strings occur in the generated client. That does not establish which build or service a phone uses. No external service contacted. No mobile environment template or custom Metro config found at root. Existing sibling environment files not read. |
| Configuration | mobile-web/build.cjs:253–254 maps EXPO_PUBLIC_API_URL and EXPO_PUBLIC_SOCKET_URL to NEXT_PUBLIC_API_URL and NEXT_PUBLIC_SOCKET_URL, falling back to app extra. Local backend names below are references, not necessarily mandatory. No secret values captured. |
| Tests | npm run test:mobile → mobile-web/test.cjs uses mocked DOM, network and device bridge. Includes TEST_REDUCE, synthetic inbox, account, settings, discovery, gesture and messaging fixtures. Not executed. Backend test_social.js, test_friends.js and test_isolation.js are separate, not executed. No native device suite verified. |

Environment references by name only: CLIENT_URL, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, CLOUDINARY_CLOUD_NAME, EXPO_PUBLIC_API_URL, EXPO_PUBLIC_SOCKET_URL, JWT_SECRET, MONGODB_URI, NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SOCKET_URL, NODE_ENV, PORT, TEST_HEIGHT, TEST_REDUCE, TEST_WIDTH.

## Mobile overrides

Use build.cjs:49–69 for session and authentication replacements, 70–96 for SocialHub, 97–151 for modal selection, Settings and removal of the desktop sidebar, 152–239 for media, messages, attachments and conversation header. The mobile entry uses the generated artifact, not a live copy of sibling JSX. Mobile dock and Settings live in mobile-web/Dock.jsx and Settings.jsx. The source role gate is not a runtime guarantee. Backend membership and channel-owner checks remain relevant even when administrative badges are suppressed.

