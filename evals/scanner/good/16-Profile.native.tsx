import { Pressable, StyleSheet, Text, View } from "react-native"

export function ProfileRow({ name, onPress }: { name: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${name}`} onPress={onPress} style={styles.row}>
      <Text style={styles.name}>{name}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: { minHeight: 48, paddingHorizontal: 16, justifyContent: "center", borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#d5d9d6" },
  name: { fontSize: 16, lineHeight: 24 },
})
