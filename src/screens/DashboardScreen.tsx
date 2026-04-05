import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  TextInput,
} from 'react-native';
import { colors } from '../theme/colors';
import { StatsCard } from '../components/StatsCard';
import { WorkloadChart } from '../components/WorkloadChart';
import { DashboardCard } from '../components/DashboardCard';
import {
  Plus,
  Calendar,
  Bell,
  ChevronDown,
  Search as SearchIcon,
  Monitor,
  LayoutGrid,
  Menu,
  Filter,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [searchQuery, setSearchQuery] = useState('');
  
  const stats = [
    { id: 1, label: 'Total Team Members', value: 1, color: colors.primary },
    { id: 2, label: 'Currently Working', value: 0, color: colors.secondary },
    { id: 3, label: 'Currently on Break', value: 0, color: colors.warning },
    { id: 4, label: 'Stopped Work', value: 0, color: colors.danger },
    { id: 5, label: 'App Not Installed', value: 1, color: colors.success },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      {/* 🚀 UPGRADED HEADER: More Organized & Intuitive */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity 
            style={styles.menuButton} 
            onPress={() => navigation.openDrawer()}
          >
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Overview</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.addButton}>
            <Plus size={16} color={colors.white} />
            <Text style={styles.addButtonText}>Add Users</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Bell size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        keyboardShouldPersistTaps="handled"
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 🚀 NEW: Search & Quick Filter Row */}
        <View style={styles.searchSection}>
            <View style={styles.searchBar}>
                <SearchIcon size={18} color={colors.textSecondary} />
                <TextInput 
                   style={styles.searchInput}
                   placeholder="Search members, activities..."
                   placeholderTextColor="#94A3B8"
                   value={searchQuery}
                   onChangeText={setSearchQuery}
                />
            </View>
            <TouchableOpacity style={styles.filterBtn}>
                <Filter size={18} color={colors.textSecondary} />
            </TouchableOpacity>
        </View>

        {/* Categories Chips */}
        <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.categoryRow}
            contentContainerStyle={styles.categoryContent}
        >
            {['All Status', 'Currently Working', 'On Break', 'Inactive'].map((cat, i) => (
                <TouchableOpacity 
                    key={cat} 
                    style={[styles.categoryChip, i === 0 && styles.categoryChipActive]}
                >
                    <Text style={[styles.categoryText, i === 0 && styles.categoryTextActive]}>{cat}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <StatsCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              color={stat.color}
            />
          ))}
        </View>

        {/* Workload Analysis */}
        <WorkloadChart />

        {/* Top Used Apps */}
        <DashboardCard title="Top Used Apps">
          <View style={styles.emptyContent}>
             <LayoutGrid size={48} color={colors.border} strokeWidth={1} />
             <Text style={styles.emptyText}>No usage data available</Text>
          </View>
        </DashboardCard>

        {/* Recently Active Apps */}
        <DashboardCard title="Currently Active Apps">
          <View style={styles.emptyContent}>
             <Monitor size={48} color={colors.border} strokeWidth={1} />
             <Text style={styles.emptyText}>No active apps detected</Text>
          </View>
        </DashboardCard>

        {/* Recent Screenshots Preview */}
        <DashboardCard 
          title="Recent Screenshots" 
          rightActionText="View All"
          onActionPress={() => navigation.navigate('Screenshot')}
        >
          <View style={styles.emptyContent}>
             <SearchIcon size={48} color={colors.border} strokeWidth={1} />
             <Text style={styles.emptyText}>No screenshots available</Text>
          </View>
        </DashboardCard>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 65,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    zIndex: 10,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#4338CA',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#4338CA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  menuButton: {
    padding: 8,
    marginRight: 4,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // 🚀 NEW SEARCH STYLES
  searchSection: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },
  filterBtn: {
    width: 46,
    height: 46,
    backgroundColor: colors.white,
    borderRadius: 12,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  
  // 🚀 CATEGORY CHIPS
  categoryRow: {
    marginBottom: 16,
    marginHorizontal: -16,
  },
  categoryContent: {
      paddingHorizontal: 16,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categoryChipActive: {
    backgroundColor: '#4338CA',
    borderColor: '#4338CA',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  categoryTextActive: {
    color: colors.white,
  },

  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  emptyContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    marginTop: 12,
    color: colors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  }
});

export default DashboardScreen;
