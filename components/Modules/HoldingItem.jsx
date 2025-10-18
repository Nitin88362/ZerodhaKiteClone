// components/Modules/PnlCard.jsx

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

const PnlCard = ({ invested, current, pnl, pnlPercent }) => {
  const isPositive = pnl > 0;
  const pnlColor = isPositive ? COLORS.positive : COLORS.negative;
  const pnlSymbol = isPositive ? '+' : '';

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>Invested</Text>
        <Text style={styles.label}>Current</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.value}>₹{invested.toFixed(2)}</Text>
        <Text style={styles.value}>₹{current.toFixed(2)}</Text>
      </View>
      
      <View style={styles.pnlContainer}>
        <Text style={styles.pnlLabel}>P&L</Text>
        <View style={styles.pnlValues}>
          <Text style={[styles.pnlValue, { color: pnlColor }]}>
            {pnlSymbol}{pnl.toFixed(2)}
          </Text>
          <Text style={[styles.pnlPercent, { color: pnlColor, backgroundColor: pnlColor + '10' }]}>
            {pnlSymbol}{pnlPercent.toFixed(2)}%
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: 15,
    margin: 10,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  pnlContainer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 15,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pnlLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  pnlValues: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pnlValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },
  pnlPercent: {
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
});

export default PnlCard;