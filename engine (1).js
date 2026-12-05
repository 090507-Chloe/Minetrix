// MATH: the four operations, the step-by-step text, and input checking.
// No screens or buttons in this file.

const fmt = (n) => {
  const s = String(+n.toFixed(6));
  return (s === '-0' ? '0' : s).replace('-', '−');
};
const par = (n) => (n < 0 ? `(${fmt(n)})` : fmt(n));
const dim = (M) => `${M.length}×${M[0].length}`;

function combine(A, B, sign) {
  const word = sign === '+' ? 'add' : 'subtract';
  if (A.length !== B.length || A[0].length !== B[0].length) {
    return { error: `Can't ${word} a ${dim(A)} matrix and a ${dim(B)} matrix. Both matrices must have the same number of rows and columns.` };
  }
  const result = [], steps = [];
  A.forEach((row, i) => {
    result.push([]);
    row.forEach((a, j) => {
      const b = B[i][j], v = sign === '+' ? a + b : a - b;
      result[i].push(v);
      steps.push(`C(${i + 1},${j + 1}) = ${fmt(a)} ${sign === '+' ? '+' : '−'} ${par(b)} = ${fmt(v)}`);
    });
  });
  return {
    result, steps,
    intro: [`Size check: A is ${dim(A)} and B is ${dim(B)}. The sizes match, so the answer is ${dim(A)}.`,
            `Rule: ${word} the blocks in the same position.`],
  };
}

function scale(k, A) {
  const result = [], steps = [];
  A.forEach((row, i) => {
    result.push([]);
    row.forEach((a, j) => {
      const v = k * a;
      result[i].push(v);
      steps.push(`C(${i + 1},${j + 1}) = ${par(k)} × ${par(a)} = ${fmt(v)}`);
    });
  });
  return { result, steps, intro: [`Rule: multiply every block of A by k = ${fmt(k)}. The size stays ${dim(A)}.`] };
}

function multiply(A, B) {
  const n = A[0].length;
  if (n !== B.length) {
    return { error: `Can't multiply a ${dim(A)} matrix by a ${dim(B)} matrix. A has ${n} column${n > 1 ? 's' : ''} but B has ${B.length} row${B.length > 1 ? 's' : ''}. The columns of A must equal the rows of B.` };
  }
  const result = [], steps = [];
  for (let i = 0; i < A.length; i++) {
    result.push([]);
    for (let j = 0; j < B[0].length; j++) {
      let v = 0;
      const terms = [], prods = [];
      for (let m = 0; m < n; m++) {
        const x = A[i][m] * B[m][j];
        v += x;
        terms.push(`${par(A[i][m])}×${par(B[m][j])}`);
        prods.push(fmt(x));
      }
      result[i].push(v);
      steps.push(`C(${i + 1},${j + 1}) = ${terms.join(' + ')}${n > 1 ? ` = ${prods.join(' + ')}` : ''} = ${fmt(v)}`);
    }
  }
  return {
    result, steps,
    intro: [`Size check: A is ${dim(A)} and B is ${dim(B)}. The columns of A (${n}) equal the rows of B (${B.length}), so AB is ${A.length}×${B[0].length}.`,
            'Rule: each block is a row of A times a column of B. Multiply the pairs, then add them.'],
  };
}

const MAXN = 6;
const blank = (r, c) => Array.from({ length: r }, () => Array(c).fill(''));
const resizeM = (M, r, c) =>
  Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => (M[i] && M[i][j]) || ''));
const toStr = (M) => M.map((row) => row.map(String));
const readM = (M, name) => {
  const out = [];
  for (let i = 0; i < M.length; i++) {
    out.push([]);
    for (let j = 0; j < M[0].length; j++) {
      const t = String(M[i][j]).trim();
      if (t === '' || isNaN(+t)) {
        return { error: `Matrix ${name}, row ${i + 1}, column ${j + 1} is empty or not a number. Fill every block with a number.` };
      }
      out[i].push(+t);
    }
  }
  return { M: out };
};


export { fmt, combine, scale, multiply, MAXN, blank, resizeM, toStr, readM };
