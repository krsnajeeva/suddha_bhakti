import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '../../theme/colors';
import Section from '../../components/Section';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/home/HomeStack';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeMain'>;

const buildData = (prefix: string) =>
  Array.from({ length: 8 }).map((_, i) => ({ id: `${prefix}-${i}`, title: `${prefix} ${i + 1}` }));

const HomeScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.headerText}>ശുദ്ധഭക്തി</Text></View>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Section title="Category and Links" data={buildData('Item')} onSeeAll={() => navigation.navigate('CategoryLinks')} />
        <Section title="Story and Links" data={buildData('Story')} onSeeAll={() => navigation.navigate('CategoryLinks')} />
        <Section title="Prayer and Links" data={buildData('Prayer')} onSeeAll={() => navigation.navigate('CategoryLinks')} />
        <Section title="Media and Links" data={buildData('Media')} onSeeAll={() => navigation.navigate('CategoryLinks')} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundDark },
  header: {
    backgroundColor: theme.colors.headerPink,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerText: {
    color: '#2a1c1c',
    fontWeight: '700',
    fontSize: 20,
  },
});

export default HomeScreen;

