# NexChat mobile client

The Android development client runs the packaged React interface in a WebView. The app loads the HTML from Metro in development and from the embedded bundle in release builds. The WebView uses a reserved HTTPS origin and connects directly to the Render API and Socket.IO server. Its session token is kept in memory and synchronized with Expo SecureStore. Older APKs without the WebView module use the previous native screens.

## Refresh the interface

Install the dependencies for both client and native-chat. From native-chat run the following after changing the web client, the mobile adapters, or the endpoint configuration.

```powershell
npm run sync:web
npm run test:mobile
npx expo start --dev-client --scheme nexchat
```

Keep client.generated.json with the mobile source. The EAS upload contains only native-chat. The local bundler needs the sibling client folder, and the remote build uses the generated snapshot. EXPO_PUBLIC_API_URL and EXPO_PUBLIC_SOCKET_URL override app.json at sync time.

## Verification

The DOM tests use a mock bridge and network responses. On a physical device check sign-in persistence, switching accounts, message delivery between two devices, audio routing, camera permission, uploads, external links, and keyboard behavior. Screen sharing depends on WebView support. In-app alerts use the existing socket connection. Background push delivery requires a separate notification service.
