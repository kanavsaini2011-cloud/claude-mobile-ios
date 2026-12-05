import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, ActivityIndicator, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { useState } from 'react';

// Served by app.py on your PC over Tailscale.
const APP_URL = 'http://100.124.228.105:8080/';

export default function App() {
  const [loading, setLoading] = useState(true);
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      <WebView
        source={{ uri: APP_URL }}
        style={styles.web}
        onLoadEnd={() => setLoading(false)}
        allowsBackForwardNavigationGestures
        allowsInlineMediaPlayback
        contentInsetAdjustmentBehavior="never"
        bounces={false}
        textInteractionEnabled={false}
        // Allow plain-HTTP to the tailnet address.
        originWhitelist={['*']}
      />
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator color="#22d3ee" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#09090b' },
  web: { flex: 1, backgroundColor: '#09090b' },
  loader: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: '#09090b' },
});
