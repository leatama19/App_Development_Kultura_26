import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';

export default function Tickets() {
  const [activeTab, setActiveTab] = useState<'tickets' | 'past'>('tickets');

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <Text style={styles.title}>My Tickets</Text>

        <View style={styles.tabs}>
          <Pressable
            style={styles.tab}
            onPress={() => setActiveTab('tickets')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'tickets' && styles.activeTabText,
              ]}
            >
              Tickets
            </Text>

            {activeTab === 'tickets' && <View style={styles.underline} />}
          </Pressable>

          <Pressable
            style={styles.tab}
            onPress={() => setActiveTab('past')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'past' && styles.activeTabText,
              ]}
            >
              Past Events
            </Text>

            {activeTab === 'past' && <View style={styles.underline} />}
          </Pressable>
        </View>

        {activeTab === 'tickets' ? (
          <Pressable
            style={styles.ticket}
            onPress={() => router.push('/event')}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900',
              }}
              style={styles.ticketImage}
            />

            <View style={styles.ticketDetails}>
              <View style={styles.eventInformation}>
                <Text style={styles.eventTitle}>Barrio Fiesta</Text>

                <View style={styles.infoRow}>
                  <Ionicons
                    name="calendar-outline"
                    size={18}
                    color="#4F8FA8"
                  />
                  <Text style={styles.infoText}>24 August</Text>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons
                    name="location-outline"
                    size={18}
                    color="#4F8FA8"
                  />
                  <Text style={styles.infoText}>London</Text>
                </View>
              </View>

              <View style={styles.qrPlaceholder}>
                <Ionicons
                  name="qr-code-outline"
                  size={75}
                  color="#D96B72"
                />
                <Text style={styles.ticketText}>Your ticket</Text>
              </View>
            </View>
          </Pressable>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="calendar-outline"
              size={55}
              color="#4F8FA8"
            />

            <Text style={styles.emptyTitle}>No recent events</Text>

            <Text style={styles.emptyDescription}>
              Your past events will appear here.
            </Text>
          </View>
        )}
      </View>

      <View style={styles.navigationBar}>
        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/home')}
        >
          <Ionicons name="home" size={30} color="#292929" />
          <Text style={styles.navText}>Home</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/tickets')}
        >
          <Ionicons name="ticket" size={30} color="#D96B72" />
          <Text style={styles.navText}>Tickets</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/chat')}
        >
          <Ionicons name="chatbubble" size={30} color="#292929" />
          <Text style={styles.navText}>Chat</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/profile')}
        >
          <Ionicons name="person" size={30} color="#292929" />
          <Text style={styles.navText}>Profile</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F0',
    paddingHorizontal: 20,
  },

  mainContent: {
    flex: 1,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: 60,
    marginBottom: 25,
    color: '#292929',
  },

  tabs: {
    flexDirection: 'row',
    marginBottom: 25,
  },

  tab: {
    marginRight: 35,
    alignItems: 'center',
    paddingBottom: 8,
  },

  tabText: {
    fontSize: 18,
    color: '#777777',
    fontWeight: '500',
  },

  activeTabText: {
    color: '#292929',
    fontWeight: '700',
  },

  underline: {
    height: 2,
    width: '100%',
    backgroundColor: '#D96B72',
    marginTop: 7,
  },

  ticket: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8DCCB',
  },

  ticketImage: {
    width: '100%',
    height: 170,
  },

  ticketDetails: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  eventInformation: {
    flex: 1,
    paddingRight: 10,
  },

  eventTitle: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 10,
    color: '#292929',
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  infoText: {
    fontSize: 15,
    marginLeft: 8,
    color: '#444444',
  },

  qrPlaceholder: {
    width: 90,
    alignItems: 'center',
    justifyContent: 'center',
  },

  ticketText: {
    fontSize: 11,
    color: '#777777',
    marginTop: 4,
    textAlign: 'center',
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 150,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: '700',
    marginTop: 15,
    color: '#292929',
  },

  emptyDescription: {
    fontSize: 14,
    color: '#777777',
    marginTop: 7,
  },

  navigationBar: {
    width: '100%',
    height: 100,
    borderRadius: 40,
    backgroundColor: '#F7EBD8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 15,
    paddingHorizontal: 10,
  },

  navItem: {
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navText: {
    fontSize: 12,
    marginTop: 5,
    color: '#292929',
  },
});