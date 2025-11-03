import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/colors';

// Placeholder: Using a simple message if webview lib isn't installed yet.
// Replace with `react-native-webview` <WebView source={{ uri: url }} /> when deps installed.

type Props = { url: string };

const GenericWebView: React.FC<Props> = ({ url }) => {
  return (
    <View style={styles.container}>
      <View style={styles.banner}><Text style={styles.bannerText}>WebView</Text></View>
      <View style={styles.body}> 
        <Text style={styles.info}>Loading: {url}</Text>
        <Text style={styles.infoMuted}>Install react-native-webview to render the page.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.backgroundDark },
  banner: { backgroundColor: theme.colors.headerPink, paddingVertical: 12, paddingHorizontal: 16 },
  bannerText: { color: '#2a1c1c', fontWeight: '700' },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  info: { color: theme.colors.textPrimary, marginBottom: 8 },
  infoMuted: { color: theme.colors.textMuted },
});

export default GenericWebView;

