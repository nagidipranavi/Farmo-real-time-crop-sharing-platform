import React from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';

const recommendations = [
  {title: 'Green Peas', subtitle: 'High profit, low local supply', status: 'Good'},
  {title: 'Millet', subtitle: 'Medium demand in nearby markets', status: 'Moderate'},
  {title: 'Tomato', subtitle: 'High production risk in your region', status: 'Avoid'},
];

const SuggestionsScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom: 30}}>
      <View style={styles.header}>
        <Text style={styles.title}>Smart Suggestions</Text>
        <Text style={styles.subtitle}>Choose crops that give the best chance of profit.</Text>
      </View>
      {recommendations.map(item => (
        <View key={item.title} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <View style={[styles.statusBadge, item.status === 'Avoid' ? styles.statusAvoid : item.status === 'Moderate' ? styles.statusModerate : styles.statusGood]}>
              <Text style={styles.statusText}>{item.status}</Text>
            </View>
          </View>
          <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
        </View>
      ))}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Why these suggestions?</Text>
        <Text style={styles.infoText}>Farmo analyzes local crop counts, market risk, and demand to avoid overproduction and improve income.</Text>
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
    marginBottom: 20,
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
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1b5e20',
  },
  cardSubtitle: {
    color: '#4a7a4d',
    lineHeight: 22,
  },
  statusBadge: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  statusText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  statusGood: {
    backgroundColor: '#2e7d32',
  },
  statusModerate: {
    backgroundColor: '#f9a825',
  },
  statusAvoid: {
    backgroundColor: '#c62828',
  },
  infoCard: {
    backgroundColor: '#dcedc8',
    borderRadius: 22,
    padding: 18,
  },
  infoTitle: {
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 8,
  },
  infoText: {
    color: '#4a7a4d',
    lineHeight: 22,
  },
});

export default SuggestionsScreen;
