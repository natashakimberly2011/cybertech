import { StyleSheet, Text, View } from 'react-native';

import { colors, fontSizes, spacing } from '@/theme';

type ConfigErrorScreenProps = {
  missingVariable: string;
};

// Shown instead of crashing when a required environment variable wasn't
// provided to the build, so testers get a clear message instead of a
// blank screen or a native crash.
export function ConfigErrorScreen({ missingVariable }: ConfigErrorScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>App isn&apos;t set up yet</Text>
      <Text style={styles.message}>
        This build is missing the {missingVariable} setting. Please let the app&apos;s
        developer know.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  message: {
    fontSize: fontSizes.md,
    color: colors.text,
    textAlign: 'center',
  },
});
