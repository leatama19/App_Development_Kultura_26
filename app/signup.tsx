import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { router } from 'expo-router';

export default function Signup() {
  return (
    <View style={styles.container}>
      <View style={styles.semiCircle} />

      <Text style={styles.title}>Sign Up</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#777"
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#777"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#777"
          secureTextEntry
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          placeholderTextColor="#777"
          secureTextEntry
        />
      </View>

      <Pressable
        style={styles.signUpButton}
        onPress={() => router.push('/home')}
      >
        <Text style={styles.signUpText}>SIGN UP</Text>
      </Pressable>

      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>
          Already have an account?{' '}
        </Text>

        <Pressable onPress={() => router.push('/signin')}>
          <Text style={styles.signInButton}>Sign in</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 35,
    alignItems: 'center',
    backgroundColor: '#FFF8ED',
  },

  semiCircle: {
    width: 430,
    height: 215,
    borderBottomLeftRadius: 215,
    borderBottomRightRadius: 215,
    backgroundColor: '#F9D9D7',
    marginTop: -70,
    marginBottom: 35,
  },

  title: {
    width: '100%',
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#5279A8',
  },

  inputContainer: {
    width: '100%',
    borderBottomWidth: 1.5,
    borderBottomColor: '#5279A8',
    marginBottom: 22,
  },

  input: {
    width: '100%',
    height: 45,
    fontSize: 17,
    paddingHorizontal: 0,
    color: '#333333',
  },

  signUpButton: {
    width: '100%',
    height: 65,
    borderRadius: 30,
    backgroundColor: '#5279A8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 20,
  },

  signUpText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  signInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  signInText: {
    fontSize: 14,
    color: '#444444',
  },

  signInButton: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E45B68',
  },
});