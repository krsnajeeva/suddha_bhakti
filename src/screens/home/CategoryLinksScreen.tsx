import React from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import { theme } from '../../theme/colors';
import GlobalCard from '../../components/GlobalCard';
const CARD_WIDTH = (Dimensions.get('window').width - 16 * 2 - 12) / 2; // padding and gap

const data = Array.from({ length: 12 }).map((_, i) => ({ id: `c-${i}`, title: `Item ${i + 1}` }));

const CategoryLinksScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.headerText}>Category and Links</Text></View>
      <FlatList
        contentContainerStyle={{ padding: 16 }}
        columnWrapperStyle={{ gap: 12 }}
        data={data}
        numColumns={2}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <GlobalCard width={CARD_WIDTH} title={item.title} image={item.image} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundDark },
  header: { backgroundColor: theme.colors.headerPink, paddingHorizontal: 16, paddingVertical: 14 },
  headerText: { color: '#2a1c1c', fontWeight: '700', fontSize: 18 },
});

export default CategoryLinksScreen;

