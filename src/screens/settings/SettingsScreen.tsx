import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { theme } from '../../theme/colors';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '../../navigation/settings/SettingsStack';
import GenericWebView from '../GenericWebView';

type Props = NativeStackScreenProps<SettingsStackParamList, 'SettingsHome'>;

type Item = { id: string; title: string; type: 'web' | 'about'; url?: string; icon?: string };

const items: Item[] = [
  { id: 'profile', title: 'Profile', type: 'web', url: 'https://www.google.com', icon: '👤' },
  { id: 'language', title: 'Language', type: 'web', url: 'https://www.google.com', icon: '🌐' },
  { id: 'person', title: 'Jagat Sakshi Das', type: 'web', url: 'https://www.google.com', icon: '🧑' },
  { id: 'temple', title: 'ISKCON Thiruvananthapuram', type: 'web', url: 'https://www.google.com', icon: '🏛️' },
  { id: 'about', title: 'About', type: 'about', icon: '⚙️' },
];

const SettingsScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.headerText}>Settings</Text></View>
      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => {
              if (item.type === 'about') {
                navigation.navigate('About');
              } else if (item.url) {
                navigation.navigate('SettingsWeb', { title: item.title, url: item.url });
              }
            }}
          >
            <Text style={styles.icon}>{item.icon ?? '⬤'}</Text>
            <Text style={styles.rowTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        ListFooterComponent={<View style={{ height: 24 }} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundDark },
  header: { backgroundColor: theme.colors.headerPink, paddingHorizontal: 16, paddingVertical: 14 },
  headerText: { color: '#2a1c1c', fontWeight: '700', fontSize: 20 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    backgroundColor: '#231717',
  },
  icon: { marginRight: 12, fontSize: 20, color: theme.colors.textPrimary },
  rowTitle: { color: theme.colors.textPrimary, fontSize: 16 },
  divider: { height: 1, backgroundColor: theme.colors.divider, marginLeft: 16 },
});

export default SettingsScreen;

