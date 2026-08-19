import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { router } from 'expo-router';

export default function Login() {
  return (
    <View style={styles.container}>

    
      <View style={styles.semiCircle} />

    
      <Text style={styles.title}>
        Sign In
      </Text>

     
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

    
      <Pressable
        style={styles.signInButton}
        onPress={() => router.push('/home')}
      >
        <Text style={styles.signInButtonText}>
          SIGN IN
        </Text>
      </Pressable>

     
      <View style={styles.signUpContainer}>
        <Text style={styles.signUpText}>
          Don't have an account?{' '}
        </Text>

        <Pressable onPress={() => router.push('/signup')}>
          <Text style={styles.signUpLink}>
            Sign Up
          </Text>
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
    marginBottom: 25,
  },

  input: {
    width: '100%',
    height: 45,
    fontSize: 17,
    paddingHorizontal: 0,
    color: '#222222',
  },


  signInButton: {
    width: '100%',
    height: 65,
    borderRadius: 30,
    backgroundColor: '#5279A8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },


  signUpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  signUpText: {
    fontSize: 14,
    color: '#333333',
  },

  signUpLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E45B68',
  },

});