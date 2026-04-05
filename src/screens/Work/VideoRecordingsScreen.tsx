import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
  Image,
  Dimensions
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Play, 
  Calendar, 
  Clock, 
  Download,
  Video,
  ChevronRight,
  Search
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');

interface Recording {
  id: string;
  user: string;
  duration: string;
  startTime: string;
  endTime: string;
  date: string;
  thumbnail: string;
}

const VideoRecordingsScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedDate] = useState('2026-04-04');

  const recordings: Recording[] = [
    { 
      id: '1', 
      user: 'Rehman Ali', 
      duration: '45m 12s', 
      startTime: '09:15 AM', 
      endTime: '10:00 AM', 
      date: '2026-04-04',
      thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80'
    },
    { 
      id: '2', 
      user: 'Guest User', 
      duration: '1h 05m', 
      startTime: '11:00 AM', 
      endTime: '12:05 PM', 
      date: '2026-04-04',
      thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80'
    },
    { 
      id: '3', 
      user: 'Rehman Ali', 
      duration: '32m 45s', 
      startTime: '02:30 PM', 
      endTime: '03:02 PM', 
      date: '2026-04-04',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80'
    },
  ];

  const renderRecordingItem = ({ item }: { item: Recording }) => (
    <View style={styles.card}>
      <View style={styles.thumbnailContainer}>
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{item.duration}</Text>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Play size={20} color={colors.white} fill={colors.white} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.infoContainer}>
        <View style={styles.userInfo}>
           <Text style={styles.userName}>{item.user}</Text>
           <Text style={styles.dateText}>{item.date}</Text>
        </View>
        
        <View style={styles.timeRow}>
           <View style={styles.timeItem}>
              <Clock size={14} color="#64748B" />
              <Text style={styles.timeText}>{item.startTime} - {item.endTime}</Text>
           </View>
           <TouchableOpacity style={styles.downloadBtn}>
              <Download size={16} color="#4338CA" />
           </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Video Recordings</Text>
        </View>
        <TouchableOpacity style={styles.searchBtn}>
          <Search size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterBar}>
         <View style={styles.dateSelector}>
            <Calendar size={16} color="#475569" />
            <Text style={styles.dateLabel}>{selectedDate}</Text>
         </View>
         <Text style={styles.countText}>{recordings.length} Sessions</Text>
      </View>

      <FlatList
        data={recordings}
        renderItem={renderRecordingItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
             <Video size={48} color="#CBD5E1" />
             <Text style={styles.emptyText}>No recordings found for this date.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    height: 60,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginLeft: 12,
  },
  searchBtn: {
    padding: 8,
  },
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  dateLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginLeft: 8,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  thumbnailContainer: {
    height: 180,
    width: '100%',
    backgroundColor: '#E2E8F0',
  },
  thumbnail: {
    flex: 1,
    resizeMode: 'cover',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  durationText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -25,
    marginLeft: -25,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  infoContainer: {
    padding: 16,
  },
  userInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  dateText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
    fontWeight: '500',
  },
  downloadBtn: {
    padding: 8,
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default VideoRecordingsScreen;
