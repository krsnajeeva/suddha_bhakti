import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SettingsScreen from '../../screens/settings/SettingsScreen';
import AboutScreen from '../../screens/settings/AboutScreen';
import SettingsWebViewScreen from '../../screens/settings/SettingsWebViewScreen';

export type SettingsStackParamList = {
  SettingsHome: undefined;
  About: undefined;
  SettingsWeb: { title: string; url: string };
};

const Stack = createNativeStackNavigator<SettingsStackParamList>();

const SettingsStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="SettingsHome" component={SettingsScreen} options={{ headerShown: false }} />
    <Stack.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
    <Stack.Screen name="SettingsWeb" component={SettingsWebViewScreen} options={({ route }) => ({ title: route.params.title })} />
  </Stack.Navigator>
);

export default SettingsStack;

