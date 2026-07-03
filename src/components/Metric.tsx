import { Text, View } from 'react-native';

import { styles } from '../styles';

type MetricProps = {
  label: string;
  value: string;
};

export function Metric({ label, value }: MetricProps) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricIcon}>{iconForMetric(label)}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function iconForMetric(label: string) {
  const normalized = label.toLowerCase();
  if (normalized.includes('streak')) return '🔥';
  if (normalized.includes('article')) return '📚';
  if (normalized.includes('task') || normalized.includes('plan')) return '✅';
  if (normalized.includes('goal') || normalized.includes('focus')) return '🎯';
  if (normalized.includes('water')) return '💧';
  if (normalized.includes('sleep')) return '🌙';
  return '🌿';
}
