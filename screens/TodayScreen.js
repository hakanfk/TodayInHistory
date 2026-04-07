import React, { useEffect, useState, useMemo } from 'react';
import { 
  View, 
  FlatList, 
  ActivityIndicator, 
  StyleSheet, 
  Text, 
  SafeAreaView 
} from 'react-native';
import { fetchEventsForDate } from '../services/WikiService';
import EventCard from '../components/EventCard';
import CategoryFilter from '../components/CategoryFilter';

const CATEGORIES = ['All', 'History', 'Science', 'Sports', 'People', 'War & Politics'];

export default function TodayScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const now = new Date();
    
    console.log('TodayScreen: Starting fetch...');

    fetchEventsForDate(now.getMonth() + 1, now.getDate())
      .then(data => {
        if (isMounted) {
          console.log(`TodayScreen: Received ${data?.length || 0} events`);
          setEvents(data || []);
          setError(null);
        }
      })
      .catch(err => {
        console.error('TodayScreen: Fetch error:', err);
        if (isMounted) setError('Failed to load history events.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, []);

  // Calculate filtered list on the fly for better performance and reliability
  const filteredEvents = useMemo(() => {
    if (activeCategory === 'All') return events;
    return events.filter(e => e.category === activeCategory);
  }, [activeCategory, events]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Searching the archives...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <CategoryFilter
        categories={CATEGORIES}
        active={activeCategory}
        onSelect={setActiveCategory}
      />
      
      <FlatList
        data={filteredEvents}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() => navigation.navigate('Detail', { event: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No {activeCategory !== 'All' ? activeCategory : ''} events found for today.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf9f7',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
    gap: 12, // Note: gap works in recent React Native versions
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
    fontSize: 16,
  },
});