import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';

const WatchlistItem = ({ name, exchange, price, change, percentChange }) => {
  const isPositive = percentChange > 0;
  const changeColor = isPositive ? COLORS.positive : COLORS.negative;
  
  const isIndexOrRelianceNegative = ['SENSEX', 'NIFTY 50', 'RELIANCE'].includes(name) && percentChange < 0;
  const priceColor = isIndexOrRelianceNegative ? COLORS.negative : (isPositive ? COLORS.positive : COLORS.text);

  return (
    <TouchableOpacity style={styles.itemContainer}>
      <View style={styles.leftColumn}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.exchange}>{exchange}</Text>
      </View>
      <View style={styles.rightColumn}>
        <Text style={[styles.price, { color: priceColor }]}>{price}</Text>
        <Text style={[styles.changeText, { color: changeColor }]}>
          {isPositive ? '+' : ''}{change} ({isPositive ? '+' : ''}{percentChange}%)
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  leftColumn: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  exchange: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  rightColumn: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 15,
    fontWeight: '600',
  },
  changeText: {
    fontSize: 12,
    marginTop: 2,
  },
});

export default WatchlistItem;