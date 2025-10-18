// components/Layout/FilterModal.jsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { COLORS } from '../../constants/colors';

const FilterButton = ({ text, isActive, onPress }) => (
    <TouchableOpacity 
        style={[styles.filterButton, isActive && styles.activeFilterButton]} 
        onPress={onPress}
    >
        <Text style={[styles.filterButtonText, isActive && styles.activeFilterButtonText]}>{text}</Text>
    </TouchableOpacity>
);

const FilterModal = ({ isVisible, onClose }) => {
    // Note: हम यहाँ कोई वास्तविक स्टेट लॉजिक नहीं जोड़ रहे हैं, सिर्फ़ UI दिखा रहे हैं।
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    
                    {/* Header: Filter & Clear */}
                    <View style={styles.headerRow}>
                        <Text style={styles.headerText}>Filter</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={styles.clearText}>CLEAR</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Filter Buttons: NSE, BSE, NFO... */}
                    <View style={styles.buttonGrid}>
                        <FilterButton text="INDICES" isActive={true} />
                        <FilterButton text="NSE" />
                        <FilterButton text="BSE" isActive={true} />
                        <FilterButton text="NFO" />
                        <FilterButton text="HOLDINGS" />
                    </View>

                    {/* Sort Section */}
                    <View style={styles.sortSection}>
                        <Text style={styles.sortTitle}>Sort</Text>
                        <TouchableOpacity>
                            <Text style={styles.sortOption}>A-Z <Text style={styles.sortDetail}>Alphabetically</Text></Text>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Text style={styles.sortOption}>% <Text style={styles.sortDetail}>Change</Text></Text>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Text style={styles.sortOption}>LTP <Text style={styles.sortDetail}>Last Traded Price</Text></Text>
                        </TouchableOpacity>
                    </View>
                    
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        paddingHorizontal: 15,
        paddingBottom: 30, // Bottom space
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    clearText: {
        color: COLORS.primary,
        fontWeight: 'bold',
        fontSize: 14,
    },
    // Filter Buttons
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    filterButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginRight: 10,
        marginBottom: 10,
    },
    activeFilterButton: {
        backgroundColor: COLORS.primary + '10', // Light Blue background
        borderColor: COLORS.primary,
    },
    filterButtonText: {
        color: COLORS.textMuted,
        fontWeight: '500',
    },
    activeFilterButtonText: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    // Sort Section
    sortSection: {
        paddingTop: 15,
    },
    sortTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 10,
    },
    sortOption: {
        fontSize: 16,
        color: COLORS.text,
        paddingVertical: 10,
    },
    sortDetail: {
        fontSize: 14,
        color: COLORS.textMuted,
    }
});

export default FilterModal;