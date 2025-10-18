// components/Modules/BidItem.jsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';

const BidButton = ({ status }) => {
  const isApplied = status === 'Apply';
  const buttonStyle = isApplied ? styles.applyButton : styles.closedButton;
  const textStyle = isApplied ? styles.applyText : styles.closedText;

  return (
    <TouchableOpacity style={buttonStyle} disabled={!isApplied}>
      <Text style={textStyle}>{status}</Text>
    </TouchableOpacity>
  );
};

const BidItem = ({ name, type, priceRange, dateRange, status }) => {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.detailsColumn}>
        <Text style={styles.nameText}>{name}</Text>
        {type && <Text style={styles.typeText}>{type}</Text>}
        <Text style={styles.priceRangeText}>₹{priceRange}</Text>
      </View>

      <View style={styles.statusColumn}>
        {status === 'Apply' && <Text style={styles.dateRangeText}>{dateRange}</Text>}
        <BidButton status={status} />
      </View>
    </View>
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
  detailsColumn: {
    flex: 2,
  },
  statusColumn: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  typeText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: 5,
  },
  priceRangeText: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 5,
  },
  dateRangeText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 5,
  },
  applyButton: {
    backgroundColor: COLORS.primary, // Blue
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginTop: 8,
  },
  applyText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  closedButton: {
    backgroundColor: COLORS.background, // Light Gray
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginTop: 8,
  },
  closedText: {
    color: COLORS.textMuted,
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default BidItem;