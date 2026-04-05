import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  Image,
  Dimensions,
  Modal
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  ChevronDown, 
  X, 
  Trash2, 
  MoreVertical,
  Monitor
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

interface Screenshot {
  id: string;
  employeeName: string;
  image: any;
  time: string;
}

const ScreenshotScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [selectedMember, setSelectedMember] = useState('All Members');

  const screenshots: Screenshot[] = [
    { id: '1', employeeName: 'Rehman Ali', image: 'https://picsum.photos/400/300?random=1', time: '10:15 AM' },
    { id: '2', employeeName: 'Guest User', image: 'https://picsum.photos/400/300?random=2', time: '11:20 AM' },
    { id: '3', employeeName: 'Rehman Ali', image: 'https://picsum.photos/400/300?random=3', time: '02:45 PM' },
    { id: '4', employeeName: 'Guest User', image: 'https://picsum.photos/400/300?random=4', time: '04:10 PM' },
  ];

  const renderScreenshot = ({ item }: { item: Screenshot }) => (
    <View style={styles.cardContainer}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.memberName} numberOfLines={1}>{item.employeeName}</Text>
          <TouchableOpacity style={styles.moreBtn}>
            <MoreVertical size={14} color="#64748B" />
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.imageContainer}
          onPress={() => setSelectedImage(item)}
        >
          <Image source={{ uri: item.image }} style={styles.screenshotImg} />
        </TouchableOpacity>

        <Text style={styles.timeText}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Menu size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Screenshots</Text>
        </View>
        <TouchableOpacity style={styles.memberSelector}>
           <Text style={styles.memberSelectorText}>{selectedMember}</Text>
           <ChevronDown size={14} color="#64748B" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={screenshots}
        renderItem={renderScreenshot}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
               <Monitor size={20} color={colors.white} />
            </View>
            <View style={styles.infoTextContainer}>
               <Text style={styles.infoTitle}>Track Activity</Text>
               <Text style={styles.infoSubtitle}>Real-time productivity snapshots</Text>
            </View>
          </View>
        }
      />

      {/* Image Modal Preview */}
      <Modal 
        visible={!!selectedImage} 
        transparent 
        animationType="fade"
      >
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
               <Text style={styles.modalTitle}>{selectedImage?.employeeName}</Text>
               <TouchableOpacity 
                  onPress={() => setSelectedImage(null)}
                  style={styles.closeBtn}
                >
                 <X size={20} color={colors.white} />
               </TouchableOpacity>
            </View>
            {selectedImage && (
              <Image source={{ uri: selectedImage.image }} style={styles.enlargedImg} />
            )}
            <View style={styles.modalFooter}>
               <Text style={styles.modalTime}>{selectedImage?.time}</Text>
               <TouchableOpacity style={styles.deleteBtn}>
                  <Trash2 size={18} color="#EF4444" />
                  <Text style={styles.deleteBtnText}>Delete</Text>
               </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    borderBottomColor: '#E2E8F0',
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
  memberSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  memberSelectorText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginRight: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#4338CA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextContainer: {
    marginLeft: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#64748B',
  },
  cardContainer: {
    width: '50%',
    padding: 6,
  },
  card: {
    backgroundColor: '#E8F1FE', // Light blue background like web
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1E4FF',
    overflow: 'hidden',
    paddingBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  memberName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
  },
  moreBtn: {
    padding: 2,
  },
  imageContainer: {
    marginHorizontal: 10,
    borderRadius: 8,
    overflow: 'hidden',
    aspectRatio: 4 / 3,
  },
  screenshotImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  timeText: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '600',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 2,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(67,56,202,0.05)',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  enlargedImg: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    marginVertical: 10,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  modalTime: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
  },
  deleteBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EF4444',
    marginLeft: 6,
  },
});

export default ScreenshotScreen;
