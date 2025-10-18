// app/_layout.jsx

import { Stack } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native'; 
import React from 'react';

// NEW: Web के लिए कस्टम स्टाइलिंग (एक केंद्रित मोबाइल फ्रेम बनाने के लिए)
const webStyles = StyleSheet.create({
  // यह स्टाइल पूरे ब्राउज़र विंडो को कवर करता है
  fullScreenWrapper: {
    flex: 1,
    backgroundColor: '#1C1C1C', // ब्राउज़र बैकग्राउंड (डार्क ग्रे)
    justifyContent: 'center', // मोबाइल फ्रेम को केंद्र में रखें
    alignItems: 'center',
  },
  // यह स्टाइल मोबाइल ऐप फ्रेम को सीमित करता है
  mobileFrame: {
    maxWidth: 420,  // अधिकतम मोबाइल चौड़ाई
    width: '100%',
    height: '100%', // ऊँचाई पूरी रखें
    backgroundColor: '#FFFFFF', // ऐप बैकग्राउंड
    alignSelf: 'center',
    // आप यहां बॉर्डर भी जोड़ सकते हैं:
    // borderWidth: 1,
    // borderColor: '#000', 
    // borderRadius: 10,
    overflow: 'hidden', // सुनिश्चित करें कि कंटेंट फ्रेम के बाहर न जाए
  }
});


export default function RootLayout() {
  
  const content = (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" /> 
      <Stack.Screen name="(tabs)" /> 
      <Stack.Screen name="basket" />
    </Stack>
  );

  // यदि प्लेटफॉर्म वेब है, तो कंटेंट को सीमित कंटेनर में रैप करें
  if (Platform.OS === 'web') {
    return (
      <View style={webStyles.fullScreenWrapper}>
        <View style={webStyles.mobileFrame}>
          {content}
        </View>
      </View>
    );
  }

  // मोबाइल (Android/iOS) के लिए, कंटेंट सीधे रेंडर करें
  return content;
}