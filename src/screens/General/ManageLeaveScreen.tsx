import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
  Modal,
  TextInput
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ChevronRight,
  Filter,
  User,
  MoreVertical
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface LeaveRequest {
  id: string;
  user: string;
  type: string;
  from: string;
  to: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedOn: string;
}

const ManageLeaveScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [filter, setFilter] = useState<'pending' | 'others'>('pending');

  const requests: LeaveRequest[] = [
    { 
      id: '1', 
      user: 'Rehman Ali', 
      type: 'Annual', 
      from: '2026-04-10', 
      to: '2026-04-15', 
      reason: 'Family wedding abroad', 
      status: 'pending',
      appliedOn: '2026-04-03'
    },
    { 
      id: '2', 
      user: 'Guest User', 
      type: 'Sick', 
      from: '2026-04-04', 
      to: '2026-04-05', 
      reason: 'Sudden fever', 
      status: 'pending',
      appliedOn: '2026-04-04'
    },
    { 
      id: '3', 
      user: 'John Doe', 
      type: 'Casual', 
      from: '2026-03-25', 
      to: '2026-03-26', 
      reason: 'Personal work', 
      status: 'approved',
      appliedOn: '2026-03-20'
    },
  ];

  const filteredData = requests.filter(r => 
    filter === 'pending' ? r.status === 'pending' : r.status !== 'pending'
  );

  const renderRequestItem = ({ item }: { item: LeaveRequest }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.userInfo}>
           <View style={styles.avatar}>
              <User size={18} color="#4338CA" />
           </View>
           <View style={styles.nameSection}>
              <Text style={styles.userName}>{item.user}</Text>
              <Text style={styles.appliedDate}>Applied on {item.appliedOn}</Text>
           </View>
        </View>
        <TouchableOpacity>
           <MoreVertical size={18} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
         <View style={styles.infoRow}>
            <View style={styles.infoCol}>
               <Text style={styles.infoLabel}>TYPE</Text>
               <Text style={styles.infoVal}>{item.type} Leave</Text>
            </View>
            <View style={styles.infoCol}>
               <Text style={styles.infoLabel}>DURATION</Text>
               <Text style={styles.infoVal}>{item.from} — {item.to}</Text>
            </View>
         </View>

         <View style={styles.reasonSection}>
            <Text style={styles.infoLabel}>REASON</Text>
            <Text style={styles.reasonText}>{item.reason}</Text>
         </View>
      </View>

      {item.status === 'pending' ? (
        <View style={styles.actionRow}>
           <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]}>
              <XCircle size={18} color="#EF4444" />
              <Text style={styles.rejectBtnText}>Reject</Text>
           </TouchableOpacity>
           <TouchableOpacity style={[styles.actionBtn, styles.approveBtn]}>
              <CheckCircle2 size={18} color={colors.white} />
              <Text style={styles.approveBtnText}>Approve</Text>
           </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.statusRow}>
           <View style={[styles.statusBadge, item.status === 'approved' ? styles.approvedBadge : styles.rejectedBadge]}>
              <Text style={[styles.statusText, item.status === 'approved' ? styles.approvedText : styles.rejectedText]}>
                 {item.status.toUpperCase()}
              </Text>
           </View>
        </View>
      )}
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
          <Text style={styles.headerTitle}>Manage Leave</Text>
        </View>
        <TouchableOpacity style={styles.filterIconButton}>
          <Filter size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
         <TouchableOpacity 
           style={[styles.tab, filter === 'pending' && styles.activeTab]}
           onPress={() => setFilter('pending')}
         >
            <Text style={[styles.tabText, filter === 'pending' && styles.activeTabText]}>Pending Requests</Text>
         </TouchableOpacity>
         <TouchableOpacity 
           style={[styles.tab, filter === 'others' && styles.activeTab]}
           onPress={() => setFilter('others')}
         >
            <Text style={[styles.tabText, filter === 'others' && styles.activeTabText]}>Finalized</Text>
         </TouchableOpacity>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderRequestItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
             <Clock size={48} color="#CBD5E1" />
             <Text style={styles.emptyText}>No {filter} leave requests to show.</Text>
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
  filterIconButton: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: colors.white,
    gap: 12,
    paddingBottom: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#4338CA',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#94A3B8',
  },
  activeTabText: {
    color: '#4338CA',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameSection: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
  },
  appliedDate: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  content: {
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 6,
  },
  infoVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  reasonSection: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  reasonText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    gap: 8,
  },
  approveBtn: {
    backgroundColor: '#253251',
  },
  approveBtnText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  rejectBtn: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  rejectBtnText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '800',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  approvedBadge: {
    backgroundColor: '#DCFCE7',
  },
  rejectedBadge: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  approvedText: {
    color: '#166534',
  },
  rejectedText: {
    color: '#991B1B',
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

export default ManageLeaveScreen;
