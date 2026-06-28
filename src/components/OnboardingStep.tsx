import { Text, View } from 'react-native';

import { styles } from '../styles';

type OnboardingStepProps = {
  number: string;
  title: string;
  body: string;
};

export function OnboardingStep({ number, title, body }: OnboardingStepProps) {
  return (
    <View style={styles.onboardingStep}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{number}</Text>
      </View>
      <View style={styles.stepCopy}>
        <Text style={styles.stepTitle}>{title}</Text>
        <Text style={styles.stepBody}>{body}</Text>
      </View>
    </View>
  );
}
