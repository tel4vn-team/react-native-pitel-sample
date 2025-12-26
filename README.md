# react-native-pitel-demo

React Native - Pitel VoIP demo

# Initialize

> **Note**
> react-native-pitel-demo using react native 0.83
> Make sure "PitelCallNotif" must wrap on the first screen (the first screen that appears when opening the app, like example).
> Please refer to the example before integrating the package into your application.

- **Setup to wake up app**: please follow guide in [here](https://github.com/tel4vn-team/react-native-pitel-voip/blob/main/docs/PUSH_NOTIF.md) to setting push notification (FCM for android), Pushkit (for IOS).

```yaml
yarn install
```

- Installing your Firebase configuration file:

* Android: add file `google-services.json` to `android/app/google-services.json`
* IOS: open Xcode & add file `GoogleService-Info.plist` to `ios/GoogleService-Info.plist` (guide in [here](https://github.com/tel4vn-team/react-native-pitel-voip/blob/main/docs/PUSH_NOTIF.md))

# Usage

- In file `src/config.js` please enter your information.

# Run source code

```js
// Android
yarn android

// IOS
yarn ios
yarn ios --device="device_name" // specific device
```
