import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
  TextInput
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Keyboard, 
  Search, 
  Clock, 
  ChevronRight,
  Filter,
  Users
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface KeystrokeLog {
  id: string;
  user: string;
  time: string;
  app: string;
  content: string;
  type: 'text' | 'command' | 'shortcut';
}

const KeystrokesScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [searchQuery, setSearchQuery] = useState('');

  const logs: KeystrokeLog[] = [
    { 
      id: '1', 
      user: 'Rehman Ali', 
      time: '09:45:12 AM', 
      app: 'VS Code', 
      content: 'import React from "react";',
      type: 'text'
    },
    { 
      id: '2', 
      user: 'Rehman Ali', 
      time: '09:46:05 AM', 
      app: 'Chrome', 
      content: 'https://github.com/rehmanali',
      type: 'text'
    },
    { 
      id: '3', 
      user: 'Guest User', 
      time: '10:05:33 AM', 
      app: 'Slack', 
      content: 'Meeting in 5 mins @channel',
      type: 'text'
    },
    { 
      id: '4', 
      user: 'Rehman Ali', 
      time: '10:12:44 AM', 
      app: 'Terminal', 
      content: 'npm run start',
      type: 'command'
    },
    { 
      id: '5', 
      user: 'Guest User', 
      time: '10:15:00 AM', 
      app: 'Photoshop', 
      content: 'Ctrl + S',
      type: 'shortcut'
    },
  ];

  const getTypeStyle = (type: string) => {
    switch (type) {
      case 'command': return { bg: '#F1F5F9', text: '#475569', border: '#CBD5E1' };
      case 'shortcut': return { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' };
      default: return { bg: '#F8FAFC', text: '#64748B', border: '#E2E8F0' };
    }
  };

  const renderLogItem = ({ item }: { item: KeystrokeLog }) => {
    const style = getTypeStyle(item.type);
    return (
      <View style={styles.logCard}>
        <View style={styles.logHeader}>
          <View style={styles.logHeaderLeft}>
            <View style={styles.userAvatar}>
              <Text style={styles.avatarText}>{item.user[0]}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.user}</Text>
              <Text style={styles.appName}>{item.app}</Text>
            </View>
          </View>
          <View style={styles.timeInfo}>
            <Clock size={12} color="#94A3B8" />
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
        </View>

        <View style={[styles.contentBox, { backgroundColor: style.bg, borderColor: style.border }]}>
          <Text style={[styles.contentText, { color: style.text }]}>{item.content}</Text>
          <View style={[styles.typeBadge, { backgroundColor: style.border }]}>
            <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
          </View>
        </View>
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
          <Text style={styles.headerTitle}>Keystrokes</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
           <Filter size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
            <Search size={18} color="#94A3B8" />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search logs, apps, users..."
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
        </View>
      </View>

      <FlatList
        data={logs}
        renderItem={renderLogItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.listHeader}>
             <Keyboard size={16} color="#4338CA" />
             <Text style={styles.listHeaderTitle}>LATEST ACTIVITY</Text>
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
  filterBtn: {
    padding: 8,
  },
  searchSection: {
    padding: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  listHeaderTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#4338CA',
    marginLeft: 8,
    letterSpacing: 1,
  },
  logCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  logHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
  },
  userInfo: {
    marginLeft: 10,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  appName: {
    fontSize: 12,
    color: '#64748B',
  },
  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 11,
    color: '#94A3B8',
    marginLeft: 4,
    fontWeight: '600',
  },
  contentBox: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 50,
    justifyContent: 'center',
  },
  contentText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  typeBadge: {
    position: 'absolute',
    top: -10,
    right: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.white,
  },
});

export default KeystrokesScreen;
