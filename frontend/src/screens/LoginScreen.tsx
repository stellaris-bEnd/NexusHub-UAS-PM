import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Import Benar
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { GamingInput } from '../components/atoms/GamingInput';
import { NeonButton } from '../components/atoms/NeonButton';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // Simulasi loading 1.5 detik
    setTimeout(() => {
      setLoading(false);
      if (username.length > 0) {
        navigation.replace('Dashboard'); 
      } else {
        Alert.alert('ACCESS DENIED', 'Username required for identification.');
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>NEXUS</Text>
          <Text style={styles.subtitle}>ACCESS TERMINAL</Text>
        </View>

        <View style={styles.form}>
          <GamingInput 
            label="USERNAME / ID" 
            placeholder="Enter codename..." 
            value={username}
            onChangeText={setUsername}
          />
          
          <GamingInput 
            label="PASSWORD" 
            placeholder="Enter secure key..." 
            value={password}
            onChangeText={setPassword}
            // FIX: secureTextEntry={true} (Boolean), BUKAN "true" (String)
            secureTextEntry={true}
          />
          
          <View style={{ marginTop: 24 }}>
            <NeonButton 
              title="INITIALIZE LINK" 
              onPress={handleLogin} 
              isLoading={loading}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    marginBottom: 50,
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 4,
    fontStyle: 'italic',
  },
  subtitle: {
    color: '#38bdf8',
    letterSpacing: 3,
    fontSize: 12,
    marginTop: -5,
    fontWeight: 'bold',
  },
  form: {
    width: '100%',
  }
});