import React, { useContext, useEffect, useState } from 'react';
import { TouchableOpacity, Text, View, Platform, Button } from 'react-native';
import {
  PitelCallNotif,
  useRegister,
  PitelSDKContext,
  LockScreenManager,
  requestNotificationPermission,
} from 'react-native-pitel-voip';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { request, PERMISSIONS } from 'react-native-permissions';

import styles from './styles';
import config from '../../config';

export const HomeScreenComponent = ({
  navigation,
  sdkOptions,
  handleRegisterToken,
  handleRemoveToken,
  setIOSPushToken,
}) => {
  // useState & useRegister
  const { pitelSDK, setPitelSDK, callID, setCallID } =
    useContext(PitelSDKContext);
  const [isCallOut, setIsCallOut] = useState(false);
  const [isLogin, setIsLogin] = useState('FALSE');

  const {
    callState,
    receivedPhoneNumber,
    receivedDisplayName,

    setCallState,
    registerFunc,
  } = useRegister({
    sdkOptions: sdkOptions,
    setPitelSDK: setPitelSDK,
    extension: config.ext,
  });

  useEffect(() => {
    // Check auto-linking
    LockScreenManager.debugSetup();
    console.log('Available:', LockScreenManager.isAvailable());
  }, []);

  useEffect(() => {
    getStorageIsLogin();
    requestPermissions();
  }, []);

  //! Auto request permissions on mount
  const requestPermissions = async () => {
    try {
      if (Platform.OS === 'android') {
        await request(PERMISSIONS.ANDROID.RECORD_AUDIO);
        await request(PERMISSIONS.ANDROID.BLUETOOTH_CONNECT);
        await request(PERMISSIONS.ANDROID.READ_PHONE_STATE);
        console.log('[Pitel] Permissions requested');
      } else {
        await request(PERMISSIONS.IOS.MICROPHONE);
        await request(PERMISSIONS.IOS.BLUETOOTH);
      }
    } catch (error) {
      console.error('[Pitel] Permission request error:', error);
    }
  };

  //! Storage login
  const getStorageIsLogin = async () => {
    try {
      const value = await AsyncStorage.getItem('IS_LOGIN');
      if (value !== null) {
        setIsLogin(value);
      }
    } catch (e) {
      console.log(`Error: ${e}`);
    }
  };
  const setStorageIsLogin = async value => {
    try {
      await AsyncStorage.setItem('IS_LOGIN', value);
      setIsLogin(value);
    } catch (e) {
      console.log(`Error: ${e}`);
    }
  };

  const handleReceived = () => {
    navigation.navigate('Call', {
      phoneNumber: receivedPhoneNumber,
      displayName: receivedDisplayName,
      direction: 'Incoming',
      callState,
      callID,
    });
  };

  const handleHangup = () => {
    if (navigation.canGoBack()) {
      navigation.popToTop();
    }
  };

  return (
    <PitelCallNotif
      callkitSetup={config.callkitSetup}
      pitelSDK={pitelSDK}
      setCallState={setCallState}
      callState={callState}
      isLogin={isLogin}
      isCallOut={isCallOut}
      setCallID={setCallID}
      sdkOptions={sdkOptions}
      registerFunc={registerFunc}
      setIsCallOut={setIsCallOut}
      onReceived={handleReceived}
      onHangup={handleHangup}
      onIOSToken={iosToken => {
        setIOSPushToken(iosToken);
      }}
    // onNativeCall={data => {
    //   console.log('onNativeCall', data);
    // }}
    // onAnswerCallAction={data => {
    //   console.log('onAnswerCallAction', data);
    //   setCallID(data.callUUID);
    // }}
    // onEndCallAction={data => {
    //   console.log('onEndCallAction', data);
    // }}
    // onIncomingCallDisplayed={data => {
    //   console.log('onIncomingCallDisplayed', data);
    // }}
    // onToggleMute={data => {
    //   console.log('onToggleMute', data);
    // }}
    // onDTMF={data => {
    //   console.log('onDTMF', data);
    // }}
    >
      <View style={styles.container}>
        <Text>{isLogin === 'TRUE' ? 'REGISTER' : 'UNREGISTER'}</Text>
        <TouchableOpacity
          style={styles.btnRegister}
          onPress={() => {
            if (isLogin === 'FALSE') {
              handleRegisterToken();
              requestNotificationPermission();
              setStorageIsLogin('TRUE');
            }
            if (isLogin === 'TRUE') {
              // pitelSDK.unregister(); Disable this line if you want to login multiple account
              handleRemoveToken();
              setStorageIsLogin('FALSE');
            }
          }}>
          <Text>{isLogin === 'TRUE' ? 'UNREGISTER' : 'REGISTER'}</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            style={[styles.btnRegister, styles.btnPermissionBluetooth]}
            onPress={async () => {
              if (Platform.OS == 'ios') {
                await request(PERMISSIONS.IOS.BLUETOOTH);
              }
              if (Platform.OS == 'android') {
                await request(PERMISSIONS.ANDROID.BLUETOOTH_CONNECT);
              }
            }}>
            <Text>Request bluetooth</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btnRegister, styles.btnPermission]}
            onPress={async () => {
              if (Platform.OS == 'ios') {
                await request(PERMISSIONS.IOS.MICROPHONE);
              }
              if (Platform.OS == 'android') {
                await request(PERMISSIONS.ANDROID.RECORD_AUDIO);
              }
            }}>
            <Text>Request microphone</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.btnRegister, { backgroundColor: 'yellow' }]}
          onPress={() => {
            navigation.navigate('StartPage', { callState: callState });
          }}>
          <Text style={{ textAlign: 'center' }}>Go to StartPage</Text>
        </TouchableOpacity>
      </View>
    </PitelCallNotif>
  );
};
