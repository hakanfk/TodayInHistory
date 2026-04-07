import React, { useState, useEffect } from 'react';
import {
  View, Text, Image, ScrollView,
  TouchableOpacity, StyleSheet, Share, Linking
} from 'react-native';
import { toggleBookmark, getBookmarks } from '../services/BookmarkService';

export default function DetailScreen({ route }) {
  const { event } = route.params;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getBookmarks().then(list => setSaved(list.some(e => e.id === event.id)));
  }, []);

  const handleBookmark = async () => {
    const nowSaved = await toggleBookmark(event);
    setSaved(nowSaved);
  };

  const handleShare = () => {
    Share.share({
      message: `${event.year}: ${event.text}\n\nLearn more: ${event.wikipediaUrl ?? 'en.wikipedia.org'}`,
    });
  };

  const handleWikipedia = () => {
    if (event.wikipediaUrl) Linking.openURL(event.wikipediaUrl);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>

      {event.thumbnail && (
        <Image source={{ uri: event.thumbnail }} style={styles.hero} />
      )}

      {/* Year + category row */}
      <View style={styles.metaRow}>
        <View style={styles.yearPill}>
          <Text style={styles.yearText}>{event.year}</Text>
        </View>
        <View style={styles.catPill}>
          <Text style={styles.catText}>{event.category}</Text>
        </View>
      </View>

      {/* Main text */}
      <Text style={styles.body}>{event.text}</Text>

      {/* Fun fact card */}
      <View style={styles.factCard}>
        <Text style={styles.factLabel}>Years ago</Text>
        <Text style={styles.factValue}>
          {new Date().getFullYear() - event.year} years
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn} onPress={handleBookmark}>
          <Text style={styles.btnText}>{saved ? '🔖 Saved' : '🏷️ Save event'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleShare}>
          <Text style={styles.btnText}>↑ Share</Text>
        </TouchableOpacity>
      </View>

      {event.wikipediaUrl && (
        <TouchableOpacity style={styles.wikiBtn} onPress={handleWikipedia}>
          <Text style={styles.wikiBtnText}>Read on Wikipedia →</Text>
        </TouchableOpacity>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen:    { flex: 1, backgroundColor: '#faf9f7' },
  content:   { padding: 20, paddingBottom: 48 },
  hero:      { width: '100%', height: 200, borderRadius: 12, marginBottom: 20, backgroundColor: '#e8e5e0' },
  metaRow:   { flexDirection: 'row', gap: 8, marginBottom: 14 },
  yearPill:  { backgroundColor: '#E6F1FB', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  yearText:  { fontSize: 13, fontWeight: '600', color: '#0C447C' },
  catPill:   { backgroundColor: '#F1EFE8', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  catText:   { fontSize: 13, color: '#5F5E5A' },
  body:      { fontSize: 17, lineHeight: 28, color: '#1a1a18', marginBottom: 24 },
  factCard:  { backgroundColor: '#F1EFE8', borderRadius: 10, padding: 16, marginBottom: 24 },
  factLabel: { fontSize: 12, color: '#888780', marginBottom: 4 },
  factValue: { fontSize: 22, fontWeight: '600', color: '#2C2C2A' },
  actions:   { flexDirection: 'row', gap: 10, marginBottom: 14 },
  btn: {
    flex: 1, borderWidth: 0.5, borderColor: '#c8c6c0',
    borderRadius: 10, paddingVertical: 12,
    alignItems: 'center', backgroundColor: '#fff',
  },
  btnText:   { fontSize: 14, color: '#1a1a18' },
  wikiBtn:   { alignItems: 'center', paddingVertical: 14, borderTopWidth: 0.5, borderColor: '#e0deda' },
  wikiBtnText: { fontSize: 14, color: '#185FA5' },
});