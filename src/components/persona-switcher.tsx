import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, radius, space, TOUCH } from '@/constants/theme';
import { PEOPLE } from '@/data/shelter';
import { useShelter } from '@/state/shelter-store';

/**
 * Demo-only: there is no login, so this lets you test the app as each persona.
 */
export function PersonaSwitcher() {
  const { me, setMe } = useShelter();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {PEOPLE.map((p) => {
        const active = p.id === me.id;
        return (
          <Pressable
            key={p.id}
            onPress={() => setMe(p.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={`View as ${p.name}, ${p.blurb}`}
            style={[styles.chip, active && styles.chipActive]}>
            <Text style={[styles.name, active && styles.textActive]}>{p.name}</Text>
            <Text style={[styles.blurb, active && styles.textActive]}>{p.blurb}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: space.sm, paddingVertical: space.xs },
  chip: {
    minHeight: TOUCH,
    justifyContent: 'center',
    paddingHorizontal: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.text, borderColor: colors.text },
  name: { fontSize: 15, fontWeight: '700', color: colors.text },
  blurb: { fontSize: 12, color: colors.muted },
  textActive: { color: '#FFFFFF' },
});
