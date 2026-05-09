import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { theme } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import SlangScreen from './src/screens/SlangScreen';
import SavedScreen from './src/screens/SavedScreen';
import TricksScreen from './src/screens/TricksScreen';
import WordDetailScreen from './src/screens/WordDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function makeStack(name, Component) {
  return function StackWrapper() {
    return (
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.bg },
          headerTitleStyle: { color: theme.colors.text, fontWeight: '700' },
          headerTintColor: theme.colors.primary,
          contentStyle: { backgroundColor: theme.colors.bg },
        }}
      >
        <Stack.Screen name={name} component={Component} />
        <Stack.Screen name="WordDetail" component={WordDetailScreen} options={{ title: '' }} />
      </Stack.Navigator>
    );
  };
}

const HomeStack = makeStack('Today', HomeScreen);
const SearchStack = makeStack('Dictionary', SearchScreen);
const SlangStack = makeStack('Slang', SlangScreen);
const SavedStack = makeStack('Saved', SavedScreen);
const TricksStack = makeStack('Tricks', TricksScreen);

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.muted,
            tabBarStyle: {
              backgroundColor: theme.colors.bg,
              borderTopColor: theme.colors.border,
              height: 64,
              paddingBottom: 8,
              paddingTop: 6,
            },
            tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
            tabBarIcon: ({ color, size }) => {
              const map = {
                Today: 'sunny-outline',
                Dictionary: 'search',
                Slang: 'flame-outline',
                Saved: 'bookmark-outline',
                Tricks: 'bulb-outline',
              };
              return <Ionicons name={map[route.name]} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Today" component={HomeStack} />
          <Tab.Screen name="Dictionary" component={SearchStack} />
          <Tab.Screen name="Slang" component={SlangStack} />
          <Tab.Screen name="Saved" component={SavedStack} />
          <Tab.Screen name="Tricks" component={TricksStack} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
