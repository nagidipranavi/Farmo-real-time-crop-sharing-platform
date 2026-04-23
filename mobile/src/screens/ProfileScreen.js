import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const ProfileScreen = ({navigation}) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="account" size={38} color="#ffffff" />
        </View>
        <Text style={styles.name}>Ram Kumar</Text>
        <Text style={styles.location}>Village: Greenfield, District: Valley</Text>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Crop history</Text>
        <Text style={styles.sectionItem}>- Rice shared 2 days ago</Text>
        <Text style={styles.sectionItem}>- Maize shared 4 days ago</Text>
        <Text style={styles.sectionItem}>- Tomato shared 1 week ago</Text>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Quick settings</Text>
        <TouchableOpacity style={styles.settingRow} onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settingText}>Language & Voice</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#4a7a4d" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingRow} onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settingText}>Offline sync</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#4a7a4d" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef7ed',
    padding: 20,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#2e7d32',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 6,
  },
  location: {
    color: '#4a7a4d',
    textAlign: 'center',
  },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 12,
  },
  sectionItem: {
    color: '#4a7a4d',
    marginBottom: 10,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e0f2f1',
  },
  settingText: {
    color: '#2e7d32',
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#c62828',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});

export default ProfileScreen;
