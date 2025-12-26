import React, { useState } from 'react';
import { Platform } from 'react-native';
import {
  getFcmToken,
  PitelSDK,
  registerDeviceToken,
  removeDeviceToken,
} from 'react-native-pitel-voip';
import { HomeScreenComponent } from './home_screen';
import config from '../../config';

export const HomeScreen = ({ navigation }) => {
  // useState & useRegister
  const [iosPushToken, setIOSPushToken] = useState('');
  const [sdkOptions, setSdkOptions] = useState();

  const _registerDeviceToken = async () => {
    const fcmToken = await getFcmToken();
    const deviceToken = Platform.OS == 'android' ? fcmToken : iosPushToken;
    await registerDeviceToken({
      pn_token: deviceToken,
      pn_type: Platform.OS == 'android' ? 'android' : 'ios',
      app_id: config.appId,
      domain: config.domainUrl,
      extension: config.ext,
      app_mode: __DEV__ ? 'dev' : 'production',
      fcm_token: fcmToken,
    });
  };

  const _removeDeviceToken = async () => {
    const fcmToken = await getFcmToken();
    const deviceToken = Platform.OS == 'android' ? fcmToken : iosPushToken;
    removeDeviceToken({
      pn_token: deviceToken,
      domain: config.domainUrl,
      extension: config.ext,
    });
  };


  return (
    <PitelSDK
      sdkOptionsInit={config.sdkOptionsInit}
      iosPushToken={iosPushToken}
      setSdkOptions={setSdkOptions}>
      <HomeScreenComponent
        navigation={navigation}
        sdkOptions={sdkOptions}
        handleRegisterToken={_registerDeviceToken}
        handleRemoveToken={_removeDeviceToken}
        setIOSPushToken={setIOSPushToken}
      />
    </PitelSDK>
  );
};
