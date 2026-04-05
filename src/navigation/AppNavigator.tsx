import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { Sidebar } from '../components/Sidebar';
import { PlaceholderScreen } from '../components/PlaceholderScreen';

// Core Screens
import DashboardScreen from '../screens/DashboardScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';

// PM Screens
import BacklogScreen from '../screens/PM/BacklogScreen';
import BoardScreen from '../screens/PM/BoardScreen';
import ListScreen from '../screens/PM/ListScreen';

// General Screens
import MyTeamScreen from '../screens/General/MyTeamScreen';
import ReportsScreen from '../screens/General/ReportsScreen';
import ApplyLeaveScreen from '../screens/General/ApplyLeaveScreen';
import ManageLeaveScreen from '../screens/General/ManageLeaveScreen';
import ReviewAppScreen from '../screens/General/ReviewAppScreen';
import SettingsScreen from '../screens/General/SettingsScreen';
import BillingScreen from '../screens/General/BillingScreen';

// Work Screens
import ScreenshotScreen from '../screens/Work/ScreenshotScreen';
import TimeSheetScreen from '../screens/Work/TimeSheetScreen';
import AppHistoryScreen from '../screens/Work/AppHistoryScreen';
import AppsSummaryScreen from '../screens/Work/AppsSummaryScreen';
import VideoRecordingsScreen from '../screens/Work/VideoRecordingsScreen';
import KeystrokesScreen from '../screens/Work/KeystrokesScreen';
import TimelapseVideoScreen from '../screens/Work/TimelapseVideoScreen';
import OnlineMeetScreen from '../screens/Work/OnlineMeetScreen';

// Icons
import { 
  LayoutDashboard, 
  Users, 
  Monitor, 
  FileText,
  MoreHorizontal
} from 'lucide-react-native';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- THEME & STYLES ---
const tabBarStyle = {
  height: 65,
  paddingBottom: 10,
  paddingTop: 10,
  backgroundColor: colors.white,
  borderTopWidth: 1,
  borderTopColor: '#F1F5F9',
};

const tabBarLabelStyle = {
  fontSize: 11,
  fontWeight: '600',
};

// --- COMPONENTS ---
const DashboardIcon = ({ color, size }: { color: string, size: number }) => <LayoutDashboard size={size} color={color} />;
const TeamIcon = ({ color, size }: { color: string, size: number }) => <Users size={size} color={color} />;
const MonitorIcon = ({ color, size }: { color: string, size: number }) => <Monitor size={size} color={color} />;
const ReportsIcon = ({ color, size }: { color: string, size: number }) => <FileText size={size} color={color} />;
const MoreIcon = ({ color, size }: { color: string, size: number }) => <MoreHorizontal size={size} color={color} />;

const SidebarPlaceholder = () => <PlaceholderScreen name="Sidebar" />;

// --- BOTTOM TABS ---
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4338CA',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: tabBarStyle as any,
        tabBarLabelStyle: tabBarLabelStyle as any,
      }}
    >
      <Tab.Screen 
        name="DashboardTab" 
        component={DashboardScreen} 
        options={{
          tabBarLabel: 'Overview',
          tabBarIcon: DashboardIcon,
        }}
      />
      <Tab.Screen 
        name="MyTeamTab" 
        component={MyTeamScreen} 
        options={{
          tabBarLabel: 'My Team',
          tabBarIcon: TeamIcon,
        }}
      />
      <Tab.Screen 
        name="ScreenshotTab" 
        component={ScreenshotScreen} 
        options={{
          tabBarLabel: 'Captured',
          tabBarIcon: MonitorIcon,
        }}
      />
      <Tab.Screen 
        name="ReportsTab" 
        component={ReportsScreen} 
        options={{
          tabBarLabel: 'Reports',
          tabBarIcon: ReportsIcon,
        }}
      />
      <Tab.Screen 
        name="More" 
        component={SidebarPlaceholder} 
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            (navigation as any).getParent()?.openDrawer();
          },
        })}
        options={{
          tabBarLabel: 'More',
          tabBarIcon: MoreIcon,
        }}
      />
    </Tab.Navigator>
  );
};


const SidebarComponent = (props: any) => <Sidebar {...props} />;

import ProjectsListScreen from '../screens/PM/ProjectsListScreen';

// --- MAIN DRAWER ---
const MainDrawer = () => {
  return (
    <Drawer.Navigator
      drawerContent={SidebarComponent}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 280,
          backgroundColor: colors.white,
        },
      }}
    >
      <Drawer.Screen name="MainTabs" component={MainTabs} />
      
      {/* Monitoring Modules */}
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="Screenshot" component={ScreenshotScreen} />
      <Drawer.Screen name="VideoRecordings" component={VideoRecordingsScreen} />
      <Drawer.Screen name="Keystrokes" component={KeystrokesScreen} />
      <Drawer.Screen name="TimelapseVideo" component={TimelapseVideoScreen} />
      <Drawer.Screen name="OnlineMeet" component={OnlineMeetScreen} />
      
      {/* Productivity Modules */}
      <Drawer.Screen name="Timesheet" component={TimeSheetScreen} />
      <Drawer.Screen name="AppsHistory" component={AppHistoryScreen} />
      <Drawer.Screen name="AppsSummary" component={AppsSummaryScreen} />
      <Drawer.Screen name="Reports" component={ReportsScreen} />
      
      {/* Project Management */}
      <Drawer.Screen name="Projects" component={ProjectsListScreen} />
      <Drawer.Screen name="Backlog" component={BacklogScreen} />
      <Drawer.Screen name="Board" component={BoardScreen} />
      <Drawer.Screen name="List" component={ListScreen} />

      
      {/* General & HR */}
      <Drawer.Screen name="MyTeam" component={MyTeamScreen} />
      <Drawer.Screen name="ApplyLeave" component={ApplyLeaveScreen} />
      <Drawer.Screen name="ManageLeave" component={ManageLeaveScreen} />
      <Drawer.Screen name="ReviewApp" component={ReviewAppScreen} />
      
      {/* Account */}

      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name="Billing" component={BillingScreen} />
    </Drawer.Navigator>
  );
};

import TaskDetailScreen from '../screens/PM/TaskDetailScreen';
import CreateProjectScreen from '../screens/PM/CreateProjectScreen';

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
        initialRouteName="Login"
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Main" component={MainDrawer} />
        <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
        <Stack.Screen name="CreateProject" component={CreateProjectScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};


