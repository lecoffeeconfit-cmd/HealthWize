import { Text, View } from 'react-native';

import { styles } from '../styles';

type InfoListProps = {
  title: string;
  items: string[];
  tone: 'risk' | 'benefit';
};

export function InfoList({ title, items, tone }: InfoListProps) {
  return (
    <View style={styles.infoColumn}>
      <Text style={[styles.infoTitle, tone === 'risk' ? styles.riskTitle : styles.benefitTitle]}>{title}</Text>
      {items.map((item) => (
        <Text key={item} style={styles.listItem}>
          - {item}
        </Text>
      ))}
    </View>
  );
}
