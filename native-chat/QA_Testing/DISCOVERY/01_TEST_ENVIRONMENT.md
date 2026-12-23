# Test environment

**Host-confirmed** Windows 10.0.26300 from ADB, PowerShell, Node 26.13.0, npm command available, Java and EAS on PATH. Android SDK platform-tools 37.0.1, ADB 1.0.41. Emulator CLI returned no configured AVD. No Maestro, Appium or xcrun on PATH. iOS execution not applicable on this Windows host. No installs, emulator starts or new servers.

**Metro** HTTP 200 on localhost:8081/status. Project-root header matches native-chat. Listener on :: port 8081, PID 7788 at recheck. Already running, so no start, restart or reverse mapping applied. mobile-web/README.md:8–15 documents development-client entry. Server availability does not prove device reachability, active bundle contents or dev-client identity.

**Android blocked** One USB transport initially unauthorized. User confirmed debugging enabled and approved launch using test data, with no authorization prompt received. Model, OS, SDK, package manager and reverse inspection were rejected by ADB. One conditional adb reconnect offline attempted against the sole unauthorized transport. Subsequent device lists empty and get-state returned no devices/emulators. Device identifier masked. No device launch, screenshots, UI dumps, session inspection, logs or network observations. No package, version, signing or EAS metadata verified.

**Resume** Reconnect unlocked Android using a data-capable cable. Accept only the trusted host fingerprint. Check adb devices -l for device, then inspect OS and package version, flags and launcher. Correlate with an authorized EAS build record or artifact fingerprint. A debug flag alone cannot establish EAS provenance. Confirm test backend and account before opening. Use the existing Metro and suitable USB reverse or LAN only after device access. No need to reset data or revoke existing authorizations.

[Command evidence](../EVIDENCE/discovery/commands.md) · [Source fingerprints](../EVIDENCE/discovery/sources.md)

