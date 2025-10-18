// components/Modules/ProfileMenuItem.jsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';

const ProfileMenuItem = ({ text, iconName, value, sectionType }) => {
  let RightIcon;

  // Account section icons (right side)
  if (sectionType === 'account') {
    if (text === 'Funds') RightIcon = <Text style={styles.valueText}>₹</Text>;
    else if (text === 'App Code') RightIcon = <Feather name="lock" size={24} color={COLORS.textMuted} />;
    else if (text === 'Profile') RightIcon = <Feather name="user" size={24} color={COLORS.textMuted} />;
    else if (text === 'Settings') RightIcon = <Feather name="settings" size={24} color={COLORS.textMuted} />;
    else if (text === 'Connected apps') RightIcon = <MaterialCommunityIcons name="cube-outline" size={24} color={COLORS.textMuted} />;
    else if (text === 'Logout') RightIcon = <MaterialCommunityIcons name="logout" size={24} color={COLORS.textMuted} />;
  
  // Support/Other section icons (right side)
  } else if (sectionType === 'support') {
    if (text === 'Support portal') RightIcon = <MaterialCommunityIcons name="web" size={24} color={COLORS.textMuted} />;
    else if (text === 'User manual') RightIcon = <Ionicons name="help-circle-outline" size={24} color={COLORS.textMuted} />;
    else if (text === 'Contact') RightIcon = <Feather name="phone" size={24} color={COLORS.textMuted} />;
    else if (text === 'Invite friends') RightIcon = <Feather name="user-plus" size={24} color={COLORS.textMuted} />;
    else if (text === 'Licenses') RightIcon = <Ionicons name="document-text-outline" size={24} color={COLORS.textMuted} />;
  }

  if (!RightIcon && value) RightIcon = <Text style={styles.valueText}>{value}</Text>;


  return (
    <TouchableOpacity style={styles.itemContainer}>
      <Text style={styles.text}>{text}</Text>
      {RightIcon}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  text: {
    fontSize: 16,
    color: COLORS.text,
  },
  valueText: {
    fontSize: 16,
    color: COLORS.textMuted,
    fontWeight: 'bold',
  }
});

export default ProfileMenuItem;