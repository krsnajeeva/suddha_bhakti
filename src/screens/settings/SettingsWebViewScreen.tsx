import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '../../navigation/settings/SettingsStack';
import GenericWebView from '../GenericWebView';
import { theme } from '../../theme/colors';

type Props = NativeStackScreenProps<SettingsStackParamList, 'SettingsWeb'>;

const SettingsWebViewScreen = ({ route }: Props) => {
  const { url } = route.params;
  return (
    <View style={styles.container}>
      <GenericWebView url={url} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundDark },
});

export default SettingsWebViewScreen;

