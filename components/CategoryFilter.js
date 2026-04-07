import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {categories.map(cat => (
        <TouchableOpacity
          key={cat}
          style={[styles.btn, active === cat && styles.btnActive]}
          onPress={() => onSelect(cat)}
        >
          <Text style={[styles.text, active === cat && styles.textActive]}>
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row:       { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  btn: {
  paddingHorizontal: 14,
  paddingVertical: 6,
  height: 32,          // add this
  borderRadius: 20,
  borderWidth: 0.5,
  borderColor: '#d0cdc8',
  backgroundColor: '#fff',
  justifyContent: 'center',  // add this
},
  btnActive:  { backgroundColor: '#E6F1FB', borderColor: '#85B7EB' },
  text:       { fontSize: 13, color: '#5F5E5A' },
  textActive: { color: '#0C447C', fontWeight: '500' },
});