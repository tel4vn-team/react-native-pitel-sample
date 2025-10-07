# ✅ AirPlay Enable Checklist

## Before You Start

- [ ] Xcode is installed
- [ ] Have access to a real iOS device (AirPlay doesn't work on Simulator)
- [ ] Have AirPlay devices on same WiFi network (Apple TV, HomePod, AirPlay speakers)

---

## Step 1: Add Native Files to Xcode

- [ ] Open Xcode workspace:

  ```
  open ios/ReactNativePitelDemo.xcworkspace
  ```

- [ ] Right-click on project → "Add Files to ReactNativePitelDemo..."

- [ ] Navigate to:

  ```
  node_modules/react-native-pitel-voip/ios/
  ```

- [ ] Select files:

  - [ ] `RNAirPlayModule.swift`
  - [ ] `RNAirPlayModule.m`

- [ ] Options to check:

  - [ ] ✅ Copy items if needed
  - [ ] ✅ Create groups
  - [ ] ✅ Add to targets: ReactNativePitelDemo

- [ ] Click "Add" button

---

## Step 2: Configure Bridging Header

- [ ] If popup appears: Click "Create Bridging Header"

OR if bridging header already exists:

- [ ] Open `ReactNativePitelDemo-Bridging-Header.h`
- [ ] Ensure it contains:
  ```objective-c
  #import <React/RCTBridgeModule.h>
  ```

---

## Step 3: Verify Info.plist

- [ ] Open `Info.plist`
- [ ] Check for `UIBackgroundModes`:
  ```xml
  <key>UIBackgroundModes</key>
  <array>
      <string>audio</string>
      <string>voip</string>
  </array>
  ```
- [ ] Add if missing

---

## Step 4: Clean & Rebuild

- [ ] Run the script:
  ```bash
  ./enable-airplay.sh
  ```

OR manually:

- [ ] Clean build:

  ```bash
  cd ios
  rm -rf build Pods Podfile.lock
  pod install
  cd ..
  ```

- [ ] Rebuild:
  ```bash
  npx react-native run-ios --reset-cache
  ```

---

## Step 5: Verify Setup

- [ ] App builds successfully
- [ ] No "RNAirPlayModule is not available" errors in console
- [ ] AirPlay option appears in AudioModal (iOS only)
- [ ] Can tap AirPlay button (on real device)
- [ ] AirPlay picker shows available devices

---

## Troubleshooting

### ❌ "Module not found" error

```bash
cd ios && rm -rf build && pod install && cd ..
npx react-native run-ios --reset-cache
```

### ❌ Bridging header error

Check Build Settings → Objective-C Bridging Header path:

```
ReactNativePitelDemo/ReactNativePitelDemo-Bridging-Header.h
```

### ❌ AirPlay picker doesn't show

- Must test on real iOS device (not Simulator)
- Must have AirPlay devices on WiFi
- Check Info.plist has audio background mode

---

## Success Indicators ✅

When AirPlay is successfully enabled:

1. ✅ App builds without errors
2. ✅ No console errors about RNAirPlayModule
3. ✅ AudioModal shows "AirPlay" option (iOS only)
4. ✅ Tapping AirPlay opens native picker
5. ✅ Can select AirPlay devices
6. ✅ Blue indicator shows when AirPlay is active

---

## Files Added to Xcode

After completion, you should see these files in Xcode Project Navigator:

```
ReactNativePitelDemo/
├── AppDelegate.h
├── AppDelegate.mm
├── main.m
├── Info.plist
├── ReactNativePitelDemo-Bridging-Header.h  ← Added/Updated
├── RNAirPlayModule.swift                    ← NEW
└── RNAirPlayModule.m                        ← NEW
```

---

## Quick Commands

### Open Xcode

```bash
open ios/ReactNativePitelDemo.xcworkspace
```

### Clean & Rebuild (after adding files)

```bash
./enable-airplay.sh
```

### Check files are linked

```bash
find ios -name "RNAirPlayModule.*"
```

---

**Need help?** See [docs/ENABLE_AIRPLAY.md](../react-native-pitel-voip/docs/ENABLE_AIRPLAY.md)
