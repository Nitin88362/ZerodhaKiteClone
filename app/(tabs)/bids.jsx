import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { COLORS } from '../../constants/colors';
import Header from '../../components/Layout/Header';
import BidItem from '../../components/Modules/BidItem'; // Assumed component

const DUMMY_BIDS_IPO = [
  { id: '1', name: 'Nexus Select Trust', type: 'NXST', priceRange: '95 - 100', dateRange: '9th - 11th May', status: 'Apply' },
  { id: '2', name: 'InnoKaiz India Limited', type: 'SME', priceRange: '76 - 78', dateRange: '28th Apr - 3rd May', status: 'CLOSED' },
];

const BidsScreen = () => {
  const ALL_TOP_TABS = ['IPO', 'Govt. securities', 'Auctions'];
  const IPO_SUB_TABS = ['Ongoing', 'Applied', 'Upcoming'];
  
  const [activeTab, setActiveTab] = useState('IPO');
  const [activeIpoTab, setActiveIpoTab] = useState('Ongoing');

  const renderTopTabs = () => (
    <ScrollView horizontal contentContainerStyle={styles.topTabContainer} showsHorizontalScrollIndicator={false}>
      {ALL_TOP_TABS.map((tab) => (
        <TouchableOpacity 
          key={tab} 
          onPress={() => setActiveTab(tab)}
          style={styles.topTabItem}
        >
          <Text style={[styles.topTabText, activeTab === tab && styles.activeTopTabText]}>
            {tab} {tab === 'IPO' && <Text style={styles.tabCount}>1</Text>}
          </Text>
          {activeTab === tab && <View style={styles.activeTopIndicator} />}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderIpoSubTabs = () => (
    <View style={styles.ipoSubTabContainer}>
      {IPO_SUB_TABS.map((tab) => (
        <TouchableOpacity key={tab} onPress={() => setActiveIpoTab(tab)} style={styles.ipoSubTabItem}>
          <Text style={[styles.ipoSubTabText, activeIpoTab === tab && styles.activeIpoSubTabText]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title="Bids" /> 
      {renderTopTabs()}
      {activeTab === 'IPO' && renderIpoSubTabs()}

      {activeTab === 'IPO' && activeIpoTab === 'Ongoing' && (
        <FlatList
          data={DUMMY_BIDS_IPO.filter(item => item.status === 'Apply')}
          renderItem={({ item }) => <BidItem {...item} />}
          keyExtractor={(item) => item.id}
        />
      )}
      
      {(activeTab !== 'IPO' || (activeTab === 'IPO' && activeIpoTab !== 'Ongoing')) && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Content for {activeTab} / {activeIpoTab} will go here.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topTabContainer: { flexDirection: 'row', backgroundColor: COLORS.white, paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  topTabItem: { paddingVertical: 10, marginRight: 25, alignItems: 'center' },
  topTabText: { fontSize: 16, color: COLORS.textMuted, fontWeight: 'normal' },
  activeTopTabText: { color: COLORS.text, fontWeight: 'bold' },
  tabCount: { color: COLORS.textMuted, fontWeight: 'bold' },
  activeTopIndicator: { height: 3, backgroundColor: COLORS.primary, width: '100%', position: 'absolute', bottom: 0, borderRadius: 1.5 },
  ipoSubTabContainer: { flexDirection: 'row', backgroundColor: COLORS.white, paddingHorizontal: 15, paddingVertical: 10, marginBottom: 10 },
  ipoSubTabItem: { paddingRight: 20 },
  ipoSubTabText: { fontSize: 14, color: COLORS.textMuted },
  activeIpoSubTabText: { color: COLORS.primary, fontWeight: 'bold' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: COLORS.textMuted, fontSize: 16 },
});

export default BidsScreen;