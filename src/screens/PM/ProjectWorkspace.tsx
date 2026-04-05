import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar, 
  ScrollView,
  Dimensions
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Layers, 
  LayoutGrid, 
  ListChecks,
  ChevronDown,
  MoreHorizontal,
  Clock,
  CheckSquare
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'todo' | 'in_progress' | 'review' | 'done';
  assignee?: string;
  dueDate?: string;
  subtasks?: number;
  comments?: number;
}

interface Project {
  id: string;
  name: string;
}

interface ProjectWorkspaceProps {
  mode: 'backlog' | 'board' | 'list';
  title: string;
}

const ProjectWorkspace = ({ mode, title }: ProjectWorkspaceProps) => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedProject] = useState<Project>({ id: '1', name: 'Snapcheck Mobile App' });

  const tasks: Task[] = [
    { id: '1', title: 'Implement Mobile Dashboard UI', description: 'Replicate web dashboard stats and charts.', priority: 'high', status: 'in_progress', assignee: 'RA', dueDate: 'Apr 10', subtasks: 4, comments: 2 },
    { id: '2', title: 'Fix Login Height Issue', description: 'Adjust vertical padding and input sizes.', priority: 'normal', status: 'done', assignee: 'GU', dueDate: 'Apr 05', subtasks: 2, comments: 0 },
    { id: '3', title: 'Sync Sidebar Categories', description: 'Match web categories and icons.', priority: 'low', status: 'todo', dueDate: 'Apr 15', subtasks: 1, comments: 1 },
    { id: '4', title: 'Kanban Board Logic', description: 'Implement drag-drop simulation.', priority: 'urgent', status: 'in_progress', assignee: 'RA', dueDate: 'Apr 08', subtasks: 5, comments: 4 },
  ];

  // --- RENDER HELPERS ---

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return '#EF4444';
      case 'high': return '#F97316';
      case 'normal': return '#3B82F6';
      default: return '#94A3B8';
    }
  };

  const renderTaskCard = (item: Task) => (
    <TouchableOpacity 
      style={styles.taskCard}
      onPress={() => navigation.navigate('TaskDetail', { taskId: item.id, title: item.title })}
    >

      <View style={styles.taskHeader}>
        <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(item.priority) }]} />
        <Text style={styles.taskTitle}>{item.title}</Text>
        <TouchableOpacity><MoreHorizontal size={16} color="#94A3B8" /></TouchableOpacity>
      </View>
      <Text style={styles.taskDesc} numberOfLines={2}>{item.description}</Text>
      <View style={styles.taskFooter}>
        <View style={styles.footerLeft}>
           <View style={styles.footerSpan}>
              <CheckSquare size={12} color="#64748B" />
              <Text style={styles.footerSpanText}>{item.subtasks}</Text>
           </View>
           <View style={styles.footerSpanMargin}>
              <Calendar size={12} color="#64748B" />
              <Text style={styles.footerSpanText}>{item.dueDate}</Text>
           </View>
        </View>
        <View style={styles.avatarMini}><Text style={styles.avatarText}>{item.assignee}</Text></View>
      </View>
    </TouchableOpacity>
  );

  // --- BOARD VIEW ---
  const renderBoardView = () => {
    const columns = [
      { id: 'todo', title: 'TO DO', color: '#64748B' },
      { id: 'in_progress', title: 'IN PROGRESS', color: '#4338CA' },
      { id: 'done', title: 'DONE', color: '#10B981' },
    ];

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.boardScroll}>
        {columns.map(col => (
          <View key={col.id} style={styles.boardColumn}>
            <View style={styles.columnHeader}>
               <View style={[styles.columnIndicator, { backgroundColor: col.color }]} />
               <Text style={styles.columnTitle}>{col.title}</Text>
               <View style={styles.columnBadge}><Text style={styles.badgeText}>{tasks.filter(t => t.status === col.id).length}</Text></View>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
               {tasks.filter(t => t.status === col.id).map(task => (
                 <View key={task.id}>{renderTaskCard(task)}</View>
               ))}
               <TouchableOpacity style={styles.addTaskInline}>
                  <Plus size={16} color="#4338CA" />
                  <Text style={styles.addTaskText}>Add Task</Text>
               </TouchableOpacity>
            </ScrollView>
          </View>
        ))}
      </ScrollView>
    );
  };

  // --- LIST VIEW ---
  const renderListView = () => (
    <FlatList
      data={tasks}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.listRow}>
           <View style={[styles.listPriority, { backgroundColor: getPriorityColor(item.priority) }]} />
           <View style={styles.listMain}>
              <Text style={styles.listTitle}>{item.title}</Text>
              <View style={styles.listMeta}>
                 <Text style={styles.listStatus}>{item.status.replace('_', ' ')}</Text>
                 <Text style={styles.listDot}> • </Text>
                 <Text style={styles.listAssignee}>{item.assignee}</Text>
              </View>
           </View>
           <View style={styles.listRight}>
              <Text style={styles.listDate}>{item.dueDate}</Text>
              <ChevronDown size={16} color="#CBD5E1" />
           </View>
        </TouchableOpacity>
      )}
      contentContainerStyle={styles.listContainer}
    />
  );

  // --- BACKLOG VIEW ---
  const renderBacklogView = () => (
    <ScrollView style={styles.backlogScroll}>
       <View style={styles.backlogSection}>
          <Text style={styles.sectionHeader}>CURRENT SPRINT</Text>
          {tasks.filter(t => t.status !== 'done').map(task => (
             <View key={task.id}>{renderTaskCard(task)}</View>
          ))}
       </View>
       <View style={styles.backlogSectionWithMargin}>
          <Text style={styles.sectionHeader}>BACKLOG</Text>
          <View style={styles.emptyBacklog}><Text style={styles.emptyBacklogText}>No items in backlog</Text></View>
       </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}><Menu size={24} color={colors.text} /></TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.searchBtn}><Search size={22} color={colors.textSecondary} /></TouchableOpacity>
          <TouchableOpacity style={styles.addBtn}><Plus size={20} color={colors.white} /></TouchableOpacity>
        </View>
      </View>

      <View style={styles.projectContext}>
         <TouchableOpacity style={styles.projectPicker}>
            <Text style={styles.projLabel}>ACTIVE PROJECT</Text>
            <View style={styles.projRow}>
               <Text style={styles.projName}>{selectedProject.name}</Text>
               <ChevronDown size={14} color="#64748B" />
            </View>
         </TouchableOpacity>
         <View style={styles.projActions}>
            <TouchableOpacity style={styles.actionIcon}><Filter size={18} color="#64748B" /></TouchableOpacity>
            <TouchableOpacity style={styles.actionIcon}><Clock size={18} color="#64748B" /></TouchableOpacity>
         </View>
      </View>

      <View style={styles.tabBar}>
         <TouchableOpacity 
           style={[styles.tab, mode === 'backlog' && styles.tabActive]}
           onPress={() => navigation.navigate('Backlog')}
         >
            <Layers size={18} color={mode === 'backlog' ? '#4338CA' : '#94A3B8'} />
            <Text style={[styles.tabText, mode === 'backlog' && styles.tabActiveText]}>Backlog</Text>
         </TouchableOpacity>
         <TouchableOpacity 
           style={[styles.tab, mode === 'board' && styles.tabActive]}
           onPress={() => navigation.navigate('Board')}
         >
            <LayoutGrid size={18} color={mode === 'board' ? '#4338CA' : '#94A3B8'} />
            <Text style={[styles.tabText, mode === 'board' && styles.tabActiveText]}>Board</Text>
         </TouchableOpacity>
         <TouchableOpacity 
           style={[styles.tab, mode === 'list' && styles.tabActive]}
           onPress={() => navigation.navigate('List')}
         >
            <ListChecks size={18} color={mode === 'list' ? '#4338CA' : '#94A3B8'} />
            <Text style={[styles.tabText, mode === 'list' && styles.tabActiveText]}>List</Text>
         </TouchableOpacity>
      </View>

      <View style={styles.mainContent}>
         {mode === 'board' && renderBoardView()}
         {mode === 'list' && renderListView()}
         {mode === 'backlog' && renderBacklogView()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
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
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: colors.text, marginLeft: 12 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  searchBtn: { padding: 4 },
  addBtn: { width: 34, height: 34, borderRadius: 8, backgroundColor: '#4338CA', alignItems: 'center', justifyContent: 'center' },
  
  projectContext: {
    padding: 16,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  projectPicker: { flex: 1 },
  projLabel: { fontSize: 9, fontWeight: '800', color: '#94A3B8', letterSpacing: 0.5 },
  projRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  projName: { fontSize: 15, fontWeight: '700', color: colors.text, marginRight: 6 },
  projActions: { flexDirection: 'row', gap: 12 },
  actionIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    marginRight: 24,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: '#4338CA' },
  tabText: { fontSize: 14, fontWeight: '700', color: '#94A3B8', marginLeft: 8 },
  tabActiveText: { color: '#4338CA' },

  mainContent: { flex: 1 },
  
  // Board Styles
  boardScroll: { flex: 1, padding: 12 },
  boardColumn: { width: width * 0.75, marginRight: 16, backgroundColor: '#EBEDF2', borderRadius: 16, padding: 12, maxHeight: '95%' },
  columnHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingHorizontal: 4 },
  columnIndicator: { width: 4, height: 16, borderRadius: 2 },
  columnTitle: { fontSize: 13, fontWeight: '800', color: '#475569', marginLeft: 10, flex: 1 },
  columnBadge: { backgroundColor: '#D1D5DB', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10 },
  badgeText: { fontSize: 10, fontWeight: '800', color: '#4B5563' },
  addTaskInline: { flexDirection: 'row', alignItems: 'center', padding: 12, marginTop: 8 },
  addTaskText: { marginLeft: 8, fontSize: 14, fontWeight: '700', color: '#4338CA' },

  // Task Card
  taskCard: { backgroundColor: colors.white, borderRadius: 14, padding: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  taskHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  priorityDot: { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  taskTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  taskDesc: { fontSize: 13, color: '#64748B', lineHeight: 18, marginBottom: 12 },
  taskFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 10 },
  footerLeft: { flexDirection: 'row' },
  footerSpan: { flexDirection: 'row', alignItems: 'center' },
  footerSpanMargin: { flexDirection: 'row', alignItems: 'center', marginLeft: 10 },
  footerSpanText: { fontSize: 11, fontWeight: '700', color: '#64748B', marginLeft: 4 },
  avatarMini: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#4338CA', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 10, fontWeight: 'bold', color: colors.white },

  // List Styles
  listContainer: { padding: 16 },
  listRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, padding: 16, borderRadius: 16, marginBottom: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  listPriority: { width: 4, height: 30, borderRadius: 2 },
  listMain: { flex: 1, marginLeft: 16 },
  listTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  listMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  listStatus: { fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', fontWeight: '800' },
  listDot: { color: '#CBD5E1' },
  listAssignee: { fontSize: 11, color: '#64748B', fontWeight: '700' },
  listRight: { alignItems: 'flex-end', gap: 4 },
  listDate: { fontSize: 12, fontWeight: '700', color: '#64748B' },

  // Backlog Styles
  backlogScroll: { flex: 1, padding: 16 },
  backlogSection: {},
  backlogSectionWithMargin: { marginTop: 20 },
  sectionHeader: { fontSize: 11, fontWeight: '800', color: '#94A3B8', letterSpacing: 1, marginBottom: 12 },
  emptyBacklog: { padding: 40, alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 16, borderStyle: 'dashed', borderWidth: 1, borderColor: '#CBD5E1' },
  emptyBacklogText: { fontSize: 13, color: '#94A3B8', fontWeight: '600' }
});

export default ProjectWorkspace;
