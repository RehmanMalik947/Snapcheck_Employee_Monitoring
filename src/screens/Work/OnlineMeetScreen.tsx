import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
  ScrollView
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Video, 
  Plus, 
  Calendar, 
  Clock, 
  Users, 
  ChevronRight,
  ExternalLink,
  MoreVertical
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface Meeting {
  id: string;
  title: string;
  host: string;
  startTime: string;
  endTime: string;
  date: string;
  participants: string[];
  platform: 'Google Meet' | 'Zoom' | 'Microsoft Teams';
  status: 'upcoming' | 'live' | 'ended';
}

const OnlineMeetScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedTab, setSelectedTab] = useState<'upcoming' | 'ended'>('upcoming');

  const meetings: Meeting[] = [
    { 
      id: '1', 
      title: 'Daily Standup - Sprint 4', 
      host: 'Rehman Ali', 
      startTime: '10:00 AM', 
      endTime: '10:30 AM', 
      date: '2026-04-05',
      participants: ['RA', 'GU', 'JD'],
      platform: 'Google Meet',
      status: 'upcoming'
    },
    { 
      id: '2', 
      title: 'UI/UX Review: Dashboard', 
      host: 'Guest User', 
      startTime: '02:00 PM', 
      endTime: '03:00 PM', 
      date: '2026-04-05',
      participants: ['GU', 'RA'],
      platform: 'Zoom',
      status: 'upcoming'
    },
    { 
      id: '3', 
      title: 'Project Kickoff: Snapcheck', 
      host: 'System Admin', 
      startTime: '09:00 AM', 
      endTime: '11:00 AM', 
      date: '2026-04-04',
      participants: ['RA', 'GU', 'SA', 'MK'],
      platform: 'Microsoft Teams',
      status: 'ended'
    },
  ];

  const filteredMeetings = meetings.filter(m => 
    selectedTab === 'upcoming' ? m.status !== 'ended' : m.status === 'ended'
  );

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Zoom': return '#2D8CFF';
      case 'Microsoft Teams': return '#4B53BC';
      default: return '#10B981'; // Google Meet
    }
  };

  const renderMeetingItem = ({ item }: { item: Meeting }) => {
    const isLive = item.status === 'live';
    const platformColor = getPlatformColor(item.platform);

    return (
      <View style={styles.meetingCard}>
        <View style={styles.cardHeader}>
          <View style={[styles.platformBadge, { backgroundColor: platformColor + '15' }]}>
             <Video size={14} color={platformColor} />
             <Text style={[styles.platformText, { color: platformColor }]}>{item.platform}</Text>
          </View>
          <TouchableOpacity>
             <MoreVertical size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.meetingTitle}>{item.title}</Text>

        <View style={styles.metaRow}>
           <View style={styles.metaItem}>
              <Clock size={14} color="#64748B" />
              <Text style={styles.metaText}>{item.startTime} - {item.endTime}</Text>
           </View>
           <View style={styles.metaItem}>
              <Calendar size={14} color="#64748B" />
              <Text style={styles.metaText}>{item.date}</Text>
           </View>
        </View>

        <View style={styles.footer}>
           <View style={styles.participantsList}>
              {item.participants.map((p, idx) => (
                <View key={idx} style={[styles.participantAvatar, { marginLeft: idx === 0 ? 0 : -10 }]}>
                   <Text style={styles.avatarInitial}>{p}</Text>
                </View>
              ))}
              <View style={[styles.participantAvatar, { marginLeft: -10, backgroundColor: '#F1F5F9' }]}>
                 <Text style={[styles.avatarInitial, { color: '#64748B' }]}>+2</Text>
              </View>
           </View>
           
           <TouchableOpacity style={[styles.joinBtn, { backgroundColor: isLive ? '#EF4444' : '#253251' }]}>
              <Text style={styles.joinBtnText}>{item.status === 'ended' ? 'View Details' : 'Join Now'}</Text>
              {item.status !== 'ended' && <ExternalLink size={14} color={colors.white} style={{ marginLeft: 6 }} />}
           </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Online Meetings</Text>
        </View>
        <TouchableOpacity style={styles.addBtn}>
          <Plus size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
         <TouchableOpacity 
           style={[styles.tab, selectedTab === 'upcoming' && styles.activeTab]}
           onPress={() => setSelectedTab('upcoming')}
         >
            <Text style={[styles.tabText, selectedTab === 'upcoming' && styles.activeTabText]}>Upcoming</Text>
         </TouchableOpacity>
         <TouchableOpacity 
           style={[styles.tab, selectedTab === 'ended' && styles.activeTab]}
           onPress={() => setSelectedTab('ended')}
         >
            <Text style={[styles.tabText, selectedTab === 'ended' && styles.activeTabText]}>History</Text>
         </TouchableOpacity>
      </View>

      <FlatList
        data={filteredMeetings}
        renderItem={renderMeetingItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
             <Video size={48} color="#CBD5E1" />
             <Text style={styles.emptyText}>No {selectedTab} meetings scheduled.</Text>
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
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4338CA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: colors.white,
    gap: 12,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  activeTab: {
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#4338CA',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  activeTabText: {
    color: '#4338CA',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  meetingCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  platformText: {
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
  },
  meetingTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 24,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 16,
  },
  participantsList: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#A8AFBD',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  avatarInitial: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  joinBtnText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  emptyBox: {
    padding: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    marginTop: 16,
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default OnlineMeetScreen;
