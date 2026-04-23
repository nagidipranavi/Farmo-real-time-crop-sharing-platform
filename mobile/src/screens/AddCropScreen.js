import React, {useState} from 'react';
import {View, Text, TouchableOpacity, TextInput, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const cropOptions = [
  {label: 'Rice', value: 'Rice'},
  {label: 'Maize', value: 'Maize'},
  {label: 'Tomato', value: 'Tomato'},
  {label: 'Green Peas', value: 'Green Peas'},
];

const AddCropScreen = () => {
  const [crop, setCrop] = useState('Rice');
  const [notes, setNotes] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Share Your Crop</Text>
      <View style={styles.dropdownCard}>
        <Text style={styles.label}>Crop type</Text>
        <View style={styles.cropOptionsRow}>
          {cropOptions.map(item => (
            <TouchableOpacity
              key={item.value}
              style={[styles.cropOption, crop === item.value && styles.cropOptionActive]}
              onPress={() => setCrop(item.value)}>
              <Text style={[styles.cropOptionText, crop === item.value && styles.cropOptionTextActive]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.voiceButton}>
        <MaterialCommunityIcons name="microphone" size={24} color="#1b5e20" />
        <Text style={styles.voiceText}>Tap to speak crop name</Text>
      </TouchableOpacity>

      <View style={styles.locationCard}>
        <MaterialCommunityIcons name="map-marker" size={20} color="#1b5e20" />
        <Text style={styles.locationText}>Auto-detect location</Text>
      </View>

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Add crop details (optional)"
        placeholderTextColor="#7c8a79"
        multiline
        numberOfLines={4}
        value={notes}
        onChangeText={setNotes}
      />

      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitText}>Submit Crop</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#eef7ed',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1b5e20',
    marginBottom: 24,
  },
  dropdownCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  label: {
    color: '#4a7a4d',
    marginBottom: 10,
    fontWeight: '600',
  },
  cropOptionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: -8,
  },
  cropOption: {
    backgroundColor: '#e8f5e9',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginBottom: 8,
    marginRight: 8,
  },
  cropOptionActive: {
    backgroundColor: '#2e7d32',
  },
  cropOptionText: {
    color: '#1b5e20',
    fontWeight: '600',
  },
  cropOptionTextActive: {
    color: '#ffffff',
  },
  voiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dcedc8',
    padding: 16,
    borderRadius: 18,
    marginBottom: 20,
  },
  voiceText: {
    marginLeft: 12,
    color: '#1b5e20',
    fontWeight: '700',
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },
  locationText: {
    marginLeft: 12,
    color: '#1b5e20',
    fontWeight: '600',
  },
  textArea: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    textAlignVertical: 'top',
    marginBottom: 24,
    minHeight: 120,
    color: '#1b5e20',
  },
  submitButton: {
    backgroundColor: '#2e7d32',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default AddCropScreen;
