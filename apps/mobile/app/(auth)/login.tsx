import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sign in</Text>
      <Text style={styles.description}>
        Sign-in is not connected yet. You can continue exploring as a guest.
      </Text>
      <Link href="/(tabs)" style={styles.link}>
        Continue as a guest
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 16,
    backgroundColor: '#F7F8F5',
  },
  title: { color: '#123D2A', fontSize: 28, fontWeight: '800' },
  description: { color: '#526158', fontSize: 16, lineHeight: 24 },
  link: { color: '#123D2A', fontSize: 16, fontWeight: '700' },
});