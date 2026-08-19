import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';

const events = [
  {
    title: 'Barrio Fiesta',
    date: '24 August',
    location: 'London',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
  },
  {
    title: 'Filipino Food Festival',
    date: '10 August',
    location: 'London',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600',
  },
];

const menuItems = [
  { icon: 'settings-outline', label: 'Settings' },
  { icon: 'notifications-outline', label: 'Notifications' },
  { icon: 'lock-closed-outline', label: 'Privacy' },
  { icon: 'help-circle-outline', label: 'Help & Support' },
];

export default function Profile() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.headerShape}>
          <View style={styles.semiCircle} />

          <Pressable
            style={styles.moreButton}
            onPress={() => setMenuOpen(!menuOpen)}
          >
            <Ionicons
              name="ellipsis-horizontal"
              size={25}
              color="#6F91B5"
            />
          </Pressable>

          {menuOpen && (
            <View style={styles.menu}>
              {menuItems.map((item) => (
                <Pressable key={item.label} style={styles.menuItem}>
                  <Ionicons
                    name={item.icon as any}
                    size={19}
                    color="#6F91B5"
                  />
                  <Text style={styles.menuText}>{item.label}</Text>
                </Pressable>
              ))}

              <Pressable style={styles.menuItem}>
                <Ionicons
                  name="log-out-outline"
                  size={19}
                  color="#D98A91"
                />
                <Text style={[styles.menuText, styles.logoutText]}>
                  Log Out
                </Text>
              </Pressable>
            </View>
          )}

          <View style={styles.profilePicture}>
            <Ionicons
              name="person"
              size={48}
              color="#6F91B5"
            />
          </View>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.name}>User</Text>

          <Text style={styles.bio}>
            20!
            Huge hike lover 
          </Text>

          <Pressable style={styles.editButton}>
            <Text style={styles.editButtonText}>
              Edit Profile
            </Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Recent Events
          </Text>

          {events.map((event) => (
            <Pressable
              key={event.title}
              style={styles.eventCard}
            >
              <Image
                source={{ uri: event.image }}
                style={styles.eventImage}
              />

              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>
                  {event.title}
                </Text>

                <Text style={styles.eventDate}>
                  {event.date}
                </Text>

                <Text style={styles.eventLocation}>
                  {event.location}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color="#6F91B5"
              />
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Following
          </Text>

          <View style={styles.followingRow}>
            {[1, 2, 3, 4].map((item) => (
              <View key={item} style={styles.followCircle} />
            ))}
          </View>
        </View>

        <Pressable
          style={styles.favouriteCard}
          onPress={() => router.push('/favourited')}
        >
          <Ionicons
            name="heart-outline"
            size={24}
            color="#D98A91"
          />

          <Text style={styles.favouriteText}>
            Favourites
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#6F91B5"
          />
        </Pressable>
      </ScrollView>

      <View style={styles.navigationBar}>
        <NavItem
          icon="home-outline"
          label="Home"
          route="/home"
        />

        <NavItem
          icon="ticket-outline"
          label="Tickets"
          route="/tickets"
        />

        <NavItem
          icon="chatbubble-outline"
          label="Chat"
          route="/chat"
        />

        <NavItem
          icon="person"
          label="Profile"
          active
          route="/profile"
        />
      </View>
    </View>
  );
}

function NavItem({
  icon,
  label,
  route,
  active = false,
}: {
  icon: any;
  label: string;
  route: string;
  active?: boolean;
}) {
  return (
    <Pressable
      style={styles.navItem}
      onPress={() => router.push(route as any)}
    >
      <Ionicons
        name={icon}
        size={28}
        color={active ? '#D98A91' : '#6F91B5'}
      />
      <Text style={styles.navText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8ED',
  },

  content: {
    paddingBottom: 25,
  },

  headerShape: {
    height: 230,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },

  semiCircle: {
    position: 'absolute',
    top: -140,
    width: 480,
    height: 330,
    borderRadius: 240,
    backgroundColor: '#F9D9D7',
  },

  moreButton: {
    position: 'absolute',
    right: 25,
    top: 55,
    zIndex: 3,
  },

  menu: {
    position: 'absolute',
    right: 20,
    top: 88,
    width: 190,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 6,
    zIndex: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  menuText: {
    fontSize: 14,
    marginLeft: 12,
    color: '#292929',
  },

  logoutText: {
    color: '#D98A91',
  },

  profilePicture: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#FFF8ED',
    borderWidth: 3,
    borderColor: '#6F91B5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: -20,
    zIndex: 2,
  },

  profileInfo: {
    alignItems: 'center',
    paddingTop: 35,
    paddingHorizontal: 25,
  },

  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#6F91B5',
  },

  bio: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginTop: 7,
  },

  editButton: {
    marginTop: 15,
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#6F91B5',
  },

  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  section: {
    marginTop: 30,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 12,
    color: '#6F91B5',
  },

  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8DCCB',
  },

  eventImage: {
    width: 65,
    height: 65,
    borderRadius: 15,
  },

  eventInfo: {
    flex: 1,
    marginLeft: 12,
  },

  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#292929',
  },

  eventDate: {
    fontSize: 13,
    marginTop: 4,
    color: '#6F91B5',
  },

  eventLocation: {
    fontSize: 12,
    color: '#777777',
    marginTop: 2,
  },

  followingRow: {
    flexDirection: 'row',
    gap: 15,
  },

  followCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#E4EDF4',
    borderWidth: 2,
    borderColor: '#6F91B5',
  },

  favouriteCard: {
    marginHorizontal: 20,
    marginTop: 25,
    padding: 17,
    borderRadius: 20,
    backgroundColor: '#F9D9D7',
    flexDirection: 'row',
    alignItems: 'center',
  },

  favouriteText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
    color: '#292929',
  },

  navigationBar: {
    width: '90%',
    height: 100,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8DCCB',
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
    color: '#333333',
  },
});