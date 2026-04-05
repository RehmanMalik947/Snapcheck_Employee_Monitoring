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
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  X, 
  ChevronDown, 
  Plus, 
  Calendar, 
  Briefcase
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const CreateProjectScreen = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><X size={24} color={colors.text} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Create Project</Text>
        <TouchableOpacity disabled><X size={24} color="transparent" /></TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
           <View style={styles.formSection}>
              <Text style={styles.label}>PROJECT NAME</Text>
              <TextInput 
                style={styles.input}
                placeholder="e.g. Website Redesign"
                value={name}
                onChangeText={setName}
              />
           </View>

           <View style={styles.formSection}>
              <Text style={styles.label}>PROJECT TYPE</Text>
              <TouchableOpacity style={styles.picker}>
                 <Briefcase size={18} color="#64748B" />
                 <Text style={styles.pickerText}>Software Development</Text>
                 <ChevronDown size={18} color="#94A3B8" />
              </TouchableOpacity>
           </View>

           <View style={styles.formSection}>
              <Text style={styles.label}>DESCRIPTION</Text>
              <TextInput 
                style={[styles.input, styles.textArea]}
                placeholder="What is this project about?"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
              />
           </View>

           <View style={styles.row}>
              <View style={styles.formSectionHalf}>
                 <Text style={styles.label}>START DATE</Text>
                 <TouchableOpacity style={styles.picker}>
                    <Calendar size={18} color="#64748B" />
                    <Text style={styles.pickerText}>Apr 04, 2026</Text>
                 </TouchableOpacity>
              </View>
              <View style={[styles.formSectionHalf, styles.marginLeft16]}>
                 <Text style={styles.label}>END DATE</Text>
                 <TouchableOpacity style={styles.picker}>
                    <Calendar size={18} color="#64748B" />
                    <Text style={styles.pickerText}>Jun 04, 2026</Text>
                 </TouchableOpacity>
              </View>
           </View>

           <View style={styles.formSection}>
              <Text style={styles.label}>TEAM MEMBERS</Text>
              <View style={styles.memberRow}>
                 <TouchableOpacity style={styles.addMemberBtn}>
                    <Plus size={18} color="#4338CA" />
                 </TouchableOpacity>
                 <View style={styles.avatarMini}><Text style={styles.avatarText}>RA</Text></View>
                 <View style={styles.avatarMini}><Text style={styles.avatarText}>GU</Text></View>
              </View>
           </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
         <TouchableOpacity 
           style={styles.submitBtn}
           onPress={() => navigation.goBack()}
         >
            <Text style={styles.submitText}>Create Project</Text>
         </TouchableOpacity>
      </View>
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
  keyboardView: { flex: 1 },
  container: { padding: 20 },
  formSection: { marginBottom: 24 },
  formSectionHalf: { flex: 1, marginBottom: 24 },
  marginLeft16: { marginLeft: 16 },
  label: { fontSize: 10, fontWeight: '800', color: '#94A3B8', letterSpacing: 1, marginBottom: 8 },
  input: {
    height: 52,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  textArea: {
    height: 100,
    paddingTop: 16,
    textAlignVertical: 'top',
  },
  picker: {
    height: 52,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pickerText: { flex: 1, fontSize: 15, color: colors.text, marginLeft: 12 },
  row: { flexDirection: 'row' },
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  addMemberBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EEF2FF', borderStyle: 'dashed', borderWidth: 1, borderColor: '#4338CA', alignItems: 'center', justifyContent: 'center' },
  avatarMini: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#4338CA', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 13, fontWeight: 'bold', color: colors.white },
  
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  submitBtn: { height: 54, backgroundColor: '#4338CA', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  submitText: { color: colors.white, fontSize: 16, fontWeight: '800' }
});

export default CreateProjectScreen;
