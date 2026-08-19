import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';

export default function Chat() {
  const [activeTab, setActiveTab] = useState<'messages' | 'groups'>(
    'messages'
  );

  const messages = [
    {
      name: 'Maria Santos',
      time: '2m',
      message: 'Hey! Are you going to Barrio Fiesta?',
      route: '/message?name=Maria%20Santos',
    },
    {
      name: 'Daniel Cruz',
      time: '1h',
      message: 'Yeah that sounds good!',
    },
    {
      name: 'Ana Reyes',
      time: '3h',
      message: 'See you this weekend 😊',
    },
  ];

  const groups = [
    {
      name: 'Filipino Students',
      members: '24 members',
    },
    {
      name: 'London Filipino Community',
      members: '156 members',
    },
  ];

  const data = activeTab === 'messages' ? messages : groups;

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>

        <View style={styles.titleRow}>
          <Text style={styles.title}>Chat</Text>

          <Pressable style={styles.plusButton}>
            <Ionicons name="add" size={28} color="#292929" />
          </Pressable>
        </View>

        <View style={styles.tabs}>
          {(['messages', 'groups'] as const).map((tab) => (
            <Pressable
              key={tab}
              style={styles.tab}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab === 'messages' ? 'Messages' : 'Groups'}
              </Text>

              {activeTab === tab && <View style={styles.underline} />}
            </Pressable>
          ))}
        </View>

        <View style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#777777"
          />

          <TextInput
            style={styles.searchInput}
            placeholder={
              activeTab === 'messages'
                ? 'Search messages'
                : 'Search groups'
            }
            placeholderTextColor="#777777"
          />
        </View>

        <View style={styles.list}>
          {data.map((item) => {
            const isGroup = activeTab === 'groups';

            return (
              <Pressable
                key={item.name}
                style={styles.chatCard}
                onPress={() =>
                  'route' in item && item.route
                    ? router.push(item.route as any)
                    : undefined
                }
              >
                <View
                  style={[
                    styles.avatar,
                    isGroup && styles.groupAvatar,
                  ]}
                >
                  <Ionicons
                    name={isGroup ? 'people' : 'person'}
                    size={isGroup ? 27 : 25}
                    color={isGroup ? '#D98A91' : '#6F91B5'}
                  />
                </View>

                <View style={styles.chatInfo}>
                  {!isGroup && 'time' in item ? (
                    <View style={styles.nameRow}>
                      <Text style={styles.chatName}>
                        {item.name}
                      </Text>

                      <Text style={styles.time}>
                        {item.time}
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.chatName}>
                      {item.name}
                    </Text>
                  )}

                  <Text style={styles.messagePreview} numberOfLines={1}>
                    {'message' in item ? item.message : item.members}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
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
          <Ionicons name="ticket" size={30} color="#292929" />
          <Text style={styles.navText}>Tickets</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Ionicons name="chatbubble" size={30} color="#D98A91" />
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
    backgroundColor: '#FFF8ED',
    paddingHorizontal: 20,
  },

  mainContent: {
    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 60,
    marginBottom: 25,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#292929',
  },

  plusButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F7EBD8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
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
    backgroundColor: '#D98A91',
    width: '100%',
    marginTop: 7,
  },

  searchBar: {
    height: 52,
    backgroundColor: '#F7EBD8',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    marginLeft: 10,
    color: '#292929',
  },

  list: {
    gap: 10,
  },

  chatCard: {
    width: '100%',
    minHeight: 78,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8DCCB',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#E4EDF4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  groupAvatar: {
    borderRadius: 16,
    backgroundColor: '#F7E1E3',
  },

  chatInfo: {
    flex: 1,
    marginLeft: 13,
  },

  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  chatName: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    color: '#292929',
  },

  time: {
    fontSize: 12,
    color: '#777777',
    marginLeft: 10,
  },

  messagePreview: {
    fontSize: 13,
    color: '#777777',
    marginTop: 5,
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