import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = ({navigation}) => {
  const [phone, setPhone] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome to Farmo</Text>
        <Text style={styles.subtitle}>Login with phone number to continue</Text>
        <View style={styles.fieldRow}>
          <MaterialCommunityIcons name="phone" size={22} color="#2e7d32" />
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            placeholder="Phone number"
            placeholderTextColor="#7c8a79"
            value={phone}
            onChangeText={setPhone}
          />
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('Onboarding')}>
          <Text style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.voiceButton}>
          <MaterialCommunityIcons name="microphone" size={20} color="#1b5e20" />
          <Text style={styles.voiceText}>Continue with voice login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 10,
  },
  subtitle: {
    color: '#4a7a4d',
    marginBottom: 24,
    lineHeight: 22,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c8e6c9',
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 18,
    backgroundColor: '#f1f8ed',
  },
  input: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 12,
    color: '#1b5e20',
  },
  button: {
    backgroundColor: '#2e7d32',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#a5d6a7',
    backgroundColor: '#eef7ed',
  },
  voiceText: {
    marginLeft: 8,
    color: '#1b5e20',
    fontWeight: '600',
  },
});

export default LoginScreen;
