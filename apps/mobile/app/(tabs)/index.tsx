import { Link } from 'expo-router';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <Text style={styles.eyebrow}>DISCOVER • EXPLORE • EXPERIENCE</Text>
        <Text style={styles.title}>Africa Explorer</Text>
        <Text style={styles.subtitle}>
          Discover the beauty, culture and experiences of Africa.
        </Text>
        <Link href="/explore" style={styles.link}>
          Explore destinations
        </Link>
        <Text style={styles.footer}>54 countries. Countless experiences.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#123D2A' },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    backgroundColor: '#123D2A',
  },
  eyebrow: {
    color: '#D8B45A',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 18,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#E4EDE7',
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'center',
    marginTop: 16,
    maxWidth: 320,
  },
  link: {
    marginTop: 30,
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 24,
    backgroundColor: '#D8B45A',
    color: '#123D2A',
    fontSize: 14,
    fontWeight: '700',
    overflow: 'hidden',
  },
  footer: {
    position: 'absolute',
    bottom: 34,
    color: '#B8C9BE',
    fontSize: 12,
  },
});