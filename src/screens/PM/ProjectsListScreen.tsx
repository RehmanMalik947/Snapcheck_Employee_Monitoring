import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  FlatList,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  Plus, 
  Search, 
  Folder, 
  Users, 
  MoreVertical,
  List
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { api } from '../../services/api';

interface ProjectItem {
  id: string;
  name: string;
  tasksCount: number;
  members: number;
  progress: number;
  type: string;
  lastUpdated: string;
}

const ProjectsListScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await api.pm.listProjects();
      if (response && response.success && response.data) {
        // Map backend data to UI project structure
        const mappedProjects = response.data.map((p: any) => ({
           id: String(p.id),
           name: p.name,
           tasksCount: p.tasks_count || 0,
           members: p.members_count || 0,
           progress: p.progress || 0,
           type: p.type || 'Project',
           lastUpdated: p.last_updated || 'Active',
        }));
        setProjects(mappedProjects);
      } else {
        // Fallback to sample data for demo if backend is not available
        setProjects([
          { id: '1', name: 'Snapcheck Mobile App', tasksCount: 42, members: 5, progress: 65, type: 'Mobile', lastUpdated: '2h ago' },
          { id: '2', name: 'Executive Dashboard', tasksCount: 18, members: 3, progress: 40, type: 'Web', lastUpdated: '1d ago' },
          { id: '3', name: 'Backend Services', tasksCount: 25, members: 4, progress: 90, type: 'Backend', lastUpdated: '5h ago' },
        ]);
      }
    } catch (err: any) {
      setError(err.message);
      // Fallback in case of error
      setProjects([
        { id: '1', name: 'Snapcheck Mobile App', tasksCount: 42, members: 5, progress: 65, type: 'Mobile', lastUpdated: '2h ago' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderProjectItem = ({ item }: { item: ProjectItem }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('Board')}
    >
      <View style={styles.cardHeader}>
        <View style={styles.iconBox}>
           <Folder size={22} color="#4338CA" fill="#EEF2FF" />
        </View>
        <View style={styles.headerTitleContainer}>
           <Text style={styles.projectName}>{item.name}</Text>
           <Text style={styles.projectType}>{item.type} Project</Text>
        </View>
        <TouchableOpacity><MoreVertical size={20} color="#94A3B8" /></TouchableOpacity>
      </View>

      <View style={styles.progressSection}>
         <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>PROGRESS</Text>
            <Text style={styles.progressValue}>{item.progress}%</Text>
         </View>
         <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${item.progress}%` }]} />
         </View>
      </View>

      <View style={styles.cardFooter}>
         <View style={styles.footerL}>
            <View style={styles.stat}>
               <List size={14} color="#64748B" />
               <Text style={styles.statText}>{item.tasksCount} Tasks</Text>
            </View>
            <View style={styles.statWithMargin}>
               <Users size={14} color="#64748B" />
               <Text style={styles.statText}>{item.members} Members</Text>
            </View>
         </View>
         <Text style={styles.updatedText}>{item.lastUpdated}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}><Menu size={24} color={colors.text} /></TouchableOpacity>
          <Text style={styles.headerTitle}>Projects</Text>
        </View>
        <TouchableOpacity 
          style={styles.addBtn}
          onPress={() => navigation.navigate('CreateProject')}
        >
          <Plus size={20} color={colors.white} />
        </TouchableOpacity>
      </View>


      <View style={styles.searchBar}>
         <Search size={18} color="#94A3B8" />
         <Text style={styles.searchPlaceholder}>Search projects...</Text>
      </View>

      <FlatList
        data={projects}
        renderItem={renderProjectItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchProjects} colors={['#4338CA']} />
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
               <Text style={styles.emptyText}>{error ? `Error: ${error}` : 'No projects found'}</Text>
            </View>
          ) : (
            <View style={styles.loadingContainer}>
               <ActivityIndicator size="large" color="#4338CA" />
               <Text style={styles.loadingText}>Fetching projects...</Text>
            </View>
          )
        }
      />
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
  headerTitleContainer: { flex: 1, marginLeft: 12 },
  addBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#4338CA', alignItems: 'center', justifyContent: 'center' },
  
  searchBar: {
    margin: 16,
    height: 48,
    backgroundColor: colors.white,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchPlaceholder: { fontSize: 14, color: '#94A3B8', marginLeft: 10 },
  
  listContent: { padding: 16, paddingTop: 0, flexGrow: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  loadingText: { marginTop: 12, fontSize: 14, color: '#64748B', fontWeight: '600' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 14, color: '#94A3B8', fontWeight: '600', textAlign: 'center' },

  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  iconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center' },
  projectName: { fontSize: 17, fontWeight: '800', color: colors.text },
  projectType: { fontSize: 12, color: '#94A3B8', marginTop: 2, fontWeight: '600' },
  
  progressSection: { marginBottom: 20 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 10, fontWeight: '800', color: '#94A3B8', letterSpacing: 0.5 },
  progressValue: { fontSize: 12, fontWeight: '800', color: colors.text },
  progressBarBg: { height: 6, backgroundColor: '#F1F5F9', borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#4338CA', borderRadius: 3 },
  
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9', paddingTop: 16 },
  footerL: { flexDirection: 'row', alignItems: 'center' },
  stat: { flexDirection: 'row', alignItems: 'center' },
  statWithMargin: { flexDirection: 'row', alignItems: 'center', marginLeft: 12 },
  statText: { fontSize: 13, color: '#64748B', fontWeight: '700', marginLeft: 6 },
  updatedText: { fontSize: 11, color: '#94A3B8', fontWeight: '600' }
});

export default ProjectsListScreen;
