import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
  FlatList
} from 'react-native';
import { colors } from '../../theme/colors';
import { 
  Menu, 
  CreditCard, 
  ShieldCheck, 
  ChevronRight,
  Download,
  AlertCircle,
  TrendingUp,
  Package
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: 'Paid' | 'Pending';
}

const BillingScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const invoices: Invoice[] = [
    { id: '4021', date: 'Oct 01, 2026', amount: '$49.00', status: 'Paid' },
    { id: '4020', date: 'Sep 01, 2026', amount: '$49.00', status: 'Paid' },
    { id: '4019', date: 'Aug 01, 2026', amount: '$49.00', status: 'Paid' },
  ];

  const renderInvoice = ({ item }: { item: Invoice }) => (
    <View style={styles.invoiceItem}>
      <View style={styles.invoiceLeft}>
        <View style={styles.invoiceIcon}>
           <CreditCard size={18} color="#64748B" />
        </View>
        <View style={styles.invoiceInfo}>
           <Text style={styles.invoiceNum}>Invoice #{item.id}</Text>
           <Text style={styles.invoiceDate}>{item.date}</Text>
        </View>
      </View>
      <View style={styles.invoiceRight}>
        <Text style={styles.invoiceAmount}>{item.amount}</Text>
        <TouchableOpacity style={styles.downloadIcon}>
           <Download size={16} color="#4338CA" />
        </TouchableOpacity>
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
          <Text style={styles.headerTitle}>Plans & Billing</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Active Plan Card */}
        <View style={styles.planCard}>
           <View style={styles.planHeader}>
              <View style={styles.planBadge}>
                 <Package size={14} color={colors.white} />
                 <Text style={styles.planBadgeText}>Active Plan</Text>
              </View>
              <Text style={styles.renewalDate}>Next renewal: Nov 01, 2026</Text>
           </View>
           
           <View style={styles.planDetails}>
              <Text style={styles.planName}>Business Pro</Text>
              <View style={styles.priceRow}>
                 <Text style={styles.currency}>$</Text>
                 <Text style={styles.price}>49</Text>
                 <Text style={styles.period}>/month</Text>
              </View>
           </View>

           <View style={styles.statsRow}>
              <View style={styles.statCol}>
                 <Text style={styles.statLabel}>TEAM MEMBERS</Text>
                 <Text style={styles.statVal}>12 / 20</Text>
              </View>
              <View style={styles.statCol}>
                 <Text style={styles.statLabel}>STORAGE</Text>
                 <Text style={styles.statVal}>45GB / 100GB</Text>
              </View>
           </View>

           <TouchableOpacity style={styles.upgradeBtn}>
              <TrendingUp size={18} color={colors.white} />
              <Text style={styles.upgradeBtnText}>Upgrade Subscription</Text>
           </TouchableOpacity>
        </View>

        {/* Payment Method */}
        <View style={styles.sectionHeader}>
           <Text style={styles.sectionTitle}>Payment Method</Text>
           <TouchableOpacity><Text style={styles.editBtnText}>Edit</Text></TouchableOpacity>
        </View>
        
        <View style={styles.card}>
           <View style={styles.cardInfo}>
              <View style={styles.visaCol}>
                 <View style={styles.visaBadge}>
                    <Text style={styles.visaText}>VISA</Text>
                 </View>
              </View>
              <View style={styles.cardMeta}>
                 <Text style={styles.cardNumber}>•••• •••• •••• 4412</Text>
                 <Text style={styles.cardExpiry}>Expires 12/28</Text>
              </View>
              <ShieldCheck size={24} color="#10B981" />
           </View>
        </View>

        {/* Invoice History */}
        <View style={styles.sectionHeader}>
           <Text style={styles.sectionTitle}>Invoice History</Text>
        </View>
        
        <View style={styles.invoicesCard}>
           <FlatList 
             data={invoices}
             renderItem={renderInvoice}
             keyExtractor={item => item.id}
             scrollEnabled={false}
           />
           <TouchableOpacity style={styles.viewMoreBtn}>
              <Text style={styles.viewMoreBtnText}>View Full History</Text>
              <ChevronRight size={16} color="#64748B" />
           </TouchableOpacity>
        </View>

        <View style={styles.footerInfo}>
           <AlertCircle size={16} color="#94A3B8" />
           <Text style={styles.footerText}>All transactions are securely encrypted.</Text>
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
  planCard: {
    backgroundColor: '#253251',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#253251',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  planBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  planBadgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  renewalDate: {
    color: '#CBD5E1',
    fontSize: 11,
  },
  planDetails: {
    marginBottom: 24,
  },
  planName: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.white,
    letterSpacing: -0.5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  currency: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
    opacity: 0.8,
  },
  price: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.white,
    marginLeft: 2,
  },
  period: {
    fontSize: 14,
    color: '#CBD5E1',
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  statCol: {
    flex: 1,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 6,
  },
  statVal: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
  },
  upgradeBtn: {
    height: 52,
    backgroundColor: '#4338CA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  upgradeBtnText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  editBtnText: {
    color: '#4338CA',
    fontSize: 13,
    fontWeight: '700',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  visaCol: {
    width: 60,
  },
  visaBadge: {
    backgroundColor: '#1A237E',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  visaText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  cardMeta: {
    flex: 1,
    marginLeft: 16,
  },
  cardNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  cardExpiry: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  invoicesCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  invoiceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  invoiceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  invoiceIcon: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  invoiceInfo: {
    marginLeft: 12,
  },
  invoiceNum: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  invoiceDate: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  invoiceRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  invoiceAmount: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
  },
  downloadIcon: {
    padding: 8,
  },
  viewMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 4,
  },
  viewMoreBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    gap: 8,
  },
  footerText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
});

export default BillingScreen;
