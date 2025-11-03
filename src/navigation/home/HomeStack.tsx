import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../../screens/home/HomeScreen';
import CategoryLinksScreen from '../../screens/home/CategoryLinksScreen';

export type HomeStackParamList = {
  HomeMain: undefined;
  CategoryLinks: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
    <Stack.Screen name="CategoryLinks" component={CategoryLinksScreen} options={{ title: 'Category and Links' }} />
  </Stack.Navigator>
);

export default HomeStack;

