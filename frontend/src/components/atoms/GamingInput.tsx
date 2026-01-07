import React, { useState } from 'react';
import { TextInput, StyleSheet, TextInputProps, View, Text } from 'react-native';

interface Props extends TextInputProps {
  label: string;
}

export const GamingInput: React.FC<Props> = ({ label, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props} // Props seperti secureTextEntry akan diteruskan di sini
        style={[
          styles.input,
          isFocused && styles.inputFocused
        ]}
        placeholderTextColor="#64748b"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    color: '#cbd5e1',
    fontSize: 12,
    marginBottom: 8,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    fontSize: 16,
  },
  inputFocused: {
    borderColor: '#38bdf8',
    shadowColor: '#38bdf8',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  }
});