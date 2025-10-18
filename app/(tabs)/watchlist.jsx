import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, ScrollView, SafeAreaView, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import WatchlistItem from '../../components/Modules/WatchlistItem'; 
import FilterModal from '../../components/Layout/FilterModal'; 
import { router } from 'expo-router';

// DUMMY DATA (unchanged)
const DUMMY_WATCHLIST_DATA = [
  { id: '1', name: 'SENSEX', exchange: 'INDICES', price: '61,560.64', change: '-371.83', percentChange: -0.60 },
  { id: '2', name: 'NIFTY 50', exchange: 'INDICES', price: '18,181.75', change: '-104.75', percentChange: -0.57 },
  { id: '3', name: 'ASTRON', exchange: 'NSE', price: '26.05', change: '-0.35', percentChange: -1.32 },
  { id: '4', name: 'ASIANPAINT', exchange: 'NSE', price: '3,092.45', change: '-45.65', percentChange: -1.45 },
  { id: '5', name: 'RITES', exchange: 'NSE', price: '396.50', change: '+8.15', percentChange: 2.09 },
  { id: '6', name: 'BHEL', exchange: 'BSE 43', price: '82.30', change: '+0.74', percentChange: 0.90 },
  { id: '7', name: 'RELIANCE', exchange: 'NSE', price: '2,439.30', change: '-20.50', percentChange: -0.83 }, 
];

// Replicating the Header structure locally since we couldn't pass it as a prop easily
const WatchlistHeader = () => (
    <View style={styles.customHeaderContainer}>
        <Text style={styles.headerTitle}>Watchlist</Text>
        <View style={styles.rightIcons}>
            <TouchableOpacity style={styles.exitButton} onPress={() => router.replace('/')}>
                <Ionicons name="exit-outline" size={16} color={COLORS.text} />
                <Text style={styles.exitButtonText}>Exit demo</Text>
            </TouchableOpacity>
            {/* Cart Icon Click Handler */}
            <TouchableOpacity onPress={() => router.push('basket')} style={styles.icon}> 
                <Ionicons name="cart-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Ionicons name="chevron-down-outline" size={24} color={COLORS.text} style={styles.icon} />
        </View>
    </View>
);


const WatchlistScreen = () => {
    // ALL_TABS: Favorites, My list, Must watch, Random, Passive, Low priority
    const ALL_TABS = ['Favorites', 'My list', 'Must watch', 'Random', 'Passive', 'Low priority'];
    const [activeTab, setActiveTab] = useState('Favorites');
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);

    return (
        <SafeAreaView style={styles.safeArea}> 
            <WatchlistHeader /> 
            
            {/* Horizontal Scroll Bar for ALL Tabs/Filters */}
            <ScrollView horizontal contentContainerStyle={styles.allTabsContainer} showsHorizontalScrollIndicator={false}>
                {ALL_TABS.map(tab => (
                    <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={styles.tabWrapper}>
                        {/* Smiley for Must Watch/Random */}
                        {(tab === 'Must watch' || tab === 'Random') && <Text style={styles.tabEmoji}>&#128522;</Text>} 
                        
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                            {tab}
                        </Text>
                        
                        {activeTab === tab && <View style={styles.activeIndicator} />}
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Search Bar and Filter */}
            <View style={styles.searchBarContainer}>
                <Ionicons name="search" size={20} color={COLORS.textMuted} />
                <TextInput
                    placeholder="Search & add"
                    style={styles.searchInput}
                    placeholderTextColor={COLORS.textMuted}
                />
                <Text style={styles.searchLimit}>20/100</Text>
                {/* Filter Icon Click Logic */}
                <TouchableOpacity onPress={() => setIsFilterModalVisible(true)}> 
                    <Ionicons name="filter-outline" size={24} color={COLORS.textMuted} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={DUMMY_WATCHLIST_DATA}
                renderItem={({ item }) => <WatchlistItem {...item} />}
                keyExtractor={(item) => item.id}
            />
            
            {/* Filter Modal Component */}
            <FilterModal isVisible={isFilterModalVisible} onClose={() => setIsFilterModalVisible(false)} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  // *** WatchlistHeader Styles (copied from Header.jsx) ***
  customHeaderContainer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 15, paddingVertical: 10, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
    paddingTop: Platform.OS === 'android' ? 10 : 40,
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.text },
  rightIcons: { flexDirection: 'row', alignItems: 'center' },
  exitButton: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.secondary, 
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5, marginRight: 10,
  },
  exitButtonText: { marginLeft: 5, fontWeight: 'bold', color: COLORS.text, fontSize: 14 },
  icon: { marginLeft: 15 },
  // --- Combined Scroll Bar Styles ---
  allTabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: 'center',
  },
  tabWrapper: {
    marginRight: 20,
    alignItems: 'center',
    paddingBottom: 5,
    justifyContent: 'center',
    flexDirection: 'row', // To align text and emoji
  },
  tabText: {
    fontSize: 16,
    color: COLORS.textMuted,
  },
  activeTabText: {
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  tabEmoji: { fontSize: 18, marginRight: 5 }, // Added margin to separate emoji from text
  activeIndicator: {
    height: 2,
    backgroundColor: COLORS.primary,
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  // --- Search Bar Styling ---
  searchBarContainer: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 15, 
    marginVertical: 10, padding: 10, backgroundColor: COLORS.white,
    borderRadius: 8, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  searchLimit: { marginRight: 10, color: COLORS.textMuted, fontSize: 14 },
});
   
export default WatchlistScreen;