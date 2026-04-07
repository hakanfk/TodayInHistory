import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getBookmarks } from '../services/BookmarkService';
import EventCard from '../components/EventCard';

export default function SavedScreen({ navigation }) {
  const [bookmarks, setBookmarks] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getBookmarks().then(setBookmarks);
    }, [])
  );

  if (bookmarks.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No saved events yet</Text>
        <Text style={styles.emptySubtitle}>
          Tap the bookmark icon on any event to save it here
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={bookmarks}
      keyExtractor={e => e.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <EventCard
          event={item}
          onPress={() => navigation.navigate('Detail', { event: item })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list:          { padding: 16, gap: 12 },
  empty:         { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle:    { fontSize: 18, fontWeight: '600', color: '#1a1a18', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#888780', textAlign: 'center', lineHeight: 20 },
});