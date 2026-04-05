import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  TextInput,
  ScrollView,
  FlatList,
  Modal
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Calendar, 
  Trash2, 
  ChevronDown, 
  Plus, 
  X,
  FileText,
  Clock,
  Briefcase
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const ApplyLeaveScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [leaveType, setLeaveType] = useState('Sick');
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('2026-04-05');
  const [endDate, setEndDate] = useState('2026-04-06');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const leaves = [
    { id: '1', name: 'Rehman Ali', type: 'Annual', from: '2026-04-10', to: '2026-04-12', status: 'approved', reason: 'Family vacation' },
    { id: '2', name: 'Guest User', type: 'Sick', from: '2026-04-01', to: '2026-04-02', status: 'pending', reason: 'Fever' },
  ];

  const handleMarkLeave = () => {
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'approved': return { bg: '#DCFCE7', text: '#166534' };
      case 'rejected': return { bg: '#FEE2E2', text: '#991B1B' };
      default: return { bg: '#FEF3C7', text: '#92400E' };
    }
  };

  const renderLeaveItem = ({ item }: { item: any }) => {
    const status = getStatusStyle(item.status);
    return (
      <View style={styles.leaveRow}>
        <View style={styles.leaveMain}>
          <Text style={styles.leaveName}>{item.name}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
             <Text style={[styles.statusText, { color: status.text }]}>{item.status}</Text>
          </View>
        </View>
        <View style={styles.leaveMeta}>
           <Text style={styles.leaveTypeText}>{item.type} Leave</Text>
           <Text style={styles.leaveDateText}>{item.from} — {item.to}</Text>
        </View>
        <TouchableOpacity style={styles.deleteBtn}>
           <Trash2 size={16} color="#EF4444" />
        </TouchableOpacity>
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
          <Text style={styles.headerTitle}>Apply Leave</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Banner */}
        <View style={styles.banner}>
           <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Record Employee Leave</Text>
              <Text style={styles.bannerSubtitle}>Manage absences and internal availability</Text>
           </View>
        </View>

        {/* Input Form */}
        <View style={styles.card}>
           <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>LEAVE TYPE</Text>
              <TouchableOpacity style={styles.picker}>
                 <Briefcase size={16} color="#64748B" />
                 <Text style={styles.pickerText}>{leaveType} Leave</Text>
                 <ChevronDown size={16} color="#64748B" />
              </TouchableOpacity>
           </View>

           <View style={styles.dateRow}>
              <View style={styles.dateCol}>
                 <Text style={styles.inputLabel}>START DATE</Text>
                 <TouchableOpacity style={styles.datePicker}>
                    <Calendar size={14} color="#64748B" />
                    <Text style={styles.dateText}>{startDate}</Text>
                 </TouchableOpacity>
              </View>
              <View style={styles.dateCol}>
                 <Text style={styles.inputLabel}>END DATE</Text>
                 <TouchableOpacity style={styles.datePicker}>
                    <Calendar size={14} color="#64748B" />
                    <Text style={styles.dateText}>{endDate}</Text>
                 </TouchableOpacity>
              </View>
           </View>

           <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>REASON</Text>
              <TextInput 
                style={styles.textArea}
                multiline
                placeholder="Briefly explain the reason..."
                placeholderTextColor="#94A3B8"
                value={reason}
                onChangeText={setReason}
              />
           </View>

           <TouchableOpacity 
             style={[styles.submitBtn, isSubmitting && styles.btnDisabled]}
             onPress={handleMarkLeave}
             disabled={isSubmitting}
           >
              <Text style={styles.submitBtnText}>
                 {isSubmitting ? 'RECORDING...' : 'MARK LEAVE'}
              </Text>
           </TouchableOpacity>
        </View>

        {/* History List */}
        <View style={styles.historySection}>
           <View style={styles.sectionHeader}>
              <Clock size={18} color={colors.text} />
              <Text style={styles.sectionTitle}>Recorded Leaves</Text>
           </View>

           <FlatList 
             data={leaves}
             renderItem={renderLeaveItem}
             keyExtractor={item => item.id}
             scrollEnabled={false}
             contentContainerStyle={styles.historyList}
           />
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
  banner: {
    backgroundColor: '#253251',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.white,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 4,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    marginBottom: 8,
    letterSpacing: 1,
  },
  picker: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
  },
  pickerText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 10,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dateCol: {
    flex: 1,
    marginRight: 8,
  },
  datePicker: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 8,
  },
  textArea: {
    height: 80,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    fontSize: 14,
    color: colors.text,
    textAlignVertical: 'top',
  },
  submitBtn: {
    height: 52,
    backgroundColor: '#253251',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  submitBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  historySection: {
    paddingHorizontal: 4,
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
  historyList: {
    paddingBottom: 20,
  },
  leaveRow: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  leaveMain: {
    flex: 1,
  },
  leaveName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  leaveMeta: {
    alignItems: 'flex-end',
    marginRight: 15,
  },
  leaveTypeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  leaveDateText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  deleteBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ApplyLeaveScreen;
