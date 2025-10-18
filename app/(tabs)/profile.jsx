// app/(tabs)/profile.jsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import ProfileMenuItem from '../../components/Modules/ProfileMenuItem';
import Header from '../../components/Layout/Header';

const AccountSection = () => (
    <View style={styles.accountCard}>
        <View style={styles.userRow}>
            <View>
                <Text style={styles.userName}>DEMOUSER</Text>
                <Text style={styles.userEmail}>demo@zerodha.com</Text>
            </View>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>DU</Text>
            </View>
        </View>
        
        <View style={styles.privacyRow}>
            <Text style={styles.privacyText}>Privacy mode</Text>
            <Switch
                value={false} // Demo state
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
                thumbColor={COLORS.white}
            />
        </View>
    </View>
);

const ConsoleLinks = () => (
    <View style={styles.consoleContainer}>
        <Text style={styles.consoleTitle}>Console</Text>
        <View style={styles.consoleLinksRow}>
            {['Portfolio', 'Tradebook', 'P&L', 'Tax P&L', 'Gift stocks', 'Family', 'Downloads'].map((link) => (
                <Text key={link} style={styles.consoleLink}>{link}</Text>
            ))}
        </View>
    </View>
);

const ProfileScreen = () => {
    return (
        <View style={styles.container}>
            {/* Header: Note: Header component में title prop को 'Account' या 'Demo User' पास करें */}
            <Header title="Account" /> 

            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                {/* 1. Account Card (Image 1) */}
                <AccountSection />

                {/* 2. Account Links (Image 1) */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Account</Text>
                    <ProfileMenuItem text="Funds" sectionType="account" />
                    <ProfileMenuItem text="App Code" sectionType="account" />
                    <ProfileMenuItem text="Profile" sectionType="account" />
                    <ProfileMenuItem text="Settings" sectionType="account" />
                    <ProfileMenuItem text="Connected apps" sectionType="account" />
                    <ProfileMenuItem text="Logout" sectionType="account" />
                </View>

                {/* --- Separator for Console Links --- */}

                {/* 3. Console Links (Image 2) */}
                <View style={styles.section}>
                    <Text style={styles.consoleTitle}>Console</Text>
                    {/* Console Links को एक row में व्यवस्थित करें */}
                    <View style={styles.consoleLinksGrid}>
                        {['Portfolio', 'Tradebook', 'P&L', 'Tax P&L', 'Gift stocks', 'Family', 'Downloads'].map((link) => (
                            <TouchableOpacity key={link} style={styles.consoleLinkWrapper}>
                                <Text style={styles.consoleLinkText}>{link}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* 4. Support Links (Image 2) */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Support</Text>
                    <ProfileMenuItem text="Support portal" sectionType="support" />
                    <ProfileMenuItem text="User manual" sectionType="support" />
                    <ProfileMenuItem text="Contact" sectionType="support" />
                </View>

                {/* 5. Others Links (Image 2) */}
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Others</Text>
                    <ProfileMenuItem text="Invite friends" sectionType="support" />
                    <ProfileMenuItem text="Licenses" sectionType="support" />
                </View>
                
                {/* Footer / Version Info */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Kite v3 b234</Text>
                    <Text style={styles.footerZerodha}>ZERODHA</Text>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    // --- Account Card Styles ---
    accountCard: {
        backgroundColor: COLORS.white,
        padding: 15,
        margin: 10,
        borderRadius: 8,
        elevation: 2,
    },
    userRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    userEmail: {
        fontSize: 14,
        color: COLORS.textMuted,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    privacyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    privacyText: {
        fontSize: 16,
        color: COLORS.text,
    },
    // --- General Section Styles ---
    section: {
        backgroundColor: COLORS.white,
        marginTop: 10,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textMuted,
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    // --- Console Links Grid Styles ---
    consoleTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        paddingHorizontal: 15,
        paddingTop: 15,
    },
    // app/(tabs)/profile.jsx के styles ऑब्जेक्ट में
// Console Links Grid Styles को बदलें:

consoleLinksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    paddingVertical: 10,
},
consoleLinkWrapper: {
    // इसे 33.33% से 25% पर सेट करें अगर आप 4 कॉलम चाहते हैं, 
    // या 33.33% पर ही रहने दें और मोबाइल पर देखें।
    width: '33.33%', // 3 कॉलम प्रति रो
    marginBottom: 10,
    paddingVertical: 5,
},
consoleLinkText: {
    color: COLORS.primary, // Blue links
    fontSize: 14,
},
    // --- Footer Styles ---
    footer: {
        alignItems: 'center',
        marginTop: 30,
    },
    footerText: {
        fontSize: 12,
        color: COLORS.textMuted,
    },
    footerZerodha: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.textMuted,
        marginTop: 5,
    }
});

export default ProfileScreen;