import React, {useState, useContext} from 'react';
import {View, Text, Button, TouchableOpacity, Platform} from 'react-native';
import {PitelCallOut, PitelSDKContext} from 'react-native-pitel-voip';
import {PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import styles from './styles';

// const phoneNumber = Platform.OS == 'android' ? '101' : '102';
const phoneNumber = '102';

export const StartScreen = ({navigation, route}) => {
  const [isCallOut, setIsCallOut] = useState(false);

  const {callState} = route.params;

  const {pitelSDK} = useContext(PitelSDKContext);

  const handleCreated = async () => {
    // Request Bluetooth permission on iOS
    if (Platform.OS === 'ios') {
      try {
        const bluetoothPermission = await request(PERMISSIONS.IOS.BLUETOOTH);
        console.log('Bluetooth permission status:', bluetoothPermission);

        if (
          bluetoothPermission !== RESULTS.GRANTED &&
          bluetoothPermission !== RESULTS.LIMITED
        ) {
          console.warn('Bluetooth permission not granted');
        }
      } catch (error) {
        console.error('Error requesting Bluetooth permission:', error);
      }
    }

    navigation.navigate('Call', {
      phoneNumber: phoneNumber,
      displayName: 'Nguyệt Mai',
      // displayName: 'Nguyet Mai',
      direction: 'Outgoing',
      callState,
    });
  };

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Start screen</Text>
      <Button
        onPress={() => navigation.navigate('Home')}
        title="Go to Home"
        color="#841584"
      />
      <PitelCallOut
        child={<Text>Call</Text>}
        callToNumber={phoneNumber}
        pitelSDK={pitelSDK}
        isCallOut={isCallOut}
        setIsCallOut={setIsCallOut}
        style={styles.btnCall}
        onPress={() => handleCreated()}
        enable={true}
      />
    </View>
  );
};
