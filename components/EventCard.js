import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { toggleBookmark, getBookmarks } from '../services/BookmarkService';

const CATEGORY_COLORS = {
  'Science':        { bg: '#E6F1FB', text: '#0C447C' },
  'Sports':         { bg: '#EAF3DE', text: '#27500A' },
  'War & Politics': { bg: '#FAECE7', text: '#712B13' },
  'People':         { bg: '#EEEDFE', text: '#3C3489' },
  'History':        { bg: '#F1EFE8', text: '#444441' },
};

export default function EventCard({ event, onPress }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getBookmarks().then(list => setSaved(list.some(e => e.id === event.id)));
  }, []);

  const handleBookmark = async () => {
    const nowSaved = await toggleBookmark(event);
    setSaved(nowSaved);
  };

  const colors = CATEGORY_COLORS[event.category] ?? CATEGORY_COLORS['History'];

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.row}>
        {event.thumbnail && (
          <Image source={{ uri: event.thumbnail }} style={styles.thumb} />
        )}
        <View style={{ flex: 1 }}>
          <View style={styles.meta}>
            <Text style={styles.year}>{event.year}</Text>
            <View style={[styles.badge, { backgroundColor: colors.bg }]}>
              <Text style={[styles.badgeText, { color: colors.text }]}>{event.category}</Text>
            </View>
          </View>
          <Text style={styles.title} numberOfLines={3}>{event.text}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bookmark} onPress={handleBookmark} hitSlop={12}>
        <Text style={{ fontSize: 20 }}>{saved ? '🔖' : '🏷️'}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 0.5,
    borderColor: '#e0deda',
    marginBottom: 2,
  },
  row:       { flexDirection: 'row', gap: 12 },
  thumb:     { width: 64, height: 64, borderRadius: 8, backgroundColor: '#f0ede8' },
  meta:      { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  year:      { fontSize: 13, fontWeight: '600', color: '#185FA5' },
  badge:     { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '500' },
  title:     { fontSize: 14, color: '#1a1a18', lineHeight: 20 },
  bookmark:  { position: 'absolute', top: 12, right: 12 },
});