import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from './home/HomeStack';
import GenericWebView from '../screens/GenericWebView';
import SettingsStack from './settings/SettingsStack';
import { View, Text } from 'react-native';
import { theme } from '../theme/colors';

export type TabParamList = {
  Home: undefined;
  Articles: undefined;
  Posters: undefined;
  Stories: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const LabelIcon = ({ label, focused }: { label: string; focused: boolean }) => (
  <View style={{ alignItems: 'center' }}>
    {/* Using text-based pseudo-icons to avoid extra deps */}
    <Text style={{ color: focused ? theme.colors.tabIconActive : theme.colors.tabIcon, fontSize: 16 }}>⬤</Text>
    <Text style={{ color: focused ? theme.colors.tabIconActive : theme.colors.tabIcon, fontSize: 12 }}>{label}</Text>
  </View>
);

const TabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.cardDark,
          borderTopColor: theme.colors.divider,
        },
      }}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ focused }) => <LabelIcon label="Home" focused={focused} />,
      }} />
      <Tab.Screen name="Articles" children={() => (
        <GenericWebView url="https://www.google.com" />
      )} options={{ tabBarIcon: ({ focused }) => <LabelIcon label="Articles" focused={focused} /> }} />
      <Tab.Screen name="Posters" children={() => (
        <GenericWebView url="https://www.google.com" />
      )} options={{ tabBarIcon: ({ focused }) => <LabelIcon label="Posters" focused={focused} /> }} />
      <Tab.Screen name="Stories" children={() => (
        <GenericWebView url="https://www.google.com" />
      )} options={{ tabBarIcon: ({ focused }) => <LabelIcon label="Stories" focused={focused} /> }} />
      <Tab.Screen name="Settings" component={SettingsStack} options={{
        tabBarIcon: ({ focused }) => <LabelIcon label="Settings" focused={focused} />,
      }} />
    </Tab.Navigator>
  );
};

export default TabsNavigator;

