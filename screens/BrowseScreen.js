import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  ActivityIndicator, StyleSheet, Platform
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { fetchEventsForDate } from '../services/WikiService';
import EventCard from '../components/EventCard';

export default function BrowseScreen({ navigation }) {
  const [date, setDate]       = useState(new Date());
  const [events, setEvents]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const CATEGORIES = ['All', 'History', 'Science', 'Sports', 'People', 'War & Politics'];

  const load = async (d) => {
    setLoading(true);
    setActiveCategory('All');
    try {
      const data = await fetchEventsForDate(d.getMonth() + 1, d.getDate());
      setEvents(data);
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (_, selected) => {
    setShowPicker(Platform.OS === 'ios');
    if (selected) { setDate(selected); load(selected); }
  };

  const filtered = activeCategory === 'All'
    ? events
    : events.filter(e => e.category === activeCategory);

  const formatDate = (d) =>
    d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  return (
    <View style={{ flex: 1, backgroundColor: '#faf9f7' }}>

      {/* Date picker trigger */}
      <TouchableOpacity style={styles.datePicker} onPress={() => setShowPicker(true)}>
        <Text style={styles.dateLabel}>Browsing</Text>
        <Text style={styles.dateValue}>{formatDate(date)}</Text>
        <Text style={styles.dateChevron}>›</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onDateChange}
        />
      )}

      {/* Category filter */}
      {events.length > 0 && (
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={c => c}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.filterBtn, activeCategory === item && styles.filterBtnActive]}
              onPress={() => setActiveCategory(item)}
            >
              <Text style={[styles.filterText, activeCategory === item && styles.filterTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Results */}
      {loading ? (
        <ActivityIndicator style={{ marginTop: 60 }} />
      ) : events.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Pick a date</Text>
          <Text style={styles.emptySubtitle}>Tap the date above to explore any day in history</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={e => e.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              onPress={() => navigation.navigate('Detail', { event: item })}
            />
          )}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  datePicker: {
    flexDirection: 'row', alignItems: 'center',
    padding: 16, borderBottomWidth: 0.5, borderColor: '#e0deda',
    backgroundColor: '#fff',
  },
  dateLabel:   { fontSize: 13, color: '#888780', marginRight: 8 },
  dateValue:   { fontSize: 16, fontWeight: '600', color: '#1a1a18', flex: 1 },
  dateChevron: { fontSize: 20, color: '#888780' },
  filterRow:   { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  filterBtn: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: 0.5, borderColor: '#d0cdc8',
    backgroundColor: '#fff',
  },
  filterBtnActive:  { backgroundColor: '#E6F1FB', borderColor: '#85B7EB' },
  filterText:       { fontSize: 13, color: '#5F5E5A' },
  filterTextActive: { color: '#0C447C', fontWeight: '500' },
  list:        { padding: 16, gap: 12 },
  empty:       { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle:  { fontSize: 18, fontWeight: '600', color: '#1a1a18', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#888780', textAlign: 'center', lineHeight: 20 },
});