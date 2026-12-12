import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colors, radius, space, TOUCH } from '@/constants/theme';
import { type CatNote, type Shift, staffing } from '@/data/shelter';

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text style={styles.sectionTitle} accessibilityRole="header">
      {children}
    </Text>
  );
}

const STAFFING_STYLE = {
  empty: { fg: colors.empty, bg: colors.emptyBg, label: 'Nobody yet' },
  short: { fg: colors.short, bg: colors.shortBg, label: 'Needs people' },
  full: { fg: colors.full, bg: colors.fullBg, label: 'Full' },
} as const;

export function StaffingBadge({ shift }: { shift: Shift }) {
  const s = STAFFING_STYLE[staffing(shift)];
  return (
    <View style={[styles.badge, { backgroundColor: s.bg }]}>
      <Text style={[styles.badgeText, { color: s.fg }]}>
        {shift.volunteerIds.length}/{shift.capacity} · {s.label}
      </Text>
    </View>
  );
}

export function Tag({ label, tone = 'neutral' }: { label: string; tone?: 'neutral' | 'warning' | 'info' }) {
  const bg = tone === 'warning' ? colors.warningBg : tone === 'info' ? colors.medicineBg : colors.infoBg;
  const fg = tone === 'warning' ? colors.empty : tone === 'info' ? colors.medicine : colors.muted;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{label}</Text>
    </View>
  );
}

const NOTE_STYLE = {
  warning: { bg: colors.warningBg, fg: colors.empty, label: 'Careful' },
  medicine: { bg: colors.medicineBg, fg: colors.medicine, label: 'Medicine' },
  info: { bg: colors.infoBg, fg: colors.muted, label: 'Note' },
} as const;

export function NoteRow({ note }: { note: CatNote }) {
  const s = NOTE_STYLE[note.kind];
  return (
    <View style={[styles.note, { backgroundColor: s.bg }]}>
      <Text style={[styles.noteLabel, { color: s.fg }]}>
        {s.label}
        {note.time ? ` · ${note.time}` : ''}
      </Text>
      <Text style={styles.noteText}>{note.text}</Text>
    </View>
  );
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  accessibilityHint,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  accessibilityHint?: string;
}) {
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.buttonPrimary : styles.buttonSecondary,
        disabled && styles.buttonDisabled,
        pressed && !disabled && { opacity: 0.75 },
      ]}>
      <Text
        style={[
          styles.buttonText,
          { color: primary ? colors.primaryText : colors.primary },
          disabled && { color: colors.muted },
        ]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    padding: space.lg,
    gap: space.sm,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: space.lg,
    marginBottom: space.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: space.sm,
    paddingVertical: 3,
  },
  badgeText: { fontSize: 13, fontWeight: '600' },
  note: { borderRadius: radius.sm, padding: space.md, gap: 2 },
  noteLabel: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  noteText: { fontSize: 15, color: colors.text, lineHeight: 21 },
  button: {
    minHeight: TOUCH,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },
  buttonPrimary: { backgroundColor: colors.primary },
  buttonSecondary: { backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.primary },
  buttonDisabled: { backgroundColor: colors.disabled, borderColor: colors.disabled },
  buttonText: { fontSize: 16, fontWeight: '700' },
});
