import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Calendar, 
  FileText, 
  ChevronRight, 
  Download,
  Activity
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface EmployeeLog {
  time: string;
  description: string;
}

interface Employee {
  id: string;
  name: string;
  date: string;
  clockIn: string;
  clockOut: string;
  logs: EmployeeLog[];
}

const TimeSheetScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedDate] = useState('2026-04-04');
  const [expandedEmployee, setExpandedEmployee] = useState<string | null>(null);

  const data: Employee[] = [
    { 
      id: '1', 
      name: 'Rehman Ali', 
      date: '2026-04-04', 
      clockIn: '09:00 AM', 
      clockOut: '06:00 PM', 
      logs: [
        { time: '09:15 AM', description: 'Started working on Dashboard UI' },
        { time: '11:30 AM', description: 'Completed Navigation fix' },
        { time: '02:45 PM', description: 'Integrated Project module' },
      ]
    },
    { 
      id: '2', 
      name: 'Guest User', 
      date: '2026-04-04', 
      clockIn: '10:30 AM', 
      clockOut: '07:30 PM', 
      logs: [
        { time: '10:45 AM', description: 'Code review for Auth flow' },
        { time: '01:20 PM', description: 'Testing Mobile responsiveness' },
      ]
    },
  ];

  const renderEmployeeItem = ({ item }: { item: Employee }) => {
    const isExpanded = expandedEmployee === item.id;
    return (
      <View style={styles.card}>
        <TouchableOpacity 
          style={styles.cardHeader}
          onPress={() => setExpandedEmployee(isExpanded ? null : item.id)}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.name[0]}</Text>
          </View>
          <View style={styles.headerInfo}>
             <Text style={styles.name}>{item.name}</Text>
             <View style={styles.timeRow}>
                <View style={styles.timeItem}>
                   <View style={[styles.dot, { backgroundColor: '#10B981' }]} />
                   <Text style={styles.timeText}>{item.clockIn}</Text>
                </View>
                <View style={[styles.timeItem, { marginLeft: 12 }]}>
                   <View style={[styles.dot, { backgroundColor: '#EF4444' }]} />
                   <Text style={styles.timeText}>{item.clockOut}</Text>
                </View>
             </View>
          </View>
          <ChevronRight size={20} color="#94A3B8" style={{ transform: [{ rotate: isExpanded ? '90deg' : '0deg' }] }} />
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.logsContainer}>
             <View style={styles.logsHeader}>
                <Activity size={14} color="#4338CA" />
                <Text style={styles.logsHeaderText}>ACTIVITY LOGS</Text>
             </View>
             {item.logs.map((log, index) => (
               <View key={index} style={styles.logItem}>
                  <Text style={styles.logTime}>{log.time}</Text>
                  <Text style={styles.logDesc}>{log.description}</Text>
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
          <Text style={styles.headerTitle}>Timesheet</Text>
        </View>
        <TouchableOpacity style={styles.exportBtn}>
           <Download size={18} color="#4338CA" />
        </TouchableOpacity>
      </View>

      <View style={styles.dateSelector}>
         <View style={styles.dateInfo}>
            <Calendar size={18} color="#64748B" />
            <Text style={styles.dateLabel}>Selected Date:</Text>
            <TouchableOpacity style={styles.dateValBox}>
               <Text style={styles.dateValText}>{selectedDate}</Text>
            </TouchableOpacity>
         </View>
         <Text style={styles.loggedCount}>{data.length} Logged</Text>
      </View>

      <FlatList
        data={data}
        renderItem={renderEmployeeItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
             <FileText size={48} color="#CBD5E1" />
             <Text style={styles.emptyText}>No timesheet data for this date.</Text>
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
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  dateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 8,
  },
  dateValBox: {
    marginLeft: 8,
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  dateValText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  loggedCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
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
    marginLeft: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  logsContainer: {
    backgroundColor: '#F8FAFC',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    padding: 16,
  },
  logsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logsHeaderText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4338CA',
    marginLeft: 8,
    letterSpacing: 1,
  },
  logItem: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderLeftWidth: 2,
    borderLeftColor: '#E2E8F0',
    paddingLeft: 12,
    marginBottom: 4,
  },
  logTime: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    width: 70,
  },
  logDesc: {
    flex: 1,
    fontSize: 13,
    color: '#475569',
  },
  emptyBox: {
    padding: 60,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 16,
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default TimeSheetScreen;
