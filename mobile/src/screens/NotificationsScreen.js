import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const alerts = [
  {type: 'warning', title: 'Tomato overproduction', message: 'Many farmers in your area are planting tomato. Consider switching crops.', time: '2h ago'},
  {type: 'info', title: 'Weather update', message: 'Light rain expected tomorrow in your district.', time: '4h ago'},
  {type: 'update', title: 'New suggestion ready', message: 'Your crop recommendation list has been refreshed.', time: '1d ago'},
];

const iconMap = {
  warning: 'alert-circle-outline',
  info: 'information-outline',
  update: 'update',
};

const NotificationsScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
      <Text style={styles.title}>Alerts & Updates</Text>
      {alerts.map((item, index) => (
        <View key={index} style={styles.alertCard}>
          <View style={styles.iconBox}>
            <MaterialCommunityIcons name={iconMap[item.type]} size={24} color="#1b5e20" />
          </View>
          <View style={styles.alertText}>
            <Text style={styles.alertTitle}>{item.title}</Text>
            <Text style={styles.alertDescription}>{item.message}</Text>
            <Text style={styles.alertTime}>{item.time}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#eef7ed',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 20,
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    alignItems: 'center',
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: '#dcedc8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  alertText: {
    flex: 1,
  },
  alertTitle: {
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 6,
  },
  alertDescription: {
    color: '#4a7a4d',
    lineHeight: 20,
    marginBottom: 8,
  },
  alertTime: {
    color: '#7c8a79',
    fontSize: 12,
  },
});

export default NotificationsScreen;
