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
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Download, 
  ChevronDown, 
  ChevronUp, 
  Monitor,
  ExternalLink,
  Play,
  Clock,
  Layout
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface AppSession {
  title: string;
  url?: string;
  start: string;
  end: string;
  duration: string;
  hasVideo?: boolean;
}

interface AppUsage {
  id: string;
  appName: string;
  icon: string;
  totalDuration: string;
  sessions: AppSession[];
}

const AppHistoryScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);
  const [selectedMember] = useState('Rehman Ali');

  const appUsageData: AppUsage[] = [
    {
      id: '1',
      appName: 'VS Code',
      icon: 'https://cdn.iconscout.com/icon/free/png-256/free-visual-studio-code-1868946-1583101.png',
      totalDuration: '4h 25m 10s',
      sessions: [
        { title: 'ProjectWorkspace.tsx - Snapcheck', start: '09:00 AM', end: '11:15 AM', duration: '2h 15m', hasVideo: true },
        { title: 'AppNavigator.tsx - Snapcheck', start: '02:00 PM', end: '04:10 PM', duration: '2h 10m' },
      ]
    },
    {
      id: '2',
      appName: 'Google Chrome',
      icon: 'https://cdn.iconscout.com/icon/free/png-256/free-chrome-3521345-2944747.png',
      totalDuration: '1h 45m 30s',
      sessions: [
        { title: 'React Navigation Documentation', url: 'reactnavigation.org', start: '11:20 AM', end: '12:05 PM', duration: '45m' },
        { title: 'GitHub - snapcheck-fe', url: 'github.com', start: '04:15 PM', end: '05:15 PM', duration: '1h' },
      ]
    },
  ];

  const renderAppItem = ({ item }: { item: AppUsage }) => {
    const isExpanded = expandedAppId === item.id;
    return (
      <View style={styles.card}>
        <TouchableOpacity 
          style={styles.cardHeader}
          onPress={() => setExpandedAppId(isExpanded ? null : item.id)}
        >
          <View style={styles.appIconBox}>
             <Image source={{ uri: item.icon }} style={styles.appIcon} />
          </View>
          <View style={styles.appMeta}>
             <Text style={styles.appName}>{item.appName}</Text>
             <Text style={styles.sessionCount}>{item.sessions.length} Sessions</Text>
          </View>
          <View style={styles.durationBox}>
             <Text style={styles.totalDuration}>{item.totalDuration}</Text>
             {isExpanded ? (
               <ChevronUp size={16} color="#94A3B8" style={{ marginTop: 4 }} />
             ) : (
               <ChevronDown size={16} color="#94A3B8" style={{ marginTop: 4 }} />
             )}
          </View>
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.historyList}>
             {item.sessions.map((session, index) => (
               <View key={index} style={styles.sessionItem}>
                  <View style={styles.sessionHeader}>
                     <Layout size={14} color="#4338CA" />
                     <Text style={styles.sessionTitle} numberOfLines={1}>{session.title}</Text>
                     {session.hasVideo && <Play size={12} color="#10B981" fill="#10B981" />}
                  </View>
                  
                  {session.url && (
                    <View style={styles.urlRow}>
                       <ExternalLink size={12} color="#3B82F6" />
                       <Text style={styles.urlText} numberOfLines={1}>{session.url}</Text>
                    </View>
                  )}

                  <View style={styles.sessionFooter}>
                     <View style={styles.timeTag}>
                        <Clock size={12} color="#64748B" />
                        <Text style={styles.timeTagText}>{session.start} - {session.end}</Text>
                     </View>
                     <Text style={styles.sessionDurationText}>{session.duration}</Text>
                  </View>
               </View>
             ))}
          </View>
        )}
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
          <Text style={styles.headerTitle}>App History</Text>
        </View>
        <TouchableOpacity style={styles.exportBtn}>
           <Download size={20} color="#4338CA" />
        </TouchableOpacity>
      </View>

      <View style={styles.userBar}>
         <View style={styles.userAvatar}>
            <Text style={styles.userAvatarText}>{selectedMember[0]}</Text>
         </View>
         <View style={styles.userInfo}>
            <Text style={styles.userLabel}>HISTORY FOR</Text>
            <TouchableOpacity style={styles.userSelector}>
               <Text style={styles.userName}>{selectedMember}</Text>
               <ChevronDown size={16} color="#475569" />
            </TouchableOpacity>
         </View>
      </View>

      <FlatList
        data={appUsageData}
        renderItem={renderAppItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.usageBanner}>
             <View style={styles.bannerIcon}>
                <Monitor size={24} color={colors.white} />
             </View>
             <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>Usage Timeline</Text>
                <Text style={styles.bannerSubtitle}>Comprehensive log of digital activities</Text>
             </View>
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
  exportBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  userAvatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#4338CA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 2,
  },
  userSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  usageBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#253251',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  bannerIcon: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    marginLeft: 12,
  },
  bannerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.white,
  },
  bannerSubtitle: {
    fontSize: 11,
    color: '#CBD5E1',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  appIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  appMeta: {
    flex: 1,
    marginLeft: 12,
  },
  appName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  sessionCount: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  durationBox: {
    alignItems: 'flex-end',
  },
  totalDuration: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
  },
  historyList: {
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    padding: 12,
  },
  sessionItem: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sessionTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginHorizontal: 8,
  },
  urlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  urlText: {
    fontSize: 12,
    color: '#3B82F6',
    marginLeft: 6,
    fontWeight: '500',
  },
  sessionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  timeTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeTagText: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 4,
    fontWeight: '500',
  },
  sessionDurationText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#475569',
  },
});

export default AppHistoryScreen;
