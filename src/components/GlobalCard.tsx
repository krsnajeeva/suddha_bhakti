import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { theme } from '../theme/colors';

type Props = {
  title: string;
  image?: ImageSourcePropType;
  onPress?: () => void;
  width?: number;
};

const CARD_WIDTH_DEFAULT = 120;

const GlobalCard: React.FC<Props> = ({ title, image, onPress, width = CARD_WIDTH_DEFAULT }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[styles.container, { width }]}> 
      {image ? (
        <Image source={image} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, { backgroundColor: '#6d5b5b' }]} />
      )}
      <View style={styles.footer}> 
        <Text numberOfLines={1} style={styles.title}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: theme.colors.cardDark,
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#444',
  },
  footer: {
    backgroundColor: theme.colors.cardFooterPink,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  title: {
    color: '#2a1c1c',
    fontWeight: '600',
    fontSize: 12,
  },
});

export default GlobalCard;

