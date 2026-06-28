import { Text, View } from 'react-native';

import { styles } from '../styles';

export function Disclaimer() {
  return (
    <View style={styles.disclaimer}>
      <Text style={styles.disclaimerText}>
        Prototype disclaimer: percentages are simplified evidence-strength signals from mocked research summaries, not
        guaranteed personal risk reduction or treatment advice. Real medical claims require clinician review, live
        literature retrieval, source citations, and safety screening.
      </Text>
    </View>
  );
}
