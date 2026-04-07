import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import TodayScreen from './screens/TodayScreen';
import BrowseScreen from './screens/BrowseScreen';
import SavedScreen from './screens/SavedScreen';
import DetailScreen from './screens/DetailScreen';
import { scheduleDailyNotification } from './services/NotificationService';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TodayStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Feed" component={TodayScreen} options={{ title: 'Today' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: '' }} />
    </Stack.Navigator>
  );
}

function BrowseStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="BrowseFeed" component={BrowseScreen} options={{ title: 'Browse' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: '' }} />
    </Stack.Navigator>
  );
}

function SavedStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SavedFeed" component={SavedScreen} options={{ title: 'Saved' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: '' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  useEffect(() => { scheduleDailyNotification(); }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Today" component={TodayStack} options={{ headerShown: false }} />
        <Tab.Screen name="Browse" component={BrowseStack} options={{ headerShown: false }} />
        <Tab.Screen name="Saved" component={SavedStack} options={{ headerShown: false }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}