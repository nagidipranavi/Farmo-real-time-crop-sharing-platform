import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const MapScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topInfo}>
        <Text style={styles.title}>Live Crop Map</Text>
        <Text style={styles.subtitle}>See nearby crop distribution and risk zones.</Text>
      </View>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Map preview will appear here</Text>
      </View>
      <View style={styles.legendCard}>
        <Text style={styles.legendTitle}>Legend</Text>
        <View style={styles.legendRow}>
          <View style={[styles.legendDot, {backgroundColor: '#81c784'}]} />
          <Text style={styles.legendLabel}>Low risk / normal crop</Text>
        </View>
        <View style={styles.legendRow}>
          <View style={[styles.legendDot, {backgroundColor: '#ffb74d'}]} />
          <Text style={styles.legendLabel}>Moderate production</Text>
        </View>
        <View style={styles.legendRow}>
          <View style={[styles.legendDot, {backgroundColor: '#e57373'}]} />
          <Text style={styles.legendLabel}>Overproduction alert</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.filterButton}>
        <MaterialCommunityIcons name="filter-variant" size={20} color="#ffffff" />
        <Text style={styles.filterText}>Filter crops</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef7ed',
    padding: 20,
  },
  topInfo: {
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1b5e20',
  },
  subtitle: {
    marginTop: 8,
    color: '#4a7a4d',
  },
  mapPlaceholder: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: '#dcedc8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  mapText: {
    color: '#2e7d32',
    fontSize: 16,
  },
  legendCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  legendTitle: {
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 12,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  legendDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 12,
  },
  legendLabel: {
    color: '#4a7a4d',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2e7d32',
    borderRadius: 18,
    paddingVertical: 14,
  },
  filterText: {
    color: '#ffffff',
    marginLeft: 10,
    fontWeight: '700',
  },
});

export default MapScreen;
