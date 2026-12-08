import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Map</Text>
      <Text style={styles.description}>
        Map browsing will be available here.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 12,
    backgroundColor: '#F7F8F5',
  },
  title: { color: '#123D2A', fontSize: 28, fontWeight: '800' },
  description: { color: '#526158', fontSize: 16, lineHeight: 24 },
});
