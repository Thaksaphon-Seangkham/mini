import {  View,  Text, FlatList, TouchableOpacity, StyleSheet,} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function Home() {
  const [videos, setVideos] = useState<any[]>([]);
  const router = useRouter();

  // โหลดข้อมูลจาก AsyncStorage
  const loadData = async () => {
    const data = await AsyncStorage.getItem('youtube');
    if (data) {
      setVideos(JSON.parse(data));
    } else {
      setVideos([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // แสดงวิดีโอแต่ละรายการ
  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: '/detail',
          params: {
            id: item.id,
            title: item.title,
            url: item.url,
          },
        })
      }
    >
      {/* Thumbnail (Mock) */}
      <View style={styles.thumbnail} />

      {/* ข้อมูลวิดีโอ */}
      <View style={styles.infoRow}>
        <Ionicons name="person-circle" size={40} color="gray" />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.sub}>ช่องตัวอย่าง • 100K views</Text>
        </View>
        <Ionicons name="ellipsis-vertical" size={18} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* 🔴 Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="logo-youtube" size={26} color="red" />
          <Text style={styles.headerText}>YouTube</Text>
        </View>

        <View style={styles.headerRight}>
          <Ionicons name="tv-outline" size={22} />
          <Ionicons name="notifications-outline" size={22} />
          <Ionicons name="search-outline" size={22} />
        </View>
      </View>

      {/* 📺 Video Feed */}
      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 50,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 16,
  },
  thumbnail: {
    height: 200,
    backgroundColor: '#d9d9d9',
  },
  infoRow: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  sub: {
    fontSize: 12,
    color: 'gray',
    marginTop: 2,
  },
});