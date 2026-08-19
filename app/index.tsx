import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <Text style={styles.logo}>KULTURA</Text>
        <View style={styles.circle} />
      </View>

      <Text style={styles.title}>
        Welcome
      </Text>

      <Text style={styles.description}>
        Find Filipino events, places and communities across the UK.
      </Text>

      <View style={styles.tagalogContainer}>
        <Text style={styles.tagalog}>
          Tara, sama tayo.
        </Text>

        <Text style={styles.translation}>
          Come, let's go together.
        </Text>
      </View>

      <Pressable
        style={styles.getStarted}
        onPress={() => router.push('/signup')}
      >
        <Text style={styles.getStartedText}>
          Get Started
        </Text>
      </Pressable>

      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>
          Already have an account?{' '}
        </Text>

        <Pressable onPress={() => router.push('/signin')}>
          <Text style={styles.signInButton}>
            Sign in
          </Text>
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    backgroundColor: '#FFF8ED',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 35,
  },

  logo: {
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#5279A8',
    marginBottom: 12,
  },

  circle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#F9D9D7',
    borderWidth: 3,
    borderColor: '#E45B68',
  },

  title: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#5279A8',
  },

  description: {
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
    paddingHorizontal: 25,
    marginBottom: 8,
    color: '#444444',
  },

  tagalogContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  tagalog: {
    fontSize: 14,
    color: '#E45B68',
    fontWeight: '500',
  },

  translation: {
    fontSize: 12,
    color: '#777777',
    fontStyle: 'italic',
    marginTop: 3,
  },

  getStarted: {
    width: 260,
    height: 65,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5279A8',
    marginBottom: 22,
  },

  getStartedText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '600',
  },

  signInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  signInText: {
    fontSize: 15,
    color: '#444444',
  },

  signInButton: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#E45B68',
  },

});