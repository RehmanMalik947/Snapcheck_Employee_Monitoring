import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
  Switch,
  Image
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  User, 
  Bell, 
  Shield, 
  Smartphone, 
  Globe, 
  LogOut,
  ChevronRight,
  Camera,
  Moon
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const SettingItem = ({ icon: Icon, title, value, type = 'chevron', onPress }: any) => (
  <TouchableOpacity 
    style={styles.settingItem} 
    onPress={onPress}
    disabled={type === 'switch'}
  >
    <View style={styles.settingItemLeft}>
      <View style={styles.iconBox}>
         <Icon size={18} color="#4338CA" />
      </View>
      <Text style={styles.settingTitle}>{title}</Text>
    </View>
    <View style={styles.settingItemRight}>
      {type === 'switch' ? (
        <Switch 
          value={value} 
          onValueChange={onPress}
          trackColor={{ false: '#CBD5E1', true: '#4338CA' }}
          thumbColor={colors.white}
        />
      ) : (
        <ChevronRight size={20} color="#94A3B8" />
      )}
    </View>
  </TouchableOpacity>
);

const SettingsScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometrics, setBiometrics] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
           <View style={styles.avatarContainer}>
              <Image 
                source={{ uri: 'https://ui-avatars.com/api/?name=Rehman+Ali&background=4338CA&color=fff&size=128' }} 
                style={styles.avatar} 
              />
              <TouchableOpacity style={styles.cameraBtn}>
                 <Camera size={14} color={colors.white} />
              </TouchableOpacity>
           </View>
           <Text style={styles.profileName}>Rehman Ali</Text>
           <Text style={styles.profileRole}>Product Manager • Admin</Text>
           <TouchableOpacity style={styles.editProfileBtn}>
              <Text style={styles.editProfileBtnText}>Edit Profile</Text>
           </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Account & Security</Text>
           <View style={styles.card}>
              <SettingItem icon={User} title="Personal Information" />
              <SettingItem icon={Shield} title="Password & Security" />
              <SettingItem icon={Smartphone} title="Biometrics Login" type="switch" value={biometrics} onPress={setBiometrics} />
           </View>
        </View>

        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Preferences</Text>
           <View style={styles.card}>
              <SettingItem icon={Bell} title="Push Notifications" type="switch" value={notifications} onPress={setNotifications} />
              <SettingItem icon={Moon} title="Dark Mode" type="switch" value={darkMode} onPress={setDarkMode} />
              <SettingItem icon={Globe} title="Language" />
           </View>
        </View>

        <View style={styles.bottomSection}>
           <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate('Login')}>
              <LogOut size={18} color="#EF4444" />
              <Text style={styles.logoutBtnText}>Log Out</Text>
           </TouchableOpacity>
           <Text style={styles.versionText}>Snapcheck v1.2.0 • Build 240404</Text>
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
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 8,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    borderColor: colors.white,
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4338CA',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  profileRole: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  editProfileBtn: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  editProfileBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 4,
    marginBottom: 12,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 12,
  },
  settingItemRight: {
    alignItems: 'flex-end',
  },
  bottomSection: {
    marginBottom: 40,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    marginBottom: 16,
    gap: 8,
  },
  logoutBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#EF4444',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
  },
});

export default SettingsScreen;
