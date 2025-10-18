// components/Modules/OrderItem.jsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';

const OrderItem = ({ type, stock, exchange, orderType, qty, price, trigger, ltp, status }) => {
  // BUY/SELL के लिए कंडीशनल स्टाइलिंग
  const isBuy = type === 'BUY';
  const tagColor = isBuy ? COLORS.primary : COLORS.negative; // Buy = Blue, Sell = Red

  return (
    <TouchableOpacity style={styles.itemContainer}>
      <View style={styles.leftColumn}>
        <View style={styles.tagRow}>
          {/* BUY/SELL टैग */}
          <Text style={[styles.typeTag, { backgroundColor: tagColor }]}>{type}</Text>
          <Text style={styles.qtyText}>{qty}</Text>
        </View>
        
        {/* Stock Details */}
        <Text style={styles.stockName}>{stock}</Text>
        <Text style={styles.detailsText}>{exchange} {orderType}</Text>
        
        {/* LTP Line */}
        <View style={styles.ltpRow}>
          <Text style={styles.ltpLabel}>LTP</Text>
          <Text style={styles.ltpValue}>{ltp}</Text>
        </View>
      </View>

      <View style={styles.rightColumn}>
        {/* Order Time (Dummy time) */}
        <Text style={styles.timeText}>13:39:12</Text>
        
        {/* Price/Trigger */}
        <Text style={styles.priceText}>{price} / {trigger} trg.</Text>
        
        {/* Status (OPEN) */}
        <TouchableOpacity style={styles.statusButton}>
          <Text style={styles.statusText}>{status}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  leftColumn: { flex: 1 },
  rightColumn: { alignItems: 'flex-end' },
  
  // Tag Row Styles
  tagRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  typeTag: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    marginRight: 8,
  },
  qtyText: { fontSize: 16, fontWeight: 'bold', color: COLORS.textMuted },

  // Stock and Order Details
  stockName: { fontSize: 18, fontWeight: 'bold', color: COLORS.text, marginVertical: 2 },
  detailsText: { fontSize: 12, color: COLORS.textMuted },
  
  // LTP Row
  ltpRow: { flexDirection: 'row', marginTop: 8 },
  ltpLabel: { fontSize: 12, color: COLORS.textMuted, marginRight: 5 },
  ltpValue: { fontSize: 12, fontWeight: 'bold', color: COLORS.text },

  // Right Column Styles
  timeText: { fontSize: 10, color: COLORS.textMuted, marginBottom: 5 },
  priceText: { fontSize: 14, color: COLORS.textMuted, marginBottom: 5 },
  statusButton: {
    backgroundColor: COLORS.background, 
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    color: COLORS.primary, // 'OPEN' टेक्स्ट नीला
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default OrderItem;