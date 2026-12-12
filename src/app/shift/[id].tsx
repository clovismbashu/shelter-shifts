import * as Linking from 'expo-linking';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button, Card, NoteRow, SectionTitle, StaffingBadge } from '@/components/ui';
import { colors, radius, space, TOUCH } from '@/constants/theme';
import { PEOPLE, SKILL_LABEL, catById, personById, type Shift } from '@/data/shelter';
import { useShelter } from '@/state/shelter-store';

/** Screen 2: everything needed for one shift — sign up, swap, cat notes, vet trip. */
export default function ShiftScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { me, getShift } = useShelter();
  const shift = getShift(id);

  if (!shift) {
    return (
      <View style={styles.content}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text>This shift does not exist.</Text>
      </View>
    );
  }

  const people = shift.volunteerIds.map(personById).filter((p) => p !== undefined);
  const cats = shift.catIds.map(catById).filter((c) => c !== undefined);

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: shift.title }} />

      <Card>
        <Text style={styles.when}>
          {shift.day} · {shift.start}–{shift.end}
        </Text>
        <Text style={styles.muted}>Task: {SKILL_LABEL[shift.task]}</Text>
        <StaffingBadge shift={shift} />
        <Text style={styles.muted}>
          {people.length ? `On this shift: ${people.map((p) => p.name).join(', ')}` : 'Nobody has signed up yet.'}
        </Text>
      </Card>

      {me.role === 'coordinator' ? <WhoCanCover shift={shift} /> : <SignUpPanel shift={shift} />}

      {shift.vetTrip && <VetTripCard shift={shift} />}

      {cats.length > 0 && (
        <>
          <SectionTitle>Cats on this shift</SectionTitle>
          {cats.map((cat) => (
            <Card key={cat.id} style={{ marginBottom: space.sm }}>
              <Text style={styles.catName}>
                {cat.name} <Text style={styles.muted}>· {cat.room}</Text>
              </Text>
              {cat.notes.map((n, i) => (
                <NoteRow key={i} note={n} />
              ))}
            </Card>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const NOT_TRAINED_TEXT = (shift: Shift) =>
  `This shift needs ${SKILL_LABEL[shift.task].toLowerCase()} training. Ask Sanna about the next training session.`;

function SignUpPanel({ shift }: { shift: Shift }) {
  const { me, swaps, checkSignUp, signUp, offerSwap, withdrawSwap } = useShelter();
  const [reason, setReason] = useState('');
  const [justJoined, setJustJoined] = useState(false);
  const status = checkSignUp(shift);
  const myOffer = swaps.find((w) => w.shiftId === shift.id && w.fromId === me.id);

  if (status === 'already') {
    return (
      <>
        <SectionTitle>Your shift</SectionTitle>
        <Card>
          <Text style={styles.ok}>{justJoined ? "You're signed up. Thank you!" : "You're on this shift."}</Text>
          {myOffer ? (
            <>
              <Text style={styles.muted}>
                You offered this shift for a swap. You stay on it until someone takes it, so the cats are never left
                alone.
              </Text>
              <Button title="Withdraw swap offer" variant="secondary" onPress={() => withdrawSwap(myOffer.id)} />
            </>
          ) : (
            <>
              <Text style={styles.muted}>Can&apos;t make it? Offer the shift to trained volunteers.</Text>
              <TextInput
                value={reason}
                onChangeText={setReason}
                placeholder="Reason (optional)"
                placeholderTextColor={colors.muted}
                style={styles.input}
                accessibilityLabel="Reason for swap, optional"
              />
              <Button title="Offer a swap" variant="secondary" onPress={() => offerSwap(shift.id, reason)} />
            </>
          )}
        </Card>
      </>
    );
  }

  const message =
    status === 'not-trained' ? NOT_TRAINED_TEXT(shift) : status === 'full' ? 'This shift is full.' : null;

  return (
    <>
      <SectionTitle>Join</SectionTitle>
      <Card>
        {message && <Text style={styles.muted}>{message}</Text>}
        <Button
          title={status === 'ok' ? 'Sign up for this shift' : status === 'full' ? 'Shift full' : 'Training needed'}
          disabled={status !== 'ok'}
          onPress={() => setJustJoined(signUp(shift.id) === 'ok')}
        />
      </Card>
    </>
  );
}

/** Coordinator view: trained people who are not on this shift, one tap to call. */
function WhoCanCover({ shift }: { shift: Shift }) {
  const free = PEOPLE.filter(
    (p) => p.role !== 'coordinator' && p.skills.includes(shift.task) && !shift.volunteerIds.includes(p.id),
  );
  if (shift.volunteerIds.length >= shift.capacity) return null;
  return (
    <>
      <SectionTitle>Trained and not on this shift</SectionTitle>
      <Card>
        {free.length === 0 && <Text style={styles.muted}>Nobody else is trained for this task.</Text>}
        {free.map((p) => (
          <View key={p.id} style={styles.personRow}>
            <Text style={styles.personName}>
              {p.name} <Text style={styles.muted}>· {p.blurb}</Text>
            </Text>
            <Button title="Call" variant="secondary" onPress={() => Linking.openURL(`tel:${p.phone}`)} />
          </View>
        ))}
      </Card>
    </>
  );
}

function VetTripCard({ shift }: { shift: Shift }) {
  const trip = shift.vetTrip!;
  const cat = catById(trip.catId);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trip.address)}`;
  return (
    <>
      <SectionTitle>Vet trip</SectionTitle>
      <Card>
        <Row label="Cat" value={cat?.name ?? '—'} />
        <Row label="Appointment" value={`${shift.day}, ${trip.appointment}`} />
        <Row label="Clinic" value={trip.clinic} />
        <Row label="Address" value={trip.address} />
        <Row label="Carrier" value={trip.carrier} />
        <View style={styles.buttons}>
          <View style={{ flex: 1 }}>
            <Button title="Open in maps" onPress={() => Linking.openURL(mapsUrl)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button title="Call clinic" variant="secondary" onPress={() => Linking.openURL(`tel:${trip.phone}`)} />
          </View>
        </View>
      </Card>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: space.lg, paddingBottom: space.xl * 2 },
  when: { fontSize: 18, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted, fontSize: 15, lineHeight: 21, fontWeight: '400' },
  ok: { color: colors.full, fontSize: 16, fontWeight: '700' },
  catName: { fontSize: 18, fontWeight: '700', color: colors.text },
  input: {
    minHeight: TOUCH,
    borderWidth: 1,
    borderColor: colors.control,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    fontSize: 16,
    color: colors.text,
  },
  personRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  personName: { fontSize: 16, fontWeight: '600', color: colors.text, flex: 1 },
  row: { flexDirection: 'row', gap: space.md },
  rowLabel: { width: 100, color: colors.muted, fontSize: 15 },
  rowValue: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '600' },
  buttons: { flexDirection: 'row', gap: space.sm, marginTop: space.sm },
});
