import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');

const dummyData = [
  { value: 0, label: '08:00' },
  { value: 0.2, label: '10:00' },
  { value: 0.5, label: '12:00' },
  { value: 0.8, label: '14:00' },
  { value: 0.6, label: '16:00' },
  { value: 0.4, label: '18:00' },
];

export const WorkloadChart = () => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Workload Analysis</Text>
      <View style={styles.chartContainer}>
        <LineChart
          data={dummyData}
          width={width - 80}
          height={180}
          color={colors.primary}
          thickness={3}
          dataPointsColor={colors.primary}
          yAxisColor={colors.border}
          xAxisColor={colors.border}
          yAxisTextStyle={styles.axisText}
          xAxisLabelTextStyle={styles.axisText}
          maxValue={1}
          noOfSections={2}
          spacing={50}
          hideRules
          initialSpacing={10}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 20,
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  axisText: {
    color: colors.textSecondary,
    fontSize: 10,
  },
});
