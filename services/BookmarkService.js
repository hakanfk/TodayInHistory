import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'bookmarks';

export async function getBookmarks() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function toggleBookmark(event) {
  const saved = await getBookmarks();
  const exists = saved.find(e => e.id === event.id);
  const updated = exists
    ? saved.filter(e => e.id !== event.id)
    : [event, ...saved];
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return !exists; // returns true if now saved
}