import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { QuizQuestion } from '../types';
import { colors, radius, spacing } from '../theme';

// Static sample questions. Replace with model-generated quizzes (from notes/topics) later.
const SAMPLE: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Which organelle is known as the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondrion', 'Ribosome', 'Golgi apparatus'],
    answerIndex: 1,
    explanation: 'Mitochondria produce most of the cell’s ATP through cellular respiration.',
  },
  {
    id: 'q2',
    prompt: 'What is 12 × 8?',
    options: ['86', '92', '96', '108'],
    answerIndex: 2,
    explanation: '12 × 8 = 96.',
  },
  {
    id: 'q3',
    prompt: 'What is the chemical symbol for water?',
    options: ['H2O', 'CO2', 'O2', 'NaCl'],
    answerIndex: 0,
    explanation: 'Water is two hydrogen atoms bonded to one oxygen atom.',
  },
];

export default function QuizScreen() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = SAMPLE[index];

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answerIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= SAMPLE.length) return setDone(true);
    setIndex(index + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.big}>{score} / {SAMPLE.length}</Text>
        <Text style={styles.muted}>Sample quiz complete</Text>
        <Pressable style={styles.btn} onPress={restart}><Text style={styles.btnText}>Try again</Text></Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.lg }}>
      <Text style={styles.badge}>Sample quiz · AI-generated quizzes coming soon</Text>
      <Text style={styles.progress}>Question {index + 1} of {SAMPLE.length}</Text>
      <Text style={styles.prompt}>{q.prompt}</Text>

      {q.options.map((opt, i) => {
        const isAnswer = selected !== null && i === q.answerIndex;
        const isWrong = selected === i && i !== q.answerIndex;
        return (
          <Pressable
            key={opt}
            onPress={() => choose(i)}
            style={[styles.option, isAnswer && styles.correct, isWrong && styles.wrong]}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </Pressable>
        );
      })}

      {selected !== null && (
        <View style={{ marginTop: spacing.lg }}>
          <Text style={styles.explanation}>{q.explanation}</Text>
          <Pressable style={styles.btn} onPress={next}>
            <Text style={styles.btnText}>{index + 1 >= SAMPLE.length ? 'Finish' : 'Next'}</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: 'center', justifyContent: 'center' },
  badge: { color: colors.primary, backgroundColor: colors.primaryLight, alignSelf: 'flex-start', paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.lg, overflow: 'hidden', marginBottom: spacing.lg, fontSize: 12, fontWeight: '600' },
  progress: { color: colors.muted, marginBottom: spacing.sm },
  prompt: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: spacing.lg, lineHeight: 28 },
  option: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.lg, marginBottom: spacing.sm },
  optionText: { fontSize: 16, color: colors.text },
  correct: { borderColor: colors.success, backgroundColor: '#DCFCE7' },
  wrong: { borderColor: colors.danger, backgroundColor: '#FEE2E2' },
  explanation: { color: colors.text, lineHeight: 22, marginBottom: spacing.lg },
  btn: { backgroundColor: colors.primary, paddingVertical: spacing.md, paddingHorizontal: spacing.xl, borderRadius: radius.md, alignItems: 'center', marginTop: spacing.md },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  big: { fontSize: 48, fontWeight: '800', color: colors.text },
  muted: { color: colors.muted, marginBottom: spacing.lg },
});
