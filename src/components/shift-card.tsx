import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { StaffingBadge, Tag } from '@/components/ui';
import { colors, radius, space } from '@/constants/theme';
import { SKILL_LABEL, catById, isTrainedFor, type Person, type Shift } from '@/data/shelter';

export function ShiftCard({ shift, me, swapOffered }: { shift: Shift; me: Person; swapOffered?: boolean }) {
  const mine = shift.volunteerIds.includes(me.id);
  const locked = me.role !== 'coordinator' && !isTrainedFor(me, shift);
  const warnings = shift.catIds
    .flatMap((id) => catById(id)?.notes ?? [])
    .filter((n) => n.kind !== 'info').length;

  return (
    <Link href={{ pathname: '/shift/[id]', params: { id: shift.id } }} asChild>
      <Pressable
        accessibilityRole="link"
        style={({ pressed }) => [styles.card, mine && styles.mine, pressed && { opacity: 0.7 }]}>
        <View style={styles.row}>
          <Text style={styles.time}>
            {shift.start}–{shift.end}
          </Text>
          <StaffingBadge shift={shift} />
        </View>
        <Text style={styles.title}>{shift.title}</Text>
        <View style={styles.tags}>
          <Tag label={SKILL_LABEL[shift.task]} />
          {mine && <Tag label={swapOffered ? 'You · swap offered' : "You're on this"} tone="info" />}
          {locked && <Tag label={`Needs ${SKILL_LABEL[shift.task].toLowerCase()} training`} tone="warning" />}
          {warnings > 0 && <Tag label={`${warnings} cat note${warnings > 1 ? 's' : ''}`} tone="warning" />}
        </View>
      </Pressable>
    </Link>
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
    marginBottom: space.sm,
  },
  mine: { borderColor: colors.medicine, borderWidth: 1.5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { fontSize: 15, fontWeight: '600', color: colors.muted, fontVariant: ['tabular-nums'] },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
});
