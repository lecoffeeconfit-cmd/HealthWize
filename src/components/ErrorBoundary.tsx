import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { GlassGradient } from './GlassGradient';
import { styles } from '../styles';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('HealthWize runtime error', error, errorInfo.componentStack);
  }

  reset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorSafeArea}>
          <View style={styles.errorCard}>
            <Text style={styles.errorEyebrow}>HealthWize</Text>
            <Text style={styles.errorTitle}>Something did not load cleanly.</Text>
            <Text style={styles.errorBody}>
              Your profile data is still local to this session. Try again, and if this repeats, restart the app.
            </Text>
            <Pressable onPress={this.reset} style={styles.errorButton}>
              <GlassGradient variant="primary" />
              <Text style={styles.errorButtonText}>Try again</Text>
            </Pressable>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}
