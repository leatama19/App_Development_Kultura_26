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

function EventCard({
  title,
  date,
  location,
  image,
}: {
  title: string;
  date: string;
  location: string;
  image: string;
}) {
  return (
    <Pressable style={styles.smallEventCard}>
      <Image source={{ uri: image }} style={styles.smallEventImage} />
      <View style={styles.smallEventDetails}>
        <Text style={styles.smallEventTitle}>{title}</Text>
        <Text style={styles.smallEventDate}>{date}</Text>
        <Text style={styles.smallEventLocation}>{location}</Text>
      </View>
    </Pressable>
  );
}

function Photo({ image }: { image: string }) {
  return <Image source={{ uri: image }} style={styles.photo} />;
}

export default function Event() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900',
            }}
            style={styles.eventImage}
          />

          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={25} color="#5279A8" />
          </Pressable>
        </View>

        <View style={styles.details}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Barrio Fiesta</Text>

            <View style={styles.actionIcons}>
              <Pressable style={styles.actionButton}>
                <Ionicons
                  name="heart-outline"
                  size={24}
                  color="#E45B68"
                />
              </Pressable>

              <Pressable style={styles.actionButton}>
                <Ionicons
                  name="calendar-outline"
                  size={24}
                  color="#5279A8"
                />
              </Pressable>
            </View>
          </View>

          <Text style={styles.eventDate}>
            24 August · 12pm – 6pm
          </Text>

          <Text style={styles.eventLocation}>London</Text>

          <View style={styles.divider} />

          <Text style={styles.overviewTitle}>Overview</Text>

          <Text style={styles.description}>
            Join the Filipino community for a celebration of Filipino
            culture, food, music and entertainment. Come together with
            friends, family and members of the community for a fun-filled day.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>People you know</Text>

            <View style={styles.mutualCard}>
              <View style={styles.mutualAvatars}>
                {[1, 2, 3].map((item) => (
                  <View
                    key={item}
                    style={[
                      styles.mutualAvatar,
                      item === 2 && styles.avatarTwo,
                      item === 3 && styles.avatarThree,
                    ]}
                  >
                    <Ionicons
                      name="person"
                      size={18}
                      color="#5279A8"
                    />
                  </View>
                ))}
              </View>

              <View style={styles.mutualTextContainer}>
                <Text style={styles.mutualTitle}>
                  3 mutuals are going
                </Text>
                <Text style={styles.mutualSubtitle}>
                  See who you know at this event
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color="#5279A8"
              />
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Photos</Text>
              <Text style={styles.seeAll}>See all</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.photoRow}
            >
              <Photo image="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500" />
              <Photo image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500" />
              <Photo image="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500" />
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Events like this</Text>
              <Text style={styles.seeAll}>See all</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.eventRow}
            >
              <EventCard
                title="Filipino Festival"
                date="7 September · 11am"
                location="London"
                image="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=500"
              />

              <EventCard
                title="Filipino Community Day"
                date="14 September · 1pm"
                location="London"
                image="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500"
              />
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Have a question?</Text>

            <View style={styles.contactCard}>
              <View style={styles.contactIcon}>
                <Ionicons
                  name="chatbubble-outline"
                  size={22}
                  color="#5279A8"
                />
              </View>

              <View style={styles.contactText}>
                <Text style={styles.contactTitle}>
                  Contact the organisers
                </Text>
                <Text style={styles.contactSubtitle}>
                  Ask about the event or get more information
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color="#5279A8"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8ED',
  },

  content: {
    paddingBottom: 45,
  },

  imageContainer: {
    position: 'relative',
    marginTop: 20,
    marginHorizontal: 20,
  },

  eventImage: {
    width: '100%',
    height: 280,
    borderRadius: 30,
  },

  backButton: {
    position: 'absolute',
    top: 18,
    left: 18,
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#FFF8ED',
    alignItems: 'center',
    justifyContent: 'center',
  },

  details: {
    paddingHorizontal: 25,
    paddingTop: 22,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    flex: 1,
    fontSize: 30,
    fontWeight: '700',
    color: '#5279A8',
  },

  actionIcons: {
    flexDirection: 'row',
    marginLeft: 15,
  },

  actionButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F9D9D7',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  eventDate: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 10,
    color: '#333333',
  },

  eventLocation: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#F0D5C8',
    marginTop: 22,
    marginBottom: 10,
  },

  overviewTitle: {
    fontSize: 23,
    fontWeight: '700',
    color: '#5279A8',
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#555555',
  },

  section: {
    marginTop: 30,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#5279A8',
    marginBottom: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  seeAll: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E45B68',
  },

  mutualCard: {
    borderWidth: 1,
    borderColor: '#F0D5C8',
    borderRadius: 20,
    padding: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  mutualAvatars: {
    flexDirection: 'row',
    width: 80,
  },

  mutualAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DCE5F2',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarTwo: {
    marginLeft: -12,
    zIndex: 2,
  },

  avatarThree: {
    marginLeft: -12,
    zIndex: 1,
  },

  mutualTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  mutualTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },

  mutualSubtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 3,
  },

  photoRow: {
    gap: 10,
  },

  photo: {
    width: 145,
    height: 120,
    borderRadius: 20,
  },

  eventRow: {
    gap: 12,
  },

  smallEventCard: {
    width: 230,
    borderWidth: 1,
    borderColor: '#F0D5C8',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },

  smallEventImage: {
    width: '100%',
    height: 120,
  },

  smallEventDetails: {
    padding: 12,
  },

  smallEventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 6,
  },

  smallEventDate: {
    fontSize: 13,
    color: '#5279A8',
    marginBottom: 4,
  },

  smallEventLocation: {
    fontSize: 12,
    color: '#777777',
  },

  contactCard: {
    borderWidth: 1,
    borderColor: '#F0D5C8',
    borderRadius: 20,
    padding: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  contactIcon: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#DCE5F2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  contactText: {
    flex: 1,
    marginLeft: 12,
  },

  contactTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },

  contactSubtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 4,
  },
});