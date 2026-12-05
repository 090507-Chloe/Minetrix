// DESIGN: colors, fonts and every style. Change the look here, nothing else.
import { StyleSheet, Platform } from 'react-native';

export const C = {
  grass: '#5BA52E', grassD: '#3F7A1F', dirt: '#8B5A2B', dirtD: '#3a2a1b',
  stone: '#7D7D7D', cobble: '#6E6E6E', plank: '#B98A52', woodEdg: '#6B4A2B',
  gold: '#F2C94C', dia: '#4FE0D0', redstone: '#C0392B', text: '#EEEEEE', shadow: '#1E1E1E',
};
export const MONO = Platform.select({ ios: 'Courier', android: 'monospace', default: 'monospace' });

const CELL = 46;
export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.dirtD },
  scroll: { padding: 14, paddingBottom: 48 },
  titlePlaque: { backgroundColor: C.grass, borderWidth: 4, borderColor: C.grassD, borderBottomWidth: 10, padding: 12, marginBottom: 12 },
  title: { fontFamily: MONO, fontWeight: '700', fontSize: 30, letterSpacing: 2, color: '#fff' },
  subtitle: { fontFamily: MONO, fontWeight: '700', fontSize: 13, color: '#EAF5D8', marginTop: 2 },
  section: { fontFamily: MONO, fontWeight: '700', color: C.gold, marginTop: 14, marginBottom: 6, fontSize: 13 },
  rule: { fontFamily: MONO, color: C.text, fontSize: 13, marginTop: 8, lineHeight: 19 },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginBottom: 4 },
  chip: { backgroundColor: C.plank, borderWidth: 3, borderColor: C.woodEdg, paddingVertical: 10, paddingHorizontal: 12, marginRight: 8, marginBottom: 8 },
  chipOn: { backgroundColor: C.dia },
  chipText: { fontFamily: MONO, fontWeight: '700', color: C.shadow, fontSize: 13 },
  panel: { backgroundColor: C.cobble, borderWidth: 3, borderColor: C.shadow, padding: 12, marginTop: 12 },
  panelTitle: { fontFamily: MONO, fontWeight: '700', color: '#fff', fontSize: 16, marginBottom: 10 },
  resultPanel: { borderColor: C.dia },
  stepper: { flexDirection: 'row', alignItems: 'center', marginRight: 16, marginBottom: 10 },
  stepLabel: { fontFamily: MONO, color: C.text, fontSize: 13, marginRight: 6 },
  stepBtn: { width: 36, height: 36, backgroundColor: C.stone, borderWidth: 3, borderColor: C.shadow, alignItems: 'center', justifyContent: 'center' },
  stepBtnText: { fontFamily: MONO, fontWeight: '700', fontSize: 18, color: '#fff' },
  stepVal: { fontFamily: MONO, fontWeight: '700', color: '#fff', fontSize: 16, width: 28, textAlign: 'center' },
  grid: { paddingBottom: 4 },
  gridRow: { flexDirection: 'row' },
  cellSlot: { margin: 2 },
  cellInput: { width: CELL, height: CELL, backgroundColor: '#fff', borderWidth: 3, borderColor: C.shadow, color: '#111', textAlign: 'center', fontFamily: MONO, fontWeight: '700', fontSize: 16, padding: 0 },
  scalarInput: { width: 90 },
  cellStatic: { width: CELL, height: CELL, backgroundColor: C.shadow, borderWidth: 3, borderColor: '#000', alignItems: 'center', justifyContent: 'center' },
  cellStaticText: { fontFamily: MONO, fontWeight: '700', color: C.dia, fontSize: 16 },
  blockBtn: { borderWidth: 3, borderColor: C.shadow, borderBottomWidth: 7, paddingVertical: 12, alignItems: 'center', marginTop: 10 },
  blockBtnText: { fontFamily: MONO, fontWeight: '700', fontSize: 15 },
  half: { flex: 1, marginRight: 8 },
  third: { flex: 1, marginRight: 8 },
  errorBox: { backgroundColor: '#FBE3DF', borderWidth: 3, borderColor: C.redstone, padding: 10, marginTop: 12 },
  errorText: { fontFamily: MONO, fontWeight: '700', color: '#111', fontSize: 14, lineHeight: 20 },
  stepText: { fontFamily: MONO, color: C.text, fontSize: 14, lineHeight: 22, marginBottom: 8 },
  stepLine: { fontFamily: MONO, color: '#fff', fontSize: 13, lineHeight: 22 },
  box: { backgroundColor: '#fff', borderWidth: 3, borderColor: C.shadow, padding: 10, marginBottom: 10 },
  boxHead: { fontFamily: MONO, fontWeight: '700', color: '#111', fontSize: 14, marginBottom: 6 },
  boxText: { fontFamily: MONO, fontWeight: '700', color: '#111', fontSize: 13, lineHeight: 21 },
  footer: { fontFamily: MONO, color: '#AAA', textAlign: 'center', marginTop: 24, fontSize: 12 },
});

