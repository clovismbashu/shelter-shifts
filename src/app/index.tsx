import { Link, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, SectionList, StyleSheet, Switch, Text, View } from 'react-native';

import { PersonaSwitcher } from '@/components/persona-switcher';
import { ShiftCard } from '@/components/shift-card';
import { Card, SectionTitle } from '@/components/ui';
import { colors, space, TOUCH } from '@/constants/theme';
import { isTrainedFor, staffing, type Shift } from '@/data/shelter';
import { useShelter } from '@/state/shelter-store';

/** Screen 1: the week at a glance. */
export default function WeekScreen() {
  const { me, shifts, swaps } = useShelter();
  const isCoordinator = me.role === 'coordinator';
  const [onlyMine, setOnlyMine] = useState(true); // volunteers: only tasks I'm trained for
  const [onlyGaps, setOnlyGaps] = useState(false); // coordinator: only shifts that need people

  const gaps = shifts.filter((s) => staffing(s) !== 'full');
  const visible = shifts.filter((s) =>
    isCoordinator ? !onlyGaps || staffing(s) !== 'full' : !onlyMine || isTrainedFor(me, s),
  );

  const sections = groupByDay(visible);
  const swapIds = new Set(swaps.filter((w) => w.fromId === me.id).map((w) => w.shiftId));

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Link href="/my-shifts" asChild>
              <Pressable accessibilityRole="link" hitSlop={12} style={styles.headerLink}>
                <Text style={styles.headerLinkText}>{isCoordinator ? 'Swaps' : 'My shifts'}</Text>
              </Pressable>
            </Link>
          ),
        }}
      />
      <SectionList
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.content}
        sections={sections}
        keyExtractor={(s) => s.id}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={{ gap: space.md }}>
            <Text style={styles.viewingAs}>Viewing as</Text>
            <PersonaSwitcher />

            {isCoordinator ? (
              <Card style={gaps.length ? styles.alert : undefined}>
                <Text style={styles.alertTitle}>
                  {gaps.length === 0
                    ? 'Every shift this week is covered'
                    : `${gaps.length} shift${gaps.length > 1 ? 's' : ''} this week need people`}
                </Text>
                <Text style={styles.muted}>
                  {gaps.filter((s) => staffing(s) === 'empty').length} with nobody signed up.
                  Open a shift to see who is trained and free.
                </Text>
                <FilterRow label="Show only shifts that need people" value={onlyGaps} onChange={setOnlyGaps} />
              </Card>
            ) : (
              <FilterRow label="Only tasks I'm trained for" value={onlyMine} onChange={setOnlyMine} />
            )}
          </View>
        }
        renderSectionHeader={({ section }) => <SectionTitle>{section.title}</SectionTitle>}
        renderItem={({ item }) => <ShiftCard shift={item} me={me} swapOffered={swapIds.has(item.id)} />}
        ListEmptyComponent={<Text style={[styles.muted, { marginTop: space.xl }]}>No shifts match.</Text>}
      />
    </>
  );
}

function FilterRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={styles.filter}>
      <Text style={styles.filterLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={label}
        trackColor={{ true: colors.primary, false: colors.disabled }}
      />
    </View>
  );
}

function groupByDay(shifts: Shift[]) {
  const map = new Map<string, Shift[]>();
  for (const s of shifts) map.set(s.day, [...(map.get(s.day) ?? []), s]);
  return [...map].map(([title, data]) => ({ title, data }));
}

const styles = StyleSheet.create({
  content: { padding: space.lg, paddingBottom: space.xl * 2 },
  viewingAs: { fontSize: 13, color: colors.muted, fontWeight: '600' },
  headerLink: { minHeight: TOUCH, justifyContent: 'center', paddingHorizontal: space.sm },
  headerLinkText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  alert: { borderColor: colors.empty, backgroundColor: colors.emptyBg },
  alertTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  filter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: TOUCH },
  filterLabel: { fontSize: 15, color: colors.text, flex: 1 },
});
