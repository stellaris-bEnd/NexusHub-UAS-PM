import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { role: string };

export const StatusBadge: React.FC<Props> = ({ role }) => {
  // Logika Warna Gaming
  let bgColor = '#475569'; // Default (Slate)
  let textColor = '#f8fafc';
  
  if (role === 'vip') {
    bgColor = '#b45309'; // Dark Gold
    textColor = '#fcd34d'; // Light Gold
  } else if (role === 'vvip') {
    bgColor = '#5b21b6'; // Deep Purple
    textColor = '#e879f9'; // Neon Purple
  }

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{role.toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  text: {
    fontSize: 10,
    fontWeight: '900', // Extra Bold
    letterSpacing: 1,
  }
});