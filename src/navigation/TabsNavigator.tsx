import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from './home/HomeStack';
import GenericWebView from '../screens/GenericWebView';
import SettingsStack from './settings/SettingsStack';
import { theme } from '../theme/colors';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export type TabParamList = {
  Home: undefined;
  Articles: undefined;
  Posters: undefined;
  Stories: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.cardDark,
          borderTopColor: theme.colors.divider,
        },
        tabBarActiveTintColor: theme.colors.tabIconActive,
        tabBarInactiveTintColor: theme.colors.tabIcon,
        tabBarLabelStyle: { fontSize: 12, marginBottom: 6 },
        tabBarIconStyle: { marginTop: 6 },
      }}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="home-variant" color={color} size={22} />
        ),
      }} />
      <Tab.Screen name="Articles" children={() => (
        <GenericWebView url="https://www.google.com" />
      )} options={{
        tabBarLabel: 'Articles',
        tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="book-open-page-variant" color={color} size={22} />
        ),
      }} />
      <Tab.Screen name="Posters" children={() => (
        <GenericWebView url="https://www.google.com" />
      )} options={{
        tabBarLabel: 'Posters',
        tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="image-multiple" color={color} size={22} />
        ),
      }} />
      <Tab.Screen name="Stories" children={() => (
        <GenericWebView url="https://www.google.com" />
      )} options={{
        tabBarLabel: 'Stories',
        tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="book" color={color} size={22} />
        ),
      }} />
      <Tab.Screen name="Settings" component={SettingsStack} options={{
        tabBarLabel: 'Settings',
        tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="cog" color={color} size={22} />
        ),
      }} />
    </Tab.Navigator>
  );
};

export default TabsNavigator;

