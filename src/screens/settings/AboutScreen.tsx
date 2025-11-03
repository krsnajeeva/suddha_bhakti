import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { theme } from '../../theme/colors';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.header}><Text style={styles.headerText}>About</Text></View>
      <Text style={styles.title}>Suddha Bhakti</Text>
      <Text style={styles.body}>Suddha Bhakti is a website dedicated to sharing pure and authentic spiritual knowledge in Malayalam, following the teachings of the revered Acharyas of the Brahma-Madhva-Gaudiya Sampradaya. It aims to guide sincere seekers on the path of devotion, providing them with insightful resources to deepen their understanding of true spiritual practice.</Text>
      <Text style={styles.subtitle}>With Heartfelt Gratitude</Text>
      <Text style={styles.body}>This humble spiritual service is being carried forward with the loving support of devoted souls who have generously contributed their time and skills.</Text>
      <Text style={styles.body}>We sincerely thank the devotees who have offered their seva in: Content Preparation, Translation, Proofreading, Designing, Typing, and more.</Text>
      <Text style={styles.subtitle}>Devotees Who Offered Their Seva:</Text>
      <Text style={styles.body}>{`1) H.G.Gunavan nitai das\n2) H.G.Vasudeva Vaishnava das\n3) H.G.Nava Kishori Devi Dasi\n4) H.G.Shyama Smita Devi Dasi\n5) Mini.K.M`}</Text>
      <Text style={styles.italic}>We bow in gratitude at the feet of all who serve this divine mission with love and sincerity.</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundDark },
  header: { backgroundColor: theme.colors.headerPink, paddingHorizontal: 16, paddingVertical: 14 },
  headerText: { color: '#2a1c1c', fontWeight: '700' },
  title: { color: theme.colors.textPrimary, fontSize: 28, fontWeight: '800', marginTop: 16 },
  subtitle: { color: theme.colors.textPrimary, marginTop: 16, fontWeight: '700', fontSize: 16 },
  body: { color: theme.colors.textPrimary, opacity: 0.9, marginTop: 8, lineHeight: 22 },
  italic: { color: theme.colors.textPrimary, marginTop: 16, fontStyle: 'italic' },
});

export default AboutScreen;

