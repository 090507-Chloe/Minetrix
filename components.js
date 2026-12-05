// BUILDING BLOCKS: buttons, chips, steppers and the matrix grid.
import React from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View, Platform } from 'react-native';
import { C, styles } from './styles';
import { fmt, MAXN, resizeM } from './engine';

export function BlockButton({ label, onPress, color = C.dia, textColor = C.shadow }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} accessibilityRole="button"
      style={[styles.blockBtn, { backgroundColor: color }]}>
      <Text style={[styles.blockBtnText, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function Chip({ label, on, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: on }}
      style={[styles.chip, on && styles.chipOn]}>
      <Text style={styles.chipText}>{label}</Text>
    </TouchableOpacity>
  );
}

export function Stepper({ label, value, onChange }) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.stepLabel}>{label}</Text>
      <TouchableOpacity style={styles.stepBtn} accessibilityLabel={`Fewer ${label}`}
        onPress={() => onChange(Math.max(1, value - 1))}>
        <Text style={styles.stepBtnText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.stepVal}>{value}</Text>
      <TouchableOpacity style={styles.stepBtn} accessibilityLabel={`More ${label}`}
        onPress={() => onChange(Math.min(MAXN, value + 1))}>
        <Text style={styles.stepBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

export function MatrixGrid({ matrix, setMatrix, name }) {
  const editable = !!setMatrix;
  const setCell = (r, c, v) => {
    const next = matrix.map((row) => row.slice());
    next[r][c] = v;
    setMatrix(next);
  };
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.grid}>
        {matrix.map((row, r) => (
          <View key={r} style={styles.gridRow}>
            {row.map((v, c) => (
              <View key={c} style={styles.cellSlot}>
                {editable ? (
                  <TextInput
                    style={styles.cellInput}
                    keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'numeric'}
                    value={String(v)}
                    onChangeText={(t) => setCell(r, c, t)}
                    placeholder="0"
                    placeholderTextColor="#999"
                    accessibilityLabel={`${name} row ${r + 1} column ${c + 1}`}
                  />
                ) : (
                  <View style={styles.cellStatic}>
                    <Text style={styles.cellStaticText}>{fmt(v)}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export function MatrixPanel({ name, M, setM }) {
  const r = M.length, c = M[0].length;
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>▦ Matrix {name}  ({r}×{c})</Text>
      <View style={styles.rowWrap}>
        <Stepper label="Rows" value={r} onChange={(n) => setM(resizeM(M, n, c))} />
        <Stepper label="Cols" value={c} onChange={(n) => setM(resizeM(M, r, n))} />
      </View>
      <MatrixGrid matrix={M} setMatrix={setM} name={name} />
    </View>
  );
}

