import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { theme } from '../../theme/colors';
import Section from '../../components/Section';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/home/HomeStack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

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

        {/* Creator Info Card */}
        <View style={styles.infoCard}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.infoTitle}>Jagat Sakshi Das</Text>
            <View style={styles.socialRow}>
              <View style={styles.socialIcon}><MaterialCommunityIcons name="instagram" color={theme.colors.textPrimary} size={20} /></View>
              <View style={styles.socialIcon}><MaterialCommunityIcons name="facebook" color={theme.colors.textPrimary} size={20} /></View>
              <View style={styles.socialIcon}><MaterialCommunityIcons name="youtube" color={theme.colors.textPrimary} size={20} /></View>
            </View>
          </View>
          <View style={styles.avatarPlaceholder} />
        </View>

        {/* Temple Contact Card */}
        <View style={styles.contactCard}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.contactLine}>Sri Sri Krishna Balarama</Text>
            <Text style={styles.contactLine}>Temple ISKCON Pakaloor Road,</Text>
            <Text style={styles.contactLine}>Pallichal</Text>
            <Text style={[styles.contactLine, { marginTop: 8 }]}>Tel  : +91 99955 55986</Text>
            <Text style={styles.contactLine}>Email: info@iskcontrivandrum.org</Text>
          </View>
          <View style={styles.logoPlaceholder} />
        </View>

        {/* Follow Us Card */}
        <View style={[styles.infoCard, styles.followCard, { alignItems: 'flex-start'}]}>
          <Text numberOfLines={1} style={[styles.infoTitle, styles.followTitle]}>Follow Us(Suddha Bhakti)</Text>
          <View style={styles.followIconsRow}>
            <View style={[styles.socialCircle, { marginLeft: 0 }]}><MaterialCommunityIcons name="facebook" color="#1877F2" size={24} /></View>
            <View style={styles.socialCircle}><MaterialCommunityIcons name="youtube" color="#FF0000" size={24} /></View>
            <View style={styles.socialCircle}><MaterialCommunityIcons name="instagram" color="#E1306C" size={24} /></View>
            <View style={styles.socialCircle}><MaterialCommunityIcons name="whatsapp" color="#25D366" size={24} /></View>
            <View style={styles.socialCircle}><MaterialCommunityIcons name="telegram" color="#229ED9" size={24} /></View>
          </View>
        </View>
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
  infoCard: {
    marginTop: 24,
    marginHorizontal: 16,
    backgroundColor: theme.colors.cardDark,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactCard: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: theme.colors.cardDark,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTitle: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  followCard: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  followIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    // use margins on children to ensure consistent spacing across RN versions
  },
  followTitle: {
    flex: 1,
    marginRight: 12,
    flexShrink: 1,
    textAlign: 'left',
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#2c2424',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#725c5c',
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#2c2424',
  },
  contactLine: {
    color: theme.colors.textPrimary,
    opacity: 0.9,
    marginBottom: 2,
  },
  socialCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2c2424',
    alignItems: 'center',
    justifyContent: 'center',
    // subtle shadow/elevation
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    marginLeft: 12,
  },
});

export default HomeScreen;

