import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
  Switch
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Search,
  Globe,
  Settings,
  MoreVertical,
  Filter
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface AppReview {
  id: string;
  name: string;
  category: string;
  type: 'App' | 'URL';
  productivityScore: number;
  status: 'Reviewed' | 'Pending';
}

const ReviewAppScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [activeTab, setActiveTab] = useState<'All' | 'Pending'>('All');

  const apps: AppReview[] = [
    { id: '1', name: 'VS Code', category: 'Development', type: 'App', productivityScore: 90, status: 'Reviewed' },
    { id: '2', name: 'Slack', category: 'Communication', type: 'App', productivityScore: 60, status: 'Reviewed' },
    { id: '3', name: 'YouTube', category: 'Entertainment', type: 'App', productivityScore: 10, status: 'Pending' },
    { id: '4', name: 'github.com', category: 'Version Control', type: 'URL', productivityScore: 85, status: 'Reviewed' },
    { id: '5', name: 'facebook.com', category: 'Social Media', type: 'URL', productivityScore: 5, status: 'Pending' },
  ];

  const filteredApps = apps.filter(a => activeTab === 'All' || a.status === 'Pending');

  const renderAppItem = ({ item }: { item: AppReview }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.appIconBox}>
           {item.type === 'App' ? <Settings size={20} color="#4338CA" /> : <Globe size={20} color="#10B981" />}
        </View>
        <View style={styles.appInfo}>
           <Text style={styles.appName}>{item.name}</Text>
           <Text style={styles.appCategory}>{item.category} • {item.type}</Text>
        </View>
        <View style={styles.statusSection}>
           <View style={[styles.statusBadge, { backgroundColor: item.status === 'Reviewed' ? '#DCFCE7' : '#FEF3C7' }]}>
              <Text style={[styles.statusText, { color: item.status === 'Reviewed' ? '#166534' : '#92400E' }]}>{item.status}</Text>
           </View>
        </View>
      </View>

      <View style={styles.scoreRow}>
         <View style={styles.scoreBarContainer}>
            <View style={styles.scoreBarBg}>
               <View style={[styles.scoreBarFill, { width: `${item.productivityScore}%`, backgroundColor: item.productivityScore > 70 ? '#10B981' : item.productivityScore > 40 ? '#F59E0B' : '#EF4444' }]} />
            </View>
            <View style={styles.scoreLabelRow}>
               <Text style={styles.scoreLabel}>Productivity Score</Text>
               <Text style={styles.scoreVal}>{item.productivityScore}%</Text>
            </View>
         </View>
      </View>

      <View style={styles.actionRow}>
         <TouchableOpacity style={styles.actionBtn}>
            <ShieldCheck size={16} color="#4338CA" />
            <Text style={styles.actionBtnText}>Update Classification</Text>
         </TouchableOpacity>
         <TouchableOpacity>
            <MoreVertical size={20} color="#94A3B8" />
         </TouchableOpacity>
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
          <Text style={styles.headerTitle}>Review Apps</Text>
        </View>
        <TouchableOpacity style={styles.searchIconBtn}>
          <Search size={22} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
         {['All', 'Pending'].map((t: any) => (
           <TouchableOpacity 
             key={t}
             style={[styles.tab, activeTab === t && styles.activeTab]}
             onPress={() => setActiveTab(t)}
           >
              <Text style={[styles.tabText, activeTab === t && styles.activeTabText]}>{t}</Text>
           </TouchableOpacity>
         ))}
      </View>

      <FlatList
        data={filteredApps}
        renderItem={renderAppItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
  searchIconBtn: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: colors.white,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  activeTab: {
    backgroundColor: '#4338CA',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  activeTabText: {
    color: colors.white,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  appIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appInfo: {
    flex: 1,
    marginLeft: 12,
  },
  appName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  appCategory: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  statusSection: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  scoreRow: {
    marginBottom: 20,
  },
  scoreBarContainer: {
    flex: 1,
  },
  scoreBarBg: {
    height: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  scoreLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  scoreLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  scoreVal: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#4338CA',
  },
});

export default ReviewAppScreen;
