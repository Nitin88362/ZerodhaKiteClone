import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import { router } from 'expo-router';

// Helper component for the Exit Demo button
const ExitDemoButton = () => (
  <TouchableOpacity style={styles.exitButton} onPress={() => router.replace('/')}>
    <Ionicons name="exit-outline" size={16} color={COLORS.text} />
    <Text style={styles.exitButtonText}>Exit demo</Text>
  </TouchableOpacity>
);

const Header = ({ title }) => {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.rightIcons}>
        <ExitDemoButton />
        
        {/* Cart Icon Click Handler: Navigates to the 'basket' route */}
        <TouchableOpacity onPress={() => router.push('basket')} style={styles.icon}> 
            <Ionicons name="cart-outline" size={24} color={COLORS.text} />
        </TouchableOpacity>
        
        <Ionicons name="chevron-down-outline" size={24} color={COLORS.text} style={styles.icon} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingTop: Platform.OS === 'android' ? 10 : 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 15,
  },
  exitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary, 
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 10,
  },
  exitButtonText: {
    marginLeft: 5,
    fontWeight: 'bold',
    color: COLORS.text,
    fontSize: 14,
  },
});

export default Header;