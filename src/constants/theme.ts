// One small palette. Staffing colours are always paired with a text label,
// so the status never depends on colour alone.
export const colors = {
  background: '#F6F4F1',
  card: '#FFFFFF',
  text: '#1F1B16',
  muted: '#6B645C',
  border: '#E4DED6', // decorative card borders only
  control: '#857C73', // borders of interactive controls: at least 3:1 (WCAG 1.4.11)
  primary: '#C2410C', // warm orange, matches the shelter-cat theme
  primaryText: '#FFFFFF',
  disabled: '#D6D0C8',
  empty: '#B91C1C',
  emptyBg: '#FDECEC',
  short: '#A16207',
  shortBg: '#FEF6DD',
  full: '#166534', // 6.39:1 on fullBg (was #15803D, 4.496:1)
  fullBg: '#E8F6EC',
  warningBg: '#FDECEC',
  medicineBg: '#EAF1FD',
  medicine: '#1D4ED8',
  infoBg: '#F1EFEC',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const radius = { sm: 8, md: 12, pill: 999 };

/** Minimum touch target (Apple HIG 44pt, Material 48dp). */
export const TOUCH = 48;
