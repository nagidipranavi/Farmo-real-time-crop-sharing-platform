import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = ({navigation}) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello Farmer 🌾</Text>
          <Text style={styles.location}>Current region: Green Valley</Text>
        </View>
        <TouchableOpacity style={styles.bellButton} onPress={() => navigation.navigate('Notifications')}>
          <MaterialCommunityIcons name="bell-outline" size={26} color="#1b5e20" />
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('AddCrop')}>
          <MaterialCommunityIcons name="leaf" size={28} color="#2e7d32" />
          <Text style={styles.actionText}>Add Crop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Map')}>
          <MaterialCommunityIcons name="map-marker-radius" size={28} color="#2e7d32" />
          <Text style={styles.actionText}>View Map</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Suggestions')}>
          <MaterialCommunityIcons name="lightbulb-on-outline" size={28} color="#2e7d32" />
          <Text style={styles.actionText}>Suggestions</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.cardTitle}>Crop trends nearby</Text>
        <View style={styles.statRow}>
          <View style={styles.statBlock}>
            <Text style={styles.statValue}>35%</Text>
            <Text style={styles.statLabel}>Rice grown</Text>
          </View>
          <View style={styles.statBlock}>
            <Text style={styles.statValue}>22%</Text>
            <Text style={styles.statLabel}>Maize grown</Text>
          </View>
        </View>
      </View>

      <View style={styles.warningCard}>
        <Text style={styles.cardTitle}>Overproduction alert</Text>
        <Text style={styles.warningText}>Tomato is widely planted in your area. Consider planting alternatives for better prices.</Text>
      </View>

      <View style={styles.recommendationCard}>
        <Text style={styles.cardTitle}>Suggested crop</Text>
        <Text style={styles.recommendationText}>Plant green peas to balance demand and avoid price drop.</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    color: '#1b5e20',
    fontSize: 26,
    fontWeight: '700',
  },
  location: {
    color: '#4a7a4d',
    marginTop: 6,
  },
  bellButton: {
    backgroundColor: '#dcedc8',
    padding: 12,
    borderRadius: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    marginHorizontal: 4,
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: 18,
  },
  actionText: {
    marginTop: 10,
    color: '#2e7d32',
    fontWeight: '700',
    textAlign: 'center',
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 14,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBlock: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    borderRadius: 18,
    padding: 16,
    marginRight: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2e7d32',
  },
  statLabel: {
    marginTop: 8,
    color: '#4a7a4d',
  },
  warningCard: {
    backgroundColor: '#fff3e0',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },
  warningText: {
    color: '#bf360c',
    lineHeight: 22,
  },
  recommendationCard: {
    backgroundColor: '#e8f5e9',
    borderRadius: 24,
    padding: 20,
  },
  recommendationText: {
    color: '#2e7d32',
    lineHeight: 22,
  },
});

export default HomeScreen;
