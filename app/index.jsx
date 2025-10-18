import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { COLORS } from '../constants/colors';
import { router } from 'expo-router'; 

const LoginScreen = () => {
  
  const handleLogin = () => {
    router.replace('(tabs)/watchlist'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoPlaceholder}>KITE</Text>
      </View>
      
      <Text style={styles.header}>Login to Kite</Text>

      <TextInput
        style={styles.input}
        placeholder="User ID"
        placeholderTextColor={COLORS.textMuted}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password / Pin"
        secureTextEntry={true}
        placeholderTextColor={COLORS.textMuted}
      />

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      
      <View style={styles.linkGroup}>
        <TouchableOpacity>
            <Text style={styles.linkText}>Forgot user ID or password?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ marginTop: 15 }}>
            <Text style={styles.linkText}>Don't have an account? <Text style={{fontWeight: 'bold'}}>Signup</Text></Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Platform.OS === 'android' ? 50 : 0,
  },
  logoContainer: { marginBottom: 50 },
  logoPlaceholder: {
    fontSize: 40,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    color: COLORS.text,
  },
  loginButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkGroup: { alignItems: 'center' },
  linkText: {
    color: COLORS.primary,
    fontSize: 15,
  },
});

export default LoginScreen;