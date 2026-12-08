import { Link } from 'expo-router';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>YOUR JOURNEY STARTS HERE</Text>
        <Text style={styles.title}>Tour Africa</Text>
        <Text style={styles.description}>
          Discover the beauty, culture and experiences of Africa.
        </Text>
        <Link href="/(tabs)" asChild>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Explore as a guest</Text>
          </Pressable>
        </Link>
        <Link href="/(auth)/login" style={styles.secondaryLink}>
          Sign in
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#123D2A' },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  eyebrow: {
    color: '#D8B45A',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    textAlign: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 18,
  },
  description: {
    color: '#E4EDE7',
    fontSize: 16,
    lineHeight: 25,
    marginTop: 16,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#D8B45A',
    borderRadius: 24,
    marginTop: 30,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  primaryButtonText: { color: '#123D2A', fontSize: 14, fontWeight: '700' },
  secondaryLink: { color: '#FFFFFF', marginTop: 20, fontWeight: '600' },
});