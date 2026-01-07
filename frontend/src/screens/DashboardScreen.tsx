import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, View, Text, FlatList, ActivityIndicator, 
  StatusBar, RefreshControl 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MemberCard } from '../components/molecules/MemberCard';

// ⚠️ PASTIKAN IP LAPTOP BENAR
const API_URL = 'http://192.168.1.XX:8080/members'; 

interface Member {
  id: string;
  username: string;
  role: string;
  balance: number;
}

export const DashboardScreen = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [members, setMembers] = useState<Member[]>([]);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      const response = await fetch(API_URL);
      const json = await response.json();
      if (json.data) setMembers(json.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" translucent={false} />
      
      {/* ... (Header Code Tetap Sama) ... */}
      <View style={styles.header}>
         <Text style={styles.title}>NEXUS<Text style={styles.subtitle}>HUB</Text></Text>
      </View>

      <View style={styles.content}>
        {loading && !refreshing ? (
          <ActivityIndicator size="large" color="#38bdf8" />
        ) : (
          <FlatList
            data={members}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <MemberCard 
                username={item.username} 
                role={item.role} 
                balance={item.balance} 
              />
            )}
            refreshControl={
              <RefreshControl 
                // TEKNIK ANTI ERROR: Gunakan !! agar 100% jadi boolean
                refreshing={!!refreshing} 
                onRefresh={onRefresh}
                colors={['#38bdf8']} 
                tintColor="#38bdf8"
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { padding: 24, borderBottomWidth: 1, borderColor: '#1e293b' },
  title: { fontSize: 24, fontWeight: '900', color: '#fff', fontStyle: 'italic' },
  subtitle: { color: '#38bdf8' },
  content: { flex: 1, padding: 20 },
});