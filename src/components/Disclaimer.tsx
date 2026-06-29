import { Text, View } from 'react-native';

import { styles } from '../styles';

export function Disclaimer() {
  return (
    <View style={styles.disclaimer}>
      <Text style={styles.disclaimerText}>
        HealthWize is wellness education, not diagnosis, treatment, or emergency guidance. Evidence percentages are
        simplified strength signals from preview summaries and are not guaranteed personal risk reduction. Review
        medical decisions, supplements, medication interactions, and symptoms with a qualified clinician.
      </Text>
    </View>
  );
}
