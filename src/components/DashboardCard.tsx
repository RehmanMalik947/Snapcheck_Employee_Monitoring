import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

interface DashboardCardProps {
  title: string;
  rightActionText?: string;
  onActionPress?: () => void;
  children: React.ReactNode;
}

export const DashboardCard = ({ title, rightActionText, onActionPress, children }: DashboardCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {rightActionText && (
          <TouchableOpacity onPress={onActionPress}>
            <Text style={styles.actionText}>{rightActionText}</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    height: 320,
  },
  header: {
    padding: 16,
    backgroundColor: '#FAFAFA',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  actionText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
  },
});
