import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Message } from '../types';
import { colors, radius, spacing } from '../theme';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  return (
    <View style={[styles.row, isUser ? styles.rowUser : styles.rowBot]}>
      <View style={[styles.bubble, isUser ? styles.user : styles.bot]}>
        <Text style={[styles.text, isUser && { color: '#fff' }]}>{message.text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.lg, marginVertical: spacing.xs, flexDirection: 'row' },
  rowUser: { justifyContent: 'flex-end' },
  rowBot: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '82%', padding: spacing.md, borderRadius: radius.md },
  user: { backgroundColor: colors.userBubble, borderBottomRightRadius: 4 },
  bot: { backgroundColor: colors.botBubble, borderBottomLeftRadius: 4 },
  text: { fontSize: 16, lineHeight: 22, color: colors.text },
});
