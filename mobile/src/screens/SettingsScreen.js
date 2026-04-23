import React, {useState} from 'react';
import {View, Text, Switch, StyleSheet, ScrollView} from 'react-native';

const SettingsScreen = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.settingCard}>
        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingName}>Notifications</Text>
            <Text style={styles.settingDesc}>Receive alerts about market risk and crop suggestions.</Text>
          </View>
          <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} thumbColor={notificationsEnabled ? '#2e7d32' : '#9e9e9e'} />
        </View>
        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingName}>Voice input</Text>
            <Text style={styles.settingDesc}>Enable speaking crop names and hearing audio feedback.</Text>
          </View>
          <Switch value={voiceEnabled} onValueChange={setVoiceEnabled} thumbColor={voiceEnabled ? '#2e7d32' : '#9e9e9e'} />
        </View>
        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingName}>Offline mode</Text>
            <Text style={styles.settingDesc}>Store crop entries locally when the network is weak.</Text>
          </View>
          <Switch value={offlineMode} onValueChange={setOfflineMode} thumbColor={offlineMode ? '#2e7d32' : '#9e9e9e'} />
        </View>
      </View>
      <View style={styles.syncCard}>
        <Text style={styles.syncTitle}>Data Sync Status</Text>
        <Text style={styles.syncStatus}>Online</Text>
        <Text style={styles.syncInfo}>Last synced 5 minutes ago</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef7ed',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 20,
  },
  settingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e6f1e7',
  },
  settingName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1b5e20',
  },
  settingDesc: {
    color: '#4a7a4d',
    marginTop: 4,
    width: 220,
  },
  syncCard: {
    backgroundColor: '#dcedc8',
    borderRadius: 24,
    padding: 20,
  },
  syncTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 10,
  },
  syncStatus: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2e7d32',
  },
  syncInfo: {
    marginTop: 8,
    color: '#4a7a4d',
  },
});

export default SettingsScreen;
