import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ShiftCard } from '@/components/shift-card';
import { Button, Card, SectionTitle } from '@/components/ui';
import { colors, space } from '@/constants/theme';
import { isTrainedFor, personById } from '@/data/shelter';
import { useShelter } from '@/state/shelter-store';

/** Screen 3: my shifts and the swap board (replaces swaps lost in the group chat). */
export default function MyShiftsScreen() {
  const { me, shifts, swaps, takeSwap } = useShelter();
  const isCoordinator = me.role === 'coordinator';

  const mine = shifts.filter((s) => s.volunteerIds.includes(me.id));
  const myOfferShiftIds = new Set(swaps.filter((w) => w.fromId === me.id).map((w) => w.shiftId));

  const others = swaps.filter((w) => w.fromId !== me.id);
  const rows = others.map((w) => {
    const shift = shifts.find((s) => s.id === w.shiftId)!;
    const canTake = !isCoordinator && isTrainedFor(me, shift) && !shift.volunteerIds.includes(me.id);
    return { swap: w, shift, canTake };
  });

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      {!isCoordinator && (
        <>
          <SectionTitle>My shifts</SectionTitle>
          {mine.length === 0 ? (
            <Text style={styles.muted}>You have no shifts this week yet.</Text>
          ) : (
            mine.map((s) => <ShiftCard key={s.id} shift={s} me={me} swapOffered={myOfferShiftIds.has(s.id)} />)
          )}
        </>
      )}

      <SectionTitle>Swap board</SectionTitle>
      {rows.length === 0 && <Text style={styles.muted}>No open swap offers.</Text>}
      {rows.map(({ swap, shift, canTake }) => (
        <Card key={swap.id} style={{ marginBottom: space.sm }}>
          <Text style={styles.title}>{shift.title}</Text>
          <Text style={styles.muted}>
            {shift.day} · {shift.start}–{shift.end}
          </Text>
          <Text style={styles.body}>
            {personById(swap.fromId)?.name} can&apos;t make it: “{swap.reason}”
          </Text>
          {isCoordinator ? null : canTake ? (
            <Button title="Take this shift" onPress={() => takeSwap(swap.id)} />
          ) : (
            <View>
              <Text style={styles.muted}>
                {shift.volunteerIds.includes(me.id)
                  ? "You're already on this shift."
                  : 'You are not trained for this task.'}
              </Text>
            </View>
          )}
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.lg, paddingBottom: space.xl * 2 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  body: { fontSize: 15, color: colors.text, lineHeight: 21 },
  muted: { fontSize: 15, color: colors.muted, lineHeight: 21 },
});
