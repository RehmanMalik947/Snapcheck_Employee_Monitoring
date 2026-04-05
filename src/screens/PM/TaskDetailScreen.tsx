import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
  Image
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  X, 
  MoreHorizontal, 
  Calendar, 
  Flag, 
  MessageSquare, 
  Paperclip, 
  CheckSquare,
  Plus
} from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const TaskDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { title } = (route.params as any) || { title: 'Implement Mobile Dashboard UI' };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><X size={24} color={colors.text} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Task Details</Text>
        <TouchableOpacity><MoreHorizontal size={24} color={colors.text} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Project Context */}
        <View style={styles.projectInfo}>
           <Text style={styles.projectLabel}>PROJECT</Text>
           <Text style={styles.projectName}>Snapcheck Mobile App</Text>
        </View>

        {/* Task Title */}
        <Text style={styles.taskTitle}>{title}</Text>
        
        {/* Key Stats Row */}
        <View style={styles.statsRow}>
           <View style={styles.statBox}>
              <Text style={styles.statLabel}>PRIORITY</Text>
              <View style={styles.statValueRow}>
                 <Flag size={14} color="#F97316" fill="#F97316" />
                 <Text style={styles.statValue}>High</Text>
              </View>
           </View>
           <View style={styles.statBox}>
              <Text style={styles.statLabel}>STATUS</Text>
              <View style={styles.statusBadge}>
                 <Text style={styles.statusText}>In Progress</Text>
              </View>
           </View>
           <View style={styles.statBox}>
              <Text style={styles.statLabel}>DUE DATE</Text>
              <View style={styles.statValueRow}>
                 <Calendar size={14} color="#64748B" />
                 <Text style={styles.statValue}>Apr 10</Text>
              </View>
           </View>
        </View>

        {/* Assignee & Reporter */}
        <View style={styles.peopleSection}>
           <View style={styles.person}>
              <Text style={styles.statLabel}>ASSIGNEE</Text>
              <View style={styles.personRow}>
                 <Image source={{ uri: 'https://ui-avatars.com/api/?name=Rehman+Ali&background=4338CA&color=fff' }} style={styles.avatar} />
                 <Text style={styles.personName}>Rehman Ali</Text>
              </View>
           </View>
           <View style={styles.person}>
              <Text style={styles.statLabel}>REPORTER</Text>
              <View style={styles.personRow}>
                 <Image source={{ uri: 'https://ui-avatars.com/api/?name=Admin+User&background=64748B&color=fff' }} style={styles.avatar} />
                 <Text style={styles.personName}>Admin User</Text>
              </View>
           </View>
        </View>

        <View style={styles.divider} />

        {/* Description */}
        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Description</Text>
           <Text style={styles.descriptionText}>
             The goal is to replicate all key visual components of the web dashboard—including performance graphs, active project tiles, and team activity feeds—while optimizing for mobile screen sizes and touch interactions.
           </Text>
        </View>

        {/* Subtasks */}
        <View style={styles.section}>
           <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Subtasks (4)</Text>
              <TouchableOpacity><Plus size={20} color="#4338CA" /></TouchableOpacity>
           </View>
           <View style={styles.subtaskItem}>
              <CheckSquare size={18} color="#10B981" />
              <Text style={[styles.subtaskText, styles.subtaskCompleted]}>Design layout mockups</Text>
           </View>
           <View style={styles.subtaskItem}>
              <CheckSquare size={18} color="#10B981" />
              <Text style={[styles.subtaskText, styles.subtaskCompleted]}>Set up Navigation structure</Text>
           </View>
           <View style={styles.subtaskItem}>
              <View style={styles.checkboxEmpty} />
              <Text style={styles.subtaskText}>Implement Chart libraries</Text>
           </View>
           <View style={styles.subtaskItem}>
              <View style={styles.checkboxEmpty} />
              <Text style={styles.subtaskText}>API Integration for real-time data</Text>
           </View>
        </View>

        {/* Activity & Comments */}
        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Recent Activity</Text>
           <View style={styles.activityItem}>
              <MessageSquare size={16} color="#64748B" />
              <Text style={styles.activityText}>
                 <Text style={styles.boldText}>Admin User</Text> commented: "Please check the chart colors for Dark Mode."
              </Text>
              <Text style={styles.activityTime}>2h ago</Text>
           </View>
           <View style={styles.activityItem}>
              <Paperclip size={16} color="#64748B" />
              <Text style={styles.activityText}>
                 <Text style={styles.boldText}>Rehman Ali</Text> attached <Text style={styles.linkText}>design_specs.pdf</Text>
              </Text>
              <Text style={styles.activityTime}>5h ago</Text>
           </View>
        </View>

        <TouchableOpacity style={styles.addCommentBtn}>
           <MessageSquare size={18} color="#64748B" />
           <Text style={styles.commentPlaceholder}>Leave a comment...</Text>
        </TouchableOpacity>
        
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  container: { padding: 20 },
  projectInfo: { marginBottom: 12 },
  projectLabel: { fontSize: 11, fontWeight: '800', color: '#94A3B8', letterSpacing: 1 },
  projectName: { fontSize: 13, fontWeight: '700', color: '#4338CA', marginTop: 2 },
  taskTitle: { fontSize: 24, fontWeight: '900', color: colors.text, marginBottom: 24, letterSpacing: -0.5 },
  
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statBox: { flex: 1 },
  statLabel: { fontSize: 10, fontWeight: '800', color: '#94A3B8', letterSpacing: 1, marginBottom: 6 },
  statValueRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statValue: { fontSize: 14, fontWeight: '700', color: colors.text },
  statusBadge: { backgroundColor: '#EEF2FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start' },
  statusText: { fontSize: 12, fontWeight: '800', color: '#4338CA' },

  peopleSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  person: { flex: 1 },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 32, height: 32, borderRadius: 16 },
  personName: { fontSize: 14, fontWeight: '700', color: colors.text },

  divider: { height: 1, backgroundColor: '#F1F5F9', marginBottom: 24 },
  
  section: { marginBottom: 32 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.text, marginBottom: 16 },
  descriptionText: { fontSize: 15, color: '#475569', lineHeight: 24 },
  
  subtaskItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F8FAFC', gap: 12 },
  subtaskText: { fontSize: 14, fontWeight: '600', color: '#475569' },
  subtaskCompleted: { color: '#94A3B8', textDecorationLine: 'line-through' },
  checkboxEmpty: { width: 18, height: 18, borderRadius: 4, borderWidth: 2, borderColor: '#CBD5E1' },
  
  activityItem: { marginBottom: 20 },
  activityText: { fontSize: 14, color: '#475569', lineHeight: 20, marginTop: 4 },
  boldText: { fontWeight: '800', color: colors.text },
  linkText: { color: '#4338CA', textDecorationLine: 'underline' },
  activityTime: { fontSize: 11, color: '#94A3B8', marginTop: 4, fontWeight: '600' },
  
  addCommentBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', gap: 12 },
  commentPlaceholder: { fontSize: 14, color: '#94A3B8', fontWeight: '600' },
  bottomSpacer: { height: 40 }
});

export default TaskDetailScreen;
