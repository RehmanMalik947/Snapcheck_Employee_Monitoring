import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Search, 
  Users, 
  Activity, 
  Coffee, 
  Clock, 
  Download,
  AlertCircle
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface Employee {
  id: number;
  name: string;
  department: string;
  status: 'Working' | 'On Break' | 'Clocked Out' | 'App Not Installed';
  progress: number;
  checkedIn: string;
  hoursWorked: string;
}

const MyTeamScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [activeTab, setActiveTab] = useState('All');

  const stats = [
    { id: 1, label: 'Total', value: 12, icon: Users, color: '#4338CA' },
    { id: 2, label: 'Working', value: 8, icon: Activity, color: '#10B981' },
    { id: 3, label: 'Break', value: 2, icon: Coffee, color: '#F59E0B' },
  ];

  const employees: Employee[] = [
    { id: 1, name: 'Rehman Ali', department: 'React Native Team', status: 'Working', progress: 85, checkedIn: '09:00 AM', hoursWorked: '6.5h' },
    { id: 2, name: 'Guest User', department: 'QA Team', status: 'On Break', progress: 45, checkedIn: '10:30 AM', hoursWorked: '4.2h' },
    { id: 3, name: 'Admin Team', department: 'Management', status: 'Clocked Out', progress: 0, checkedIn: '08:45 AM', hoursWorked: '8.0h' },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Working': return { bg: '#DCFCE7', text: '#166534', border: '#BBF7D0' };
      case 'On Break': return { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' };
      case 'Clocked Out': return { bg: '#FEE2E2', text: '#991B1B', border: '#FECACA' };
      default: return { bg: '#F1F5F9', text: '#475569', border: '#E2E8F0' };
    }
  };

  const renderEmployeeCard = ({ item }: { item: Employee }) => {
    const status = getStatusStyle(item.status);
    return (
      <TouchableOpacity 
        style={styles.card}
        onPress={() => {}}
      >
        <View style={styles.cardHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.name[0]}</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.dept}>{item.department}</Text>
          </View>
          <View style={styles.progressContainer}>
             <Text style={styles.progressValue}>{item.progress}%</Text>
             <Text style={styles.progressLabel}>Active</Text>
          </View>
        </View>

        <View style={styles.statusRow}>
           <View style={[styles.statusBadge, { backgroundColor: status.bg, borderColor: status.border }]}>
             <Text style={[styles.statusText, { color: status.text }]}>{item.status}</Text>
           </View>
        </View>

        <View style={styles.detailsRow}>
           <View style={styles.detailItem}>
              <Text style={styles.detailValue}>{item.checkedIn}</Text>
              <Text style={styles.detailLabel}>Checked In</Text>
           </View>
           
           <View style={styles.progressWrapper}>
              <View style={styles.progressBarBg}>
                 <View style={[styles.progressBarFill, { width: `${item.progress}%`, backgroundColor: item.progress > 70 ? '#10B981' : item.progress > 40 ? '#F59E0B' : '#EF4444' }]} />
              </View>
           </View>

           <View style={styles.detailItem}>
              <Text style={styles.detailValue}>{item.hoursWorked}</Text>
              <Text style={styles.detailLabel}>Worked</Text>
           </View>
        </View>
      </TouchableOpacity>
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
          <Text style={styles.headerTitle}>My Team</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Section */}
        <View style={styles.statsContainer}>
          {stats.map(stat => (
            <View key={stat.id} style={styles.statBox}>
              <stat.icon size={20} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* List Section */}
        <View style={styles.listHeader}>
           <Text style={styles.listTitle}>All Employees</Text>
           <TouchableOpacity style={styles.searchBtn}>
              <Search size={18} color="#64748B" />
           </TouchableOpacity>
        </View>

        <FlatList
          data={employees}
          renderItem={renderEmployeeCard}
          keyExtractor={item => item.id.toString()}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
        />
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
    borderBottomColor: '#E2E8F0',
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
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  searchBtn: {
    padding: 8,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#EBF4FF', // Light blue background like web
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#A8AFBD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },
  dept: {
    fontSize: 12,
    color: '#475569',
  },
  progressContainer: {
    alignItems: 'flex-end',
  },
  progressValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#64748B',
  },
  progressLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
  statusRow: {
    alignItems: 'center',
    marginBottom: 16,
  },
  statusBadge: {
    paddingHorizontal: 30,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  detailItem: {
    alignItems: 'center',
    width: 80,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  detailLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  progressWrapper: {
    flex: 1,
    paddingHorizontal: 12,
  },
  progressBarBg: {
    height: 14,
    backgroundColor: '#CBD5E1',
    borderRadius: 7,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 7,
  },
});

export default MyTeamScreen;
