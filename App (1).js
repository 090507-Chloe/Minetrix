// BEHAVIOR: which screen is showing and what happens when you tap.
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, Text, TextInput, View, Platform } from 'react-native';
import { C, styles } from './src/styles';
import { combine, scale, multiply, blank, toStr, readM } from './src/engine';
import { LESSONS, OPS, EXAMPLES } from './src/lessons';
import { BlockButton, Chip, MatrixGrid, MatrixPanel } from './src/components';

export default function App() {
  const [tab, setTab] = useState('calc');
  const [op, setOp] = useState('add');
  const [A, setA] = useState(blank(2, 2));
  const [B, setB] = useState(blank(2, 2));
  const [scalar, setScalar] = useState('2');
  const [out, setOut] = useState(null);
  const [lesson, setLesson] = useState(null);

  const cur = OPS.find((o) => o.key === op);

  const pickOp = (k) => { setOp(k); setOut(null); };

  const tryOp = (k) => {
    const e = EXAMPLES[k];
    setOp(k); setA(toStr(e.A)); if (e.B) setB(toStr(e.B)); if (e.k) setScalar(e.k);
    setOut(null); setTab('calc');
  };

  const compute = () => {
    const a = readM(A, 'A');
    if (a.error) return setOut({ error: a.error });
    if (op === 'scalar') {
      const t = scalar.trim();
      if (t === '' || isNaN(+t)) return setOut({ error: 'Scalar k is empty. Enter a number.' });
      return setOut(scale(+t, a.M));
    }
    const b = readM(B, 'B');
    if (b.error) return setOut({ error: b.error });
    setOut(op === 'add' ? combine(a.M, b.M, '+') : op === 'sub' ? combine(a.M, b.M, '-') : multiply(a.M, b.M));
  };

  const calculator = (
    <>
      <Text style={styles.section}>CRAFTING RECIPE</Text>
      <View style={styles.rowWrap}>
        {OPS.map((o) => <Chip key={o.key} label={o.label} on={op === o.key} onPress={() => pickOp(o.key)} />)}
      </View>
      <Text style={styles.rule}>{cur.title}. {cur.rule}</Text>

      <MatrixPanel name="A" M={A} setM={setA} />
      {cur.two && <MatrixPanel name="B" M={B} setM={setB} />}
      {op === 'scalar' && (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>✦ Scalar k</Text>
          <TextInput style={[styles.cellInput, styles.scalarInput]}
            keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'numeric'}
            value={scalar} onChangeText={setScalar} accessibilityLabel="Scalar k" />
        </View>
      )}

      <BlockButton label="⛏  CRAFT RESULT" color={C.grass} textColor="#fff" onPress={compute} />
      <View style={styles.rowWrap}>
        <View style={styles.half}><BlockButton label="EXAMPLE" color={C.plank} onPress={() => tryOp(op)} /></View>
        <View style={styles.half}>
          <BlockButton label="CLEAR" color={C.stone} onPress={() => { setA(blank(A.length, A[0].length)); setB(blank(B.length, B[0].length)); setOut(null); }} />
        </View>
      </View>

      {out && out.error && (
        <View style={styles.errorBox} accessibilityRole="alert">
          <Text style={styles.errorText}>{out.error}</Text>
        </View>
      )}

      {out && out.result && (
        <>
          <View style={[styles.panel, styles.resultPanel]}>
            <Text style={styles.panelTitle}>✔ Result ({out.result.length}×{out.result[0].length})</Text>
            <MatrixGrid matrix={out.result} />
          </View>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>⛏ How each block was mined</Text>
            {out.intro.map((t, i) => <Text key={i} style={styles.stepText}>{t}</Text>)}
            {out.steps.map((s, i) => <Text key={i} style={styles.stepLine}>{i + 1}. {s}</Text>)}
          </View>
        </>
      )}
    </>
  );

  const learn = lesson === null ? (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Lessons</Text>
      <Text style={styles.stepText}>Short lessons on the four matrix operations. Read one, then try it in the calculator.</Text>
      {LESSONS.map((L, i) => (
        <BlockButton key={i} label={`${i + 1}. ${L.t}`} color={C.plank} onPress={() => setLesson(i)} />
      ))}
    </View>
  ) : (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>{LESSONS[lesson].t}</Text>
      {LESSONS[lesson].p.map((t, i) => <Text key={i} style={styles.stepText}>{t}</Text>)}
      <View style={styles.box}><Text style={styles.boxText}>Rule: {LESSONS[lesson].rule}</Text></View>
      <View style={styles.box}>
        <Text style={styles.boxHead}>Example</Text>
        {LESSONS[lesson].ex.map((t, i) => <Text key={i} style={styles.boxText}>{t}</Text>)}
      </View>
      <Text style={styles.stepText}>Watch out: {LESSONS[lesson].warn}</Text>
      {LESSONS[lesson].op && (
        <BlockButton label="TRY IT IN THE CALCULATOR" color={C.grass} textColor="#fff" onPress={() => tryOp(LESSONS[lesson].op)} />
      )}
      <View style={styles.rowWrap}>
        <View style={styles.third}><BlockButton label="ALL" color={C.stone} onPress={() => setLesson(null)} /></View>
        {lesson > 0 && <View style={styles.third}><BlockButton label="PREV" color={C.plank} onPress={() => setLesson(lesson - 1)} /></View>}
        {lesson < LESSONS.length - 1 && <View style={styles.third}><BlockButton label="NEXT" color={C.dia} onPress={() => setLesson(lesson + 1)} /></View>}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.titlePlaque}>
          <Text style={styles.title}>MINETRIX</Text>
          <Text style={styles.subtitle}>Addition, Subtraction,{'\n'}Scalar & Multiplication</Text>
        </View>

        <View style={styles.rowWrap}>
          <Chip label="CALCULATOR" on={tab === 'calc'} onPress={() => setTab('calc')} />
          <Chip label="LESSONS" on={tab === 'learn'} onPress={() => { setTab('learn'); setLesson(null); }} />
        </View>

        {tab === 'calc' ? calculator : learn}

        <Text style={styles.footer}>Built with Expo · Steve approved</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

