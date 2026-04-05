import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
  Dimensions,
  FlatList
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  PieChart as PieIcon, 
  BarChart2, 
  ChevronDown, 
  Calendar,
  Activity,
  ArrowUpRight
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');

interface AppStat {
  name: string;
  duration: string;
  percentage: number;
  color: string;
}

const AppsSummaryScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedMember, setSelectedMember] = useState('Rehman Ali');
  const [selectedDate] = useState('2026-04-04');

  const stats: AppStat[] = [
    { name: 'VS Code', duration: '4h 32m', percentage: 65, color: '#4338CA' },
    { name: 'Google Chrome', duration: '1h 45m', percentage: 25, color: '#3B82F6' },
    { name: 'Slack', duration: '20m', percentage: 5, color: '#10B981' },
    { name: 'Other', duration: '12m', percentage: 5, color: '#94A3B8' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>App Analytics</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Member Selector Bar */}
        <View style={styles.selectorBar}>
           <View style={styles.selectorInfo}>
              <Text style={styles.selectorLabel}>ANALYTICS FOR</Text>
              <TouchableOpacity style={styles.memberBtn}>
                 <Text style={styles.memberName}>{selectedMember}</Text>
                 <ChevronDown size={14} color="#64748B" />
              </TouchableOpacity>
           </View>
           <View style={styles.dateInfo}>
              <Calendar size={14} color="#94A3B8" />
              <Text style={styles.dateText}>{selectedDate}</Text>
           </View>
        </View>

        {/* Productivity Score Card */}
        <View style={styles.scoreCard}>
           <View style={styles.scoreHeader}>
              <Activity size={20} color={colors.white} />
              <Text style={styles.scoreTitle}>Productivity Score</Text>
           </View>
           <View style={styles.scoreCircle}>
              <Text style={styles.scoreVal}>88%</Text>
              <Text style={styles.scoreLabel}>High Efficiency</Text>
           </View>
           <View style={styles.scoreFooter}>
              <ArrowUpRight size={14} color="#10B981" />
              <Text style={styles.scoreTrend}>12% increase from yesterday</Text>
           </View>
        </View>

        {/* Top Applications Section */}
        <View style={styles.section}>
           <View style={styles.sectionHeader}>
              <BarChart2 size={18} color={colors.text} />
              <Text style={styles.sectionTitle}>Top Applications</Text>
           </View>

           <View style={styles.appsCard}>
              {stats.map((stat, index) => (
                <View key={index} style={styles.statRow}>
                   <View style={styles.statMeta}>
                      <Text style={styles.statName}>{stat.name}</Text>
                      <Text style={styles.statDuration}>{stat.duration}</Text>
                   </View>
                   <View style={styles.progressContainer}>
                      <View style={[styles.progressBar, { width: `${stat.percentage}%`, backgroundColor: stat.color }]} />
                   </View>
                </View>
              ))}
           </View>
        </View>

        {/* Distribution Summary */}
        <View style={styles.section}>
           <View style={styles.sectionHeader}>
              <PieIcon size={18} color={colors.text} />
              <Text style={styles.sectionTitle}>Usage Distribution</Text>
           </View>
           <View style={styles.distributionCard}>
              <View style={styles.distGrid}>
                 {stats.map((stat, index) => (
                    <View key={index} style={styles.distItem}>
                       <View style={[styles.distDot, { backgroundColor: stat.color }]} />
                       <Text style={styles.distLabel}>{stat.name}</Text>
                       <Text style={styles.distVal}>{stat.percentage}%</Text>
                    </View>
                 ))}
              </View>
           </View>
        </View>
      </ScrollView>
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
  container: {
    padding: 16,
  },
  selectorBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  selectorInfo: {
    flex: 1,
  },
  selectorLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 4,
  },
  memberBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginRight: 6,
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 6,
  },
  scoreCard: {
    backgroundColor: '#253251',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreTitle: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: 'rgba(255,255,255,0.1)',
    borderTopColor: '#4338CA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreVal: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
  },
  scoreLabel: {
    fontSize: 10,
    color: '#CBD5E1',
    marginTop: 2,
  },
  scoreFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  scoreTrend: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '700',
    marginLeft: 6,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginLeft: 10,
  },
  appsCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statRow: {
    marginBottom: 20,
  },
  statMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  statDuration: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  distributionCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  distGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  distItem: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  distDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  distLabel: {
    flex: 1,
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  distVal: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.text,
  },
});

export default AppsSummaryScreen;
