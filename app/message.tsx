import {
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';

export default function Message() {
  const { name } = useLocalSearchParams();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.push('/chat')}
        >
          <Ionicons name="arrow-back" size={27} color="#292929" />
        </Pressable>

        <View style={styles.headerInfo}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color="#4F8FA8" />
          </View>

          <Text style={styles.name}>
            {name || 'Maria Santos'}
          </Text>
        </View>

        <Pressable style={styles.menuButton}>
          <Ionicons
            name="ellipsis-vertical"
            size={25}
            color="#292929"
          />
        </Pressable>
      </View>

      <ScrollView
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.invitation}>
          <Text style={styles.invitationText}>
            Maria has invited you to join this event
          </Text>

          <Pressable
            style={styles.eventCard}
            onPress={() => router.push('/event')}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
              }}
              style={styles.eventImage}
            />

            <View style={styles.eventDetails}>
              <Text style={styles.eventTitle}>Barrio Fiesta</Text>

              <View style={styles.eventInfo}>
                <Ionicons
                  name="calendar-outline"
                  size={16}
                  color="#4F8FA8"
                />
                <Text style={styles.eventInfoText}>24 August</Text>
              </View>

              <View style={styles.eventInfo}>
                <Ionicons
                  name="location-outline"
                  size={16}
                  color="#4F8FA8"
                />
                <Text style={styles.eventInfoText}>London</Text>
              </View>
            </View>
          </Pressable>
        </View>

        <View style={styles.receivedMessage}>
          <Text style={styles.messageText}>
            Hey! Are you going to Barrio Fiesta?
          </Text>
        </View>

        <View style={styles.sentMessage}>
          <Text style={styles.sentMessageText}>
            Yeah! I think I'm going 😊
          </Text>
        </View>

        <View style={styles.receivedMessage}>
          <Text style={styles.messageText}>
            Nice! Maybe we can meet there!
          </Text>
        </View>
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Message..."
          placeholderTextColor="#777777"
        />

        <Pressable style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#FFFFFF" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F0',
  },

  header: {
    height: 95,
    paddingTop: 45,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E8DCCB',
    backgroundColor: '#FFF9F0',
  },

  backButton: {
    width: 35,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  headerInfo: {
    flex: 1,
    marginLeft: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#DDECF0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  name: {
    fontSize: 19,
    fontWeight: '700',
    marginLeft: 10,
    color: '#292929',
  },

  menuButton: {
    width: 35,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  chat: {
    flex: 1,
  },

  chatContent: {
    padding: 20,
    paddingBottom: 25,
  },

  invitation: {
    width: '92%',
    alignSelf: 'center',
    marginBottom: 18,
  },

  invitationText: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 8,
  },

  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8DCCB',
    overflow: 'hidden',
  },

  eventImage: {
    width: '100%',
    height: 110,
  },

  eventDetails: {
    padding: 12,
  },

  eventTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 7,
    color: '#292929',
  },

  eventInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  eventInfoText: {
    fontSize: 13,
    marginLeft: 6,
    color: '#444444',
  },

  receivedMessage: {
    alignSelf: 'flex-start',
    maxWidth: '75%',
    backgroundColor: '#F7EBD8',
    borderRadius: 20,
    padding: 13,
    marginBottom: 12,
  },

  sentMessage: {
    alignSelf: 'flex-end',
    maxWidth: '75%',
    backgroundColor: '#D96B72',
    borderRadius: 20,
    padding: 13,
    marginBottom: 12,
  },

  messageText: {
    color: '#292929',
    fontSize: 14,
  },

  sentMessageText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E8DCCB',
    backgroundColor: '#FFF9F0',
  },

  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#F7EBD8',
    borderRadius: 24,
    paddingHorizontal: 18,
    fontSize: 15,
    color: '#292929',
  },

  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#4F8FA8',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});