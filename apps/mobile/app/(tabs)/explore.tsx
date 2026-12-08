import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Explore Africa</Text>
      <Text style={styles.description}>
        Browse countries and discover attractions for your next trip.
      </Text>
      <Link href="/country/kenya" style={styles.link}>
        Open a country
      </Link>
      <Link href="/attraction/serengeti" style={styles.link}>
        Open an attraction
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: '#F7F8F5',
  },
  title: { color: '#123D2A', fontSize: 28, fontWeight: '800' },
  description: { color: '#526158', fontSize: 16, lineHeight: 24 },
  link: {
    color: '#123D2A',
    fontSize: 16,
    fontWeight: '700',
    paddingVertical: 8,
  },
});