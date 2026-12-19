import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useChat } from '../context/ChatContext';
import { chatService } from '../services/ai';
import { colors, radius, spacing } from '../theme';

export default function SettingsScreen() {
  const { clear } = useChat();

  const confirmClear = () =>
    Alert.alert('Clear chat history?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clear },
    ]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>AI engine</Text>
        <Text style={styles.value}>{chatService.name}</Text>
        <Text style={[styles.status, { color: chatService.isModelConnected ? colors.success : colors.muted }]}>
          {chatService.isModelConnected ? 'Connected' : 'Not connected'}
        </Text>
      </View>

      <Pressable style={styles.card} onPress={confirmClear}>
        <Text style={[styles.value, { color: colors.danger }]}>Clear chat history</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.label}>About</Text>
        <Text style={styles.value}>StudyBuddy v0.1.0 (framework build)</Text>
        <Text style={styles.muted}>Answers may contain mistakes. Verify important facts with your teacher or textbook.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing.lg, gap: spacing.md },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.lg, borderWidth: 1, borderColor: colors.border },
  label: { color: colors.muted, fontSize: 13, marginBottom: spacing.xs },
  value: { color: colors.text, fontSize: 16, fontWeight: '600' },
  status: { marginTop: spacing.xs, fontWeight: '600' },
  muted: { color: colors.muted, marginTop: spacing.sm, lineHeight: 20 },
});
