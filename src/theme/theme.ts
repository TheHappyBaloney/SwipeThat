export const darkTheme = {
  mode: 'dark' as const,
  colors: {
    background: '#0D0E11',
    surface: '#16181D',
    surfaceElevated: '#1D2027',
    border: '#262A34',
    textPrimary: '#F4F5F7',
    textSecondary: '#9AA0AE',
    textMuted: '#686F80',
    accent: '#7C8CF8',
    accentSubtle: 'rgba(124, 140, 248, 0.14)',
    keep: '#34D399',
    keepSubtle: 'rgba(52, 211, 153, 0.12)',
    delete: '#F87171',
    deleteSubtle: 'rgba(248, 113, 113, 0.12)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
    pill: 999,
  },
  typography: {
    title: {
      fontSize: 32,
      fontWeight: '700' as const,
      letterSpacing: -0.6,
    },
    subtitle: {
      fontSize: 15,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    label: {
      fontSize: 13,
      fontWeight: '600' as const,
      letterSpacing: 0.2,
    },
    caption: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
  },
} as const;

export type AppTheme = typeof darkTheme;
