import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const slides = [
  {
    title: 'Know what others are growing',
    description: 'See nearby crop patterns and plan smarter planting decisions.',
  },
  {
    title: 'Avoid crop loss & low prices',
    description: 'Get alerts on overproduction and market risk for your region.',
  },
  {
    title: 'Grow smarter with Farmo suggestions',
    description: 'Receive simple crop recommendations based on real-time trends.',
  },
];

const OnboardingScreen = ({navigation}) => {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconPlaceholder} />
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </View>
      <View style={styles.pagination}> 
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.activeDot]} />
        ))}
      </View>
      <View style={styles.buttons}> 
        {index < slides.length - 1 ? (
          <TouchableOpacity style={styles.nextButton} onPress={() => setIndex(index + 1)}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.startButton} onPress={() => navigation.replace('Main')}>
            <Text style={styles.startText}>Start Now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#eefbe8',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },
  iconPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#c8e6c9',
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1b5e20',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#4a7a4d',
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#c8e6c9',
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: '#2e7d32',
    width: 18,
  },
  buttons: {
    marginTop: 30,
    alignItems: 'center',
  },
  nextButton: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    backgroundColor: '#a5d6a7',
    borderRadius: 16,
  },
  nextText: {
    color: '#1b5e20',
    fontWeight: '700',
  },
  startButton: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    backgroundColor: '#2e7d32',
    borderRadius: 16,
  },
  startText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});

export default OnboardingScreen;
