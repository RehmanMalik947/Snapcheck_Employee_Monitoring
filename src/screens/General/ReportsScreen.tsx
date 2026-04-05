import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  FileText, 
  Calendar, 
  Users, 
  Download, 
  Search,
  ChevronDown
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const ReportsScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [employeeSelection, setEmployeeSelection] = useState<'all' | 'single'>('all');
  const [dateFrom] = useState('2026-03-05');
  const [dateTo] = useState('2026-04-04');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Generate Report</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* Banner */}
        <View style={styles.banner}>
           <View style={styles.bannerIconBox}>
              <FileText size={24} color={colors.white} />
           </View>
           <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Performance Reports</Text>
              <Text style={styles.bannerSubtitle}>Customizable parameters for team audit</Text>
           </View>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
           {/* Section 1: Selection */}
           <View style={styles.section}>
              <View style={styles.sectionHeader}>
                 <Users size={18} color="#475569" />
                 <Text style={styles.sectionTitle}>Employee Selection</Text>
              </View>

              <View style={styles.radioGroup}>
                 <TouchableOpacity 
                   style={styles.radioOption}
                   onPress={() => setEmployeeSelection('all')}
                 >
                    <View style={[styles.radio, employeeSelection === 'all' && styles.radioActive]}>
                       {employeeSelection === 'all' && <View style={styles.radioInner} />}
                    </View>
                    <Text style={styles.radioLabel}>All Employees</Text>
                 </TouchableOpacity>

                 <TouchableOpacity 
                   style={styles.radioOption}
                   onPress={() => setEmployeeSelection('single')}
                 >
                    <View style={[styles.radio, employeeSelection === 'single' && styles.radioActive]}>
                       {employeeSelection === 'single' && <View style={styles.radioInner} />}
                    </View>
                    <Text style={styles.radioLabel}>Single Employee</Text>
                 </TouchableOpacity>
              </View>

              {employeeSelection === 'single' && (
                <TouchableOpacity style={styles.dropdown}>
                   <Search size={16} color="#94A3B8" />
                   <Text style={styles.dropdownPlaceholder}>Search and select employee...</Text>
                   <ChevronDown size={16} color="#94A3B8" />
                </TouchableOpacity>
              )}
           </View>

           {/* Section 2: Date Range */}
           <View style={styles.section}>
              <View style={styles.sectionHeader}>
                 <Calendar size={18} color="#475569" />
                 <Text style={styles.sectionTitle}>Date Range</Text>
              </View>

              <View style={styles.dateRow}>
                 <View style={styles.dateCol}>
                    <Text style={styles.inputLabel}>From Date</Text>
                    <TouchableOpacity style={styles.dateInput}>
                       <Text style={styles.dateText}>{dateFrom}</Text>
                    </TouchableOpacity>
                 </View>
                 <View style={styles.dateCol}>
                    <Text style={styles.inputLabel}>To Date</Text>
                    <TouchableOpacity style={styles.dateInput}>
                       <Text style={styles.dateText}>{dateTo}</Text>
                    </TouchableOpacity>
                 </View>
              </View>
           </View>

           {/* Preview Block */}
           <View style={styles.previewBlock}>
              <Text style={styles.previewTitle}>Report Preview</Text>
              <View style={styles.previewRow}>
                 <Text style={styles.previewLabel}>Scope:</Text>
                 <Text style={styles.previewValue}>{employeeSelection === 'all' ? 'All Members' : 'Not selected'}</Text>
              </View>
              <View style={styles.previewRow}>
                 <Text style={styles.previewLabel}>Period:</Text>
                 <Text style={styles.previewValue}>{dateFrom} to {dateTo}</Text>
              </View>
           </View>

           {/* Submit Button */}
           <TouchableOpacity 
             style={[styles.submitBtn, isGenerating && styles.btnDisabled]}
             onPress={handleGenerate}
             disabled={isGenerating}
           >
              <Download size={20} color={colors.white} />
              <Text style={styles.submitBtnText}>
                 {isGenerating ? 'GENERATING...' : 'GENERATE REPORT'}
              </Text>
           </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#253251',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  bannerIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    marginLeft: 12,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.white,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: '#CBD5E1',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginLeft: 8,
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioActive: {
    borderColor: '#4338CA',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4338CA',
  },
  radioLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    marginTop: 8,
  },
  dropdownPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: '#94A3B8',
    marginLeft: 8,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateCol: {
    flex: 1,
    marginRight: 10,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  dateInput: {
    height: 48,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  dateText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  previewBlock: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  previewLabel: {
    fontSize: 13,
    color: '#64748B',
  },
  previewValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  submitBtn: {
    height: 56,
    backgroundColor: '#4338CA',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4338CA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  btnDisabled: {
    opacity: 0.7,
  },
  submitBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 10,
  },
});

export default ReportsScreen;
