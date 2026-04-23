import React, {useEffect} from 'react';
import {View, Text, StyleSheet, Animated} from 'react-native';

const SplashScreen = ({navigation}) => {
  const opacity = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2200);

    return () => clearTimeout(timer);
  }, [navigation, opacity]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, {opacity}]}> 
        <Text style={styles.logo}>Farmo</Text>
        <View style={styles.leaf} />
      </Animated.View>
      <Text style={styles.subtitle}>Smart farming, smarter decisions.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1b5e20',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 2,
  },
  leaf: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#66bb6a',
    marginTop: 18,
    transform: [{rotate: '45deg'}],
  },
  subtitle: {
    color: '#c8e6c9',
    fontSize: 16,
    marginTop: 18,
    textAlign: 'center',
  },
});

export default SplashScreen;
