import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

export default function Favourites() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>

        <Pressable onPress={() => router.back()}>
          <Ionicons
            name="arrow-back"
            size={26}
            color="#5279A8"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Favourites
        </Text>

        <View style={styles.headerSpace} />

      </View>

      
      <View style={styles.emptyContainer}>

        <View style={styles.iconCircle}>
          <Ionicons
            name="heart-outline"
            size={42}
            color="#E45B68"
          />
        </View>

        <Text style={styles.emptyTitle}>
          No saved events
        </Text>

        <Text style={styles.emptyText}>
          Events you save will appear here.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF8ED',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 20,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#5279A8',
  },

  headerSpace: {
    width: 26,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingBottom: 100,
  },

  iconCircle: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#F9D9D7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#5279A8',
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
  },

});