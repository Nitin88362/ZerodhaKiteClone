// app/(tabs)/basket.jsx

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import { router } from 'expo-router';

const BasketScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
        {/* Custom Header with Back Button (replicates image 9787a5) */}
        <View style={styles.headerContainer}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Basket</Text>
            <TouchableOpacity>
                <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
        </View>

        {/* Item Count and Search Placeholder */}
        <View style={styles.content}>
            <Text style={styles.itemCount}>0 / 20 items</Text>
            <View style={styles.searchPlaceholder} />

            {/* Dummy illustration (Placeholder for the image) */}
            <View style={styles.illustrationBox}>
                {/* Dotted border container */}
                <View style={styles.dottedBox}>
                    {/* Simplified Illustration */}
                    <View style={styles.illustrationBar} />
                    <View style={styles.illustrationCircleYellow} />
                    <View style={styles.illustrationCircleBlue} />
                </View>
                
                <Text style={styles.noItemText}>No items in basket</Text>
                <Text style={styles.subText}>Use the search bar to add orders to your basket</Text>
            </View>
        </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    // --- Header Styles ---
    headerContainer: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        paddingHorizontal: 15, paddingVertical: 10, borderBottomWidth: 1, borderColor: COLORS.border,
    },
    backButton: { marginRight: 10 },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, flexGrow: 1 },
    editButton: { color: COLORS.primary, fontSize: 16 },
    // --- Content Styles ---
    content: { paddingHorizontal: 15, paddingTop: 10, flex: 1, alignItems: 'center' },
    itemCount: { color: COLORS.textMuted, marginBottom: 20 },
    searchPlaceholder: { height: 40, width: '100%', borderWidth: 1, borderColor: COLORS.border, borderRadius: 5, marginBottom: 50 },
    // --- Illustration Styles ---
    illustrationBox: { alignItems: 'center', marginTop: 80 },
    dottedBox: {
        width: 250, height: 150, borderStyle: 'dashed', borderWidth: 2, 
        borderColor: COLORS.border, borderRadius: 10, marginBottom: 30,
        justifyContent: 'center', alignItems: 'center'
    },
    illustrationBar: { width: '60%', height: 15, backgroundColor: COLORS.border, borderRadius: 5, position: 'absolute', top: '50%' },
    illustrationCircleYellow: { width: 15, height: 15, backgroundColor: COLORS.secondary, borderRadius: 7.5, position: 'absolute', right: 20, top: 40 },
    illustrationCircleBlue: { width: 15, height: 15, backgroundColor: COLORS.primary, borderRadius: 7.5, position: 'absolute', left: 20, bottom: 40 },
    noItemText: { fontSize: 18, fontWeight: 'bold', color: COLORS.textMuted, marginTop: 10 },
    subText: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginTop: 5 }
});

export default BasketScreen;