/**
 * Replace your params in here to run demo project
 */

const ext = `${EXTENSION}`;                       // Extension of sip server
const domainUrl = `${DOMAIN}`;                    // Domain of sip server
const iosAppName = `${IOS_APP_NAME}`;             // App name of ios
const sipPass = `${EXTENSION_SIP_PASSWORD}`;      // Sip password of extension
const appId = `${BUNDLE_ID}`;                     // Bundle id for IOS, package id for Android
const displayName = `${EXTENSION_DISPLAY_NAME}`;  // Display name of extension when incoming/outgoing call.
const port = `${PORT}`;                           // Port of sip server
const wssUrl = `${WSS_MOBILE_URL}`;               // Wss url of sip server (Only use field WSS Mobile)
const teamId = `${TEAM_ID}`;                      // Team id of Apple developer account

const phoneNumber = `${CALL_OUT_PHONE_NUMBER}`;   // Phone number to call out

// Callkit setup
const callkitSetup = {
    ios: {
        appName: iosAppName,
    },
    android: {
        alertTitle: 'Permissions required',
        alertDescription: 'This application needs to access your phone accounts',
        cancelButton: 'Cancel',
        okButton: 'ok',
        foregroundService: {
            channelId: appId,
            channelName: 'Foreground service for my app',
            notificationTitle: 'My app is running on background',
            notificationIcon: 'Path to the resource icon of the notification',
        },
    },
};

// Init sdk 
const sdkOptionsInit = {
    sipDomain: domainUrl,                           // Domain of sip server
    port: port,                                     // Port of sip server
    extension: ext,                                 // Extension of sip server
    displayName: displayName,                       // Display name of extension when incoming/outgoing call.
    wssServer: wssUrl,                              // Wss url of sip server (Only use field WSS Mobile)
    sipPassword: sipPass,                           // Sip password of extension
    bundleId: appId,                                // Bundle id for IOS
    packageId: appId,                               // Package id for Android
    teamId: teamId,                                 // Team id of Apple developer account
};


export default {
    ext,
    sipPass,
    appId,
    displayName,
    port,
    wssUrl,
    teamId,
    phoneNumber,
    domainUrl,
    iosAppName,

    callkitSetup,
    sdkOptionsInit,
};