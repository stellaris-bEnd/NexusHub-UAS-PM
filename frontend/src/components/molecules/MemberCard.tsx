import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// Pastikan path ini benar sesuai struktur folder Anda
import { StatusBadge } from '../atoms/StatusBadge'; 

type MemberProps = {
  username: string;
  role: string;
  balance: number;
};

export const MemberCard: React.FC<MemberProps> = ({ username, role, balance }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View>
          <Text style={styles.label}>PLAYER</Text>
          <Text style={styles.username}>{username}</Text>
        </View>
        <StatusBadge role={role} />
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.row}>
        <Text style={styles.balanceLabel}>CURRENT BALANCE</Text>
        <Text style={styles.balance}>
          {/* Format Rupiah yang aman */}
          Rp {balance ? balance.toLocaleString('id-ID') : '0'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b', // Dark Slate
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
    // Shadow Neon
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 2,
    letterSpacing: 1,
  },
  username: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 12,
  },
  balanceLabel: {
    color: '#94a3b8',
    fontSize: 12,
  },
  balance: {
    color: '#38bdf8', // Cyan Neon
    fontSize: 16,
    fontFamily: 'monospace',
    fontWeight: '700',
  }
});