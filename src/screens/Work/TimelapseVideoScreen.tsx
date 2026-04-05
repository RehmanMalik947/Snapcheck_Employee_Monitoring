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
  FastForward, 
  Download,
  Share2,
  Search,
  Clock,
  LayoutGrid
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');

interface Timelapse {
  id: string;
  user: string;
  originalDuration: string;
  timelapseDuration: string;
  date: string;
  thumbnail: string;
}

const TimelapseVideoScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedDate] = useState('2026-04-03');

  const timelapses: Timelapse[] = [
    { 
      id: '1', 
      user: 'Rehman Ali', 
      originalDuration: '8h 30m', 
      timelapseDuration: '2m 15s', 
      date: '2026-04-03',
      thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80'
    },
    { 
      id: '2', 
      user: 'Guest User', 
      originalDuration: '7h 15m', 
      timelapseDuration: '1m 45s', 
      date: '2026-04-03',
      thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80'
    },
  ];

  const renderTimelapseItem = ({ item }: { item: Timelapse }) => (
    <View style={styles.card}>
      <View style={styles.thumbnailContainer}>
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
        <View style={styles.speedBadge}>
          <FastForward size={14} color={colors.white} />
          <Text style={styles.speedText}>Timelapse</Text>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Play size={22} color={colors.white} fill={colors.white} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <View style={styles.row}>
          <View>
            <Text style={styles.userName}>{item.user}</Text>
            <Text style={styles.dateText}>{item.date}</Text>
          </View>
          <View style={styles.durationBox}>
             <Text style={styles.durationLabel}>CONVERSION</Text>
             <Text style={styles.durationValue}>{item.originalDuration} → {item.timelapseDuration}</Text>
          </View>
        </View>
        
        <View style={styles.actionRow}>
           <TouchableOpacity style={styles.secondaryBtn}>
              <Share2 size={18} color={colors.textSecondary} />
              <Text style={styles.secondaryBtnText}>Share</Text>
           </TouchableOpacity>
           <TouchableOpacity style={styles.primaryBtn}>
              <Download size={18} color={colors.white} />
              <Text style={styles.primaryBtnText}>Download</Text>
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
          <Text style={styles.headerTitle}>Timelapse Video</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <LayoutGrid size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.dateFilter}>
         <Calendar size={18} color="#64748B" />
         <Text style={styles.filterText}>Displaying for:</Text>
         <TouchableOpacity style={styles.dateBox}>
            <Text style={styles.dateLabel}>{selectedDate}</Text>
         </TouchableOpacity>
      </View>

      <FlatList
        data={timelapses}
        renderItem={renderTimelapseItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
             <FastForward size={48} color="#CBD5E1" />
             <Text style={styles.emptyText}>No timelapse videos available yet.</Text>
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
  iconBtn: {
    padding: 8,
  },
  dateFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  filterText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 8,
  },
  dateBox: {
    marginLeft: 8,
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  dateLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  thumbnailContainer: {
    height: 200,
    width: '100%',
    backgroundColor: '#E2E8F0',
  },
  thumbnail: {
    flex: 1,
    resizeMode: 'cover',
  },
  speedBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(67, 56, 202, 0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  speedText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -25,
    marginLeft: -25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  content: {
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  dateText: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  durationBox: {
    alignItems: 'flex-end',
  },
  durationLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  durationValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryBtn: {
    flex: 1,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textSecondary,
    marginLeft: 8,
  },
  primaryBtn: {
    flex: 2,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#253251',
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.white,
    marginLeft: 8,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 80,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default TimelapseVideoScreen;
