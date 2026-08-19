import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.greeting}>
          Mabuhay, User!
        </Text>

        <View style={styles.topIcons}>

          <Pressable>
            <Ionicons
              name="notifications-outline"
              size={27}
              color="#292929"
            />
          </Pressable>

          <Pressable
            onPress={() => router.push('/favourited')}
          >
            <Ionicons
              name="heart-outline"
              size={27}
              color="#D96B72"
            />
          </Pressable>

          <Pressable>
            <Ionicons
              name="calendar-outline"
              size={27}
              color="#292929"
            />
          </Pressable>

        </View>

      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchBar}>

        <Ionicons
          name="search-outline"
          size={22}
          color="#777777"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search events, places..."
          placeholderTextColor="#777777"
        />

        <Pressable>
          <Ionicons
            name="options-outline"
            size={23}
            color="#292929"
          />
        </Pressable>

      </View>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.eventsContainer}>

          {/* WHAT'S HAPPENING */}
          <Text style={styles.sectionTitle}>
            What's happening?
          </Text>

          {/* FEATURED EVENT */}
          <Pressable
            style={styles.featuredEvent}
            onPress={() => router.push('/event')}
          >

            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900',
              }}
              style={styles.featuredImage}
            />

            <View style={styles.featuredDetails}>

              <Text style={styles.featuredLabel}>
                FEATURED EVENT
              </Text>

              <Text style={styles.featuredTitle}>
                Barrio Fiesta
              </Text>

              <View style={styles.eventInfo}>

                <Ionicons
                  name="calendar-outline"
                  size={18}
                  color="#4F8FA8"
                />

                <Text style={styles.eventInfoText}>
                  24 August
                </Text>

              </View>

              <View style={styles.eventInfo}>

                <Ionicons
                  name="location-outline"
                  size={18}
                  color="#4F8FA8"
                />

                <Text style={styles.eventInfoText}>
                  London
                </Text>

              </View>

            </View>

          </Pressable>

          {/* UPCOMING EVENTS */}
          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Upcoming Events
            </Text>

            <Text style={styles.seeAll}>
              See all →
            </Text>

          </View>

          <View style={styles.eventCards}>

            <View style={styles.smallEventCard}>

              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600',
                }}
                style={styles.smallEventImage}
              />

              <View style={styles.smallEventDetails}>

                <Text style={styles.cardTitle}>
                  Filipino Food Festival
                </Text>

                <Text style={styles.cardLocation}>
                  Birmingham
                </Text>

              </View>

            </View>

            <View style={styles.smallEventCard}>

              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600',
                }}
                style={styles.smallEventImage}
              />

              <View style={styles.smallEventDetails}>

                <Text style={styles.cardTitle}>
                  Hyde Park Scrapbook Event
                </Text>

                <Text style={styles.cardLocation}>
                  London
                </Text>

              </View>

            </View>

          </View>

          {/* RECOMMENDED */}
          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Recommended for you
            </Text>

            <Text style={styles.seeAll}>
              See all →
            </Text>

          </View>

          <View style={styles.recommendedCards}>

            <View style={styles.recommendedCard}>

              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600',
                }}
                style={styles.recommendedImage}
              />

              <View style={styles.recommendedDetails}>

                <Text style={styles.recommendationTitle}>
                  Filipino restaurants
                </Text>

                <Text style={styles.recommendationDescription}>
                  Places recommended by the community.
                </Text>

              </View>

            </View>

            <View style={styles.recommendedCard}>

              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600',
                }}
                style={styles.recommendedImage}
              />

              <View style={styles.recommendedDetails}>

                <Text style={styles.recommendationTitle}>
                  Community and Support
                </Text>

                <Text style={styles.recommendationDescription}>
                  Connect with people near you.
                </Text>

              </View>

            </View>

          </View>

        </View>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.navigationBar}>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/home')}
        >
          <Ionicons
            name="home"
            size={30}
            color="#D96B72"
          />

          <Text style={styles.navText}>
            Home
          </Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/tickets')}
        >
          <Ionicons
            name="ticket-outline"
            size={30}
            color="#292929"
          />

          <Text style={styles.navText}>
            Tickets
          </Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/chat')}
        >
          <Ionicons
            name="chatbubble-outline"
            size={30}
            color="#292929"
          />

          <Text style={styles.navText}>
            Chat
          </Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push('/profile')}
        >
          <Ionicons
            name="person-outline"
            size={30}
            color="#292929"
          />

          <Text style={styles.navText}>
            Profile
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF9F0',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 15,
  },

  greeting: {
    fontSize: 23,
    fontWeight: '600',
    color: '#292929',
  },

  topIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },

  searchBar: {
    height: 52,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    marginLeft: 10,
    color: '#292929',
  },

  scrollContent: {
    paddingBottom: 10,
  },

  eventsContainer: {
    marginHorizontal: 18,
    backgroundColor: '#F7EBD8',
    borderRadius: 30,
    padding: 20,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 15,
    color: '#292929',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 15,
    color: '#D96B72',
  },

  featuredEvent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 25,
  },

  featuredImage: {
    width: '100%',
    height: 150,
  },

  featuredDetails: {
    padding: 18,
  },

  featuredLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 7,
    color: '#D96B72',
  },

  featuredTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    color: '#292929',
  },

  eventInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  eventInfoText: {
    fontSize: 15,
    marginLeft: 8,
    color: '#444444',
  },

  eventCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 25,
  },

  smallEventCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
  },

  smallEventImage: {
    width: '100%',
    height: 90,
  },

  smallEventDetails: {
    padding: 12,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#292929',
  },

  cardLocation: {
    fontSize: 13,
    marginTop: 4,
    color: '#777777',
  },

  recommendedCards: {
    gap: 12,
  },

  recommendedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
  },

  recommendedImage: {
    width: '100%',
    height: 120,
  },

  recommendedDetails: {
    padding: 14,
  },

  recommendationTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#292929',
  },

  recommendationDescription: {
    fontSize: 13,
    marginTop: 4,
    color: '#777777',
  },

  navigationBar: {
    width: '90%',
    height: 100,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    alignSelf: 'center',
    marginVertical: 15,
    paddingHorizontal: 10,
  },

  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
  },

  navText: {
    fontSize: 12,
    marginTop: 5,
    color: '#292929',
  },

});