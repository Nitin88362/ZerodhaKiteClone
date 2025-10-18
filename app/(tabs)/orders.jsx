import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import Header from '../../components/Layout/Header';
import OrderItem from '../../components/Modules/OrderItem'; // Assumed component

const DUMMY_ORDERS = [
  { id: '1', type: 'SELL', stock: 'PNB', exchange: 'NSE', orderType: 'CO SL-M', qty: '0/1', price: '0.00', trigger: '48.50', ltp: '49.30', status: 'OPEN' },
  { id: '2', type: 'BUY', stock: 'INFY', exchange: 'NSE', orderType: 'CO LIMIT', qty: '0/1', price: '49.50', trigger: '48.50', ltp: '1,246.90', status: 'OPEN' },
  { id: '3', type: 'BUY', stock: 'USDINR23MAYFUT', exchange: 'CDS', orderType: 'NRML LIMIT', qty: '0/3', price: '81.0000', trigger: '0.00', ltp: '0.00', status: 'OPEN' },
  { id: '4', type: 'BUY', stock: 'SBIN', exchange: 'BSE', orderType: 'MIS SL', qty: '0/1', price: '585.00', trigger: '585.00', ltp: '586.50', status: 'OPEN' },
];

const OrderScreen = () => {
  // All required tabs included: Open, Executed, GTT, Baskets, SIPs, Alerts
  const ALL_SUB_TABS = ['Open', 'Executed', 'GTT', 'Baskets', 'SIPs', 'Alerts'];
  const [activeTab, setActiveTab] = useState('Open'); 

  const renderSubTabs = () => (
    <ScrollView horizontal contentContainerStyle={styles.subTabContainer} showsHorizontalScrollIndicator={false}>
      {ALL_SUB_TABS.map((tab) => (
        <TouchableOpacity 
          key={tab} 
          onPress={() => setActiveTab(tab)}
          style={styles.tabItem}
        >
          <Text 
            style={[
              styles.tabText, 
              activeTab === tab && styles.activeTabText
            ]}
          >
            {tab} 
            {tab === 'Open' && <Text style={styles.tabCount}>4</Text>} 
            {tab === 'Executed' && <Text style={styles.tabCount}>5</Text>}
          </Text>
          {activeTab === tab && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      ))}
      <TouchableOpacity>
        <Text style={styles.tradebookText}>Tradebook</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <Header title="Orders" /> 
      
      {renderSubTabs()}

      {activeTab === 'Open' && (
        <FlatList
          data={DUMMY_ORDERS}
          renderItem={({ item }) => <OrderItem {...item} />}
          keyExtractor={(item) => item.id}
        />
      )}

      {activeTab !== 'Open' && (
        <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Content for {activeTab} will go here.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  subTabContainer: {
    flexDirection: 'row', backgroundColor: COLORS.white, borderBottomWidth: 1,
    borderBottomColor: COLORS.border, paddingHorizontal: 15,
    alignItems: 'center',
  },
  tabItem: { paddingVertical: 10, marginRight: 25, alignItems: 'center' },
  tabText: { fontSize: 16, color: COLORS.textMuted, fontWeight: 'normal' },
  activeTabText: { color: COLORS.text, fontWeight: 'bold' },
  tabCount: { color: COLORS.textMuted, fontWeight: 'bold' },
  activeIndicator: { height: 3, backgroundColor: COLORS.primary, width: '100%', position: 'absolute', bottom: 0, borderRadius: 1.5 },
  tradebookText: { color: COLORS.primary, marginLeft: 20, fontSize: 14 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: COLORS.textMuted, fontSize: 16 },
});

export default OrderScreen;