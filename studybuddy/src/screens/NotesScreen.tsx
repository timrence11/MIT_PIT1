import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { KEYS, loadJSON, saveJSON } from '../services/storage';
import { Note } from '../types';
import { colors, radius, spacing } from '../theme';

export default function NotesScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadJSON<Note[]>(KEYS.notes, []).then((n) => {
      setNotes(n);
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (ready) saveJSON(KEYS.notes, notes);
  }, [notes, ready]);

  const openEditor = (note?: Note) => {
    setEditing(note ?? null);
    setTitle(note?.title ?? '');
    setBody(note?.body ?? '');
    setOpen(true);
  };

  const save = () => {
    if (!title.trim() && !body.trim()) return setOpen(false);
    const now = Date.now();
    if (editing) {
      setNotes((p) => p.map((n) => (n.id === editing.id ? { ...n, title, body, updatedAt: now } : n)));
    } else {
      setNotes((p) => [{ id: String(now), title: title.trim() || 'Untitled', body, updatedAt: now }, ...p]);
    }
    setOpen(false);
  };

  const remove = (note: Note) =>
    Alert.alert('Delete note?', note.title, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setNotes((p) => p.filter((n) => n.id !== note.id)) },
    ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        keyExtractor={(n) => n.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Tap + to add your class notes. StudyBuddy will be able to use them for answers and quizzes.</Text>
        }
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => openEditor(item)} onLongPress={() => remove(item)}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardBody} numberOfLines={3}>{item.body}</Text>
          </Pressable>
        )}
      />

      <Pressable style={styles.fab} onPress={() => openEditor()} accessibilityLabel="Add note">
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={styles.modal}>
          <TextInput style={styles.titleInput} placeholder="Title" value={title} onChangeText={setTitle} />
          <TextInput
            style={styles.bodyInput}
            placeholder="Write or paste your notes…"
            value={body}
            onChangeText={setBody}
            multiline
            textAlignVertical="top"
          />
          <View style={styles.modalActions}>
            <Pressable onPress={() => setOpen(false)}><Text style={styles.cancel}>Cancel</Text></Pressable>
            <Pressable style={styles.saveBtn} onPress={save}><Text style={styles.saveText}>Save</Text></Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 60, lineHeight: 22 },
  card: { backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  cardTitle: { fontSize: 17, fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  cardBody: { color: colors.muted, lineHeight: 20 },
  fab: {
    position: 'absolute', right: spacing.xl, bottom: spacing.xl, width: 58, height: 58,
    borderRadius: 29, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', elevation: 4,
  },
  modal: { flex: 1, padding: spacing.lg, paddingTop: 60, backgroundColor: colors.card },
  titleInput: { fontSize: 22, fontWeight: '700', paddingVertical: spacing.sm, color: colors.text },
  bodyInput: { flex: 1, fontSize: 16, lineHeight: 24, color: colors.text },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.lg },
  cancel: { color: colors.muted, fontSize: 16 },
  saveBtn: { backgroundColor: colors.primary, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.md },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
