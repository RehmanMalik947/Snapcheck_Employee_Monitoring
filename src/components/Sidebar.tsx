import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { colors } from '../theme/colors';
import { 
  LayoutDashboard, 
  Users, 
  Monitor, 
  Video, 
  Keyboard, 
  PlayCircle, 
  ClipboardList, 
  History, 
  FilePieChart, 
  FileText,
  ListTodo,
  Grid,
  List,
  VideoIcon,
  FileCheck,
  Settings,
  CreditCard,
  PlusCircle,
  Briefcase
} from 'lucide-react-native';

const SidebarItem = ({ label, icon: Icon, active, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.sidebarItem, active && styles.sidebarItemActive]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.iconContainer}>
       <Icon size={20} color={active ? colors.white : colors.textSecondary} />
    </View>
    <Text style={[styles.sidebarLabel, active && styles.sidebarLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

const SidebarSectionTitle = ({ title }: { title: string }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

export const Sidebar = (props: any) => {
  // Safe way to get current route name from drawer state
  const currentRoute = props.state 
    ? props.state.routes[props.state.index].name 
    : 'Dashboard';

  return (
    <View style={styles.container}>
      {/* Logo Section */}
      <View style={styles.logoContainer}>
         <Image 
            source={require('../assets/images/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
         />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* GENERAL SECTION */}
          <SidebarSectionTitle title="GENERAL" />
          <SidebarItem 
            label="Dashboard" 
            icon={LayoutDashboard} 
            active={currentRoute === 'Dashboard'} 
            onPress={() => props.navigation.navigate('Dashboard')}
          />
          <SidebarItem 
            label="My Team" 
            icon={Users} 
            active={currentRoute === 'MyTeam'} 
            onPress={() => props.navigation.navigate('MyTeam')}
          />

          <View style={styles.divider} />
          
          {/* PROOF OF WORK SECTION */}
          <SidebarSectionTitle title="PROOF OF WORK" />
          <SidebarItem 
            label="Screenshot" 
            icon={Monitor} 
            active={currentRoute === 'Screenshot'} 
            onPress={() => props.navigation.navigate('Screenshot')} 
          />
          <SidebarItem 
            label="Video Recordings" 
            icon={Video} 
            active={currentRoute === 'VideoRecordings'} 
            onPress={() => props.navigation.navigate('VideoRecordings')} 
          />
          <SidebarItem 
            label="Keystrokes" 
            icon={Keyboard} 
            active={currentRoute === 'Keystrokes'} 
            onPress={() => props.navigation.navigate('Keystrokes')} 
          />
          <SidebarItem 
            label="Timelapse Video" 
            icon={PlayCircle} 
            active={currentRoute === 'TimelapseVideo'} 
            onPress={() => props.navigation.navigate('TimelapseVideo')} 
          />
          <SidebarItem 
            label="Timesheet" 
            icon={ClipboardList} 
            active={currentRoute === 'Timesheet'} 
            onPress={() => props.navigation.navigate('Timesheet')} 
          />
          <SidebarItem 
            label="Apps History" 
            icon={History} 
            active={currentRoute === 'AppsHistory'} 
            onPress={() => props.navigation.navigate('AppsHistory')} 
          />
          <SidebarItem 
            label="Apps Summary" 
            icon={FilePieChart} 
            active={currentRoute === 'AppsSummary'} 
            onPress={() => props.navigation.navigate('AppsSummary')} 
          />
          <SidebarItem 
            label="Reports" 
            icon={FileText} 
            active={currentRoute === 'Reports'} 
            onPress={() => props.navigation.navigate('Reports')} 
          />

          <View style={styles.divider} />

          {/* PROJECT MANAGEMENT SECTION */}
          <SidebarSectionTitle title="PROJECT MANAGEMENT" />
          <SidebarItem 
            label="Projects" 
            icon={Briefcase} 
            active={currentRoute === 'Projects'} 
            onPress={() => props.navigation.navigate('Projects')} 
          />
          <SidebarItem 
            label="Backlog" 
            icon={ListTodo} 
            active={currentRoute === 'Backlog'} 
            onPress={() => props.navigation.navigate('Backlog')} 
          />
          <SidebarItem 
            label="Board" 
            icon={Grid} 
            active={currentRoute === 'Board'} 
            onPress={() => props.navigation.navigate('Board')} 
          />
          <SidebarItem 
            label="List" 
            icon={List} 
            active={currentRoute === 'List'} 
            onPress={() => props.navigation.navigate('List')} 
          />
          
          <View style={styles.divider} />

          {/* MEETINGS SECTION */}
          <SidebarSectionTitle title="MEETINGS" />
          <SidebarItem 
            label="Online Meet" 
            icon={VideoIcon} 
            active={currentRoute === 'OnlineMeet'} 
            onPress={() => props.navigation.navigate('OnlineMeet')} 
          />

          <View style={styles.divider} />

          {/* LEAVE MANAGEMENT SECTION */}
          <SidebarSectionTitle title="LEAVE MANAGEMENT" />
          <SidebarItem 
            label="Manage Leave" 
            icon={FileCheck} 
            active={currentRoute === 'ManageLeave'} 
            onPress={() => props.navigation.navigate('ManageLeave')} 
          />
          <SidebarItem 
            label="Apply Leave" 
            icon={PlusCircle} 
            active={currentRoute === 'ApplyLeave'} 
            onPress={() => props.navigation.navigate('ApplyLeave')} 
          />

          <View style={styles.divider} />


          {/* CONFIGURATION SECTION */}
          <SidebarSectionTitle title="CONFIGURATION" />
          <SidebarItem 
            label="Settings" 
            icon={Settings} 
            active={currentRoute === 'Settings'} 
            onPress={() => props.navigation.navigate('Settings')} 
          />
          <SidebarItem 
            label="Billing" 
            icon={CreditCard} 
            active={currentRoute === 'Billing'} 
            onPress={() => props.navigation.navigate('Billing')} 
          />
          
          <View style={styles.spacer} /> 
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  logoContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  logo: {
    width: 150,
    height: 60,
  },
  content: {
    padding: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 14,
    paddingLeft: 12,
    textTransform: 'uppercase',
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  sidebarItemActive: {
    backgroundColor: '#818CF8', 
  },
  iconContainer: {
    width: 24,
    alignItems: 'center',
  },
  sidebarLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginLeft: 12,
  },
  sidebarLabelActive: {
    color: colors.white,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
    marginHorizontal: 10,
  },
  spacer: {
    height: 40,
  }
});
