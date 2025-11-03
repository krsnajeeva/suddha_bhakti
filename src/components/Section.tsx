import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import GlobalCard from './GlobalCard';
import { theme } from '../theme/colors';

type Item = { id: string; title: string; image: any };

type Props = {
  title: string;
  data: Item[];
  onSeeAll?: () => void;
};

const Section: React.FC<Props> = ({ title, data, onSeeAll }) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        {onSeeAll && (
          <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <GlobalCard title={item.title} image={item.image} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 16 },
  headerRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    color: theme.colors.textPrimary,
    opacity: 0.9,
    fontWeight: '600',
  },
});

export default Section;

