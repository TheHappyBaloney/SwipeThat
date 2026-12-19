import { StyleSheet, Text, View } from 'react-native';

import { StatusPill } from '../components/StatusPill';
import { darkTheme } from '../theme';

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <StatusPill label="Setup Ready" tone="keep" />

        <Text style={styles.title}>Swipe That</Text>
        <Text style={styles.subtitle}>
          Declutter your gallery on-device. Swipe left to delete, swipe right to keep.
        </Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Storage</Text>
            <Text style={styles.rowValue}>Local device only</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Theme</Text>
            <Text style={styles.rowValue}>Dark mode default</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Status</Text>
            <Text style={styles.rowAccent}>Project initialized</Text>
          </View>
        </View>
      </View>

      <Text style={styles.footer}>No accounts · No cloud · 100% on-device</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.colors.background,
    paddingHorizontal: darkTheme.spacing.lg,
    paddingVertical: darkTheme.spacing.xl,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
  },
  title: {
    ...darkTheme.typography.title,
    color: darkTheme.colors.textPrimary,
    marginTop: darkTheme.spacing.xs,
  },
  subtitle: {
    ...darkTheme.typography.subtitle,
    color: darkTheme.colors.textSecondary,
    textAlign: 'center',
    maxWidth: 300,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    marginTop: darkTheme.spacing.md,
    backgroundColor: darkTheme.colors.surface,
    borderColor: darkTheme.colors.border,
    borderWidth: 1,
    borderRadius: darkTheme.radius.md,
    paddingHorizontal: darkTheme.spacing.md,
    paddingVertical: darkTheme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: darkTheme.spacing.sm + 2,
  },
  rowLabel: {
    ...darkTheme.typography.label,
    color: darkTheme.colors.textSecondary,
  },
  rowValue: {
    ...darkTheme.typography.label,
    color: darkTheme.colors.textPrimary,
  },
  rowAccent: {
    ...darkTheme.typography.label,
    color: darkTheme.colors.accent,
  },
  divider: {
    height: 1,
    backgroundColor: darkTheme.colors.border,
  },
  footer: {
    ...darkTheme.typography.caption,
    color: darkTheme.colors.textMuted,
    textAlign: 'center',
  },
});
