// CONTENT: lesson text, operation list, and the example for each operation.

const LESSONS = [
  { t: 'What is a matrix?', op: null,
    p: ['A matrix is a rectangle of numbers arranged in rows (going across) and columns (going down). In Minetrix, every number sits in its own block.',
        'The size of a matrix is written rows × columns. A matrix with 2 rows and 3 columns is a 2×3 matrix.',
        'The block in row i and column j is written a(i,j). In [[1, 2, 3], [4, 5, 6]], the block in row 2, column 3 is 6.'],
    rule: 'Size = rows × columns. Always count rows first.',
    ex: ['[[1, 2, 3], [4, 5, 6]] is a 2×3 matrix.', 'Row 1 is [1, 2, 3]. Column 2 is [2, 5]. a(2,3) = 6.'],
    warn: 'A 2×3 matrix and a 3×2 matrix are different sizes, even though they hold the same number of blocks.' },
  { t: 'Matrix addition', op: 'add',
    p: ['To add two matrices, add the blocks that sit in the same position. This only works when both matrices have exactly the same size, because every block needs a partner.',
        'Addition is commutative: A + B gives the same result as B + A.'],
    rule: 'Same size required. c(i,j) = a(i,j) + b(i,j).',
    ex: ['A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]]', 'Block (1,1): 1 + 5 = 6', 'Block (1,2): 2 + 6 = 8', 'Block (2,1): 3 + 7 = 10', 'Block (2,2): 4 + 8 = 12', 'A + B = [[6, 8], [10, 12]]'],
    warn: 'A 2×3 matrix and a 3×2 matrix cannot be added. The sizes must match.' },
  { t: 'Matrix subtraction', op: 'sub',
    p: ['Subtraction works like addition: use matching blocks and the same size rule. Subtract each block of B from the block of A in the same position.',
        'You can also think of A − B as adding the negative of B.'],
    rule: 'Same size required. c(i,j) = a(i,j) − b(i,j).',
    ex: ['A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]]', 'Block (1,1): 1 − 5 = −4', 'Block (1,2): 2 − 6 = −4', 'Block (2,1): 3 − 7 = −4', 'Block (2,2): 4 − 8 = −4', 'A − B = [[−4, −4], [−4, −4]]'],
    warn: 'Order matters. B − A = [[4, 4], [4, 4]], which is the negative of A − B.' },
  { t: 'Scalar multiplication', op: 'scalar',
    p: ['A scalar is just a single number. To multiply a matrix by a scalar k, multiply every block of the matrix by k.',
        'The size does not change. Multiplying by 0 gives a zero matrix, and a negative k flips the sign of every block.'],
    rule: 'Any size works. c(i,j) = k × a(i,j).',
    ex: ['k = 3 and A = [[1, 2], [3, 4]]', 'Block (1,1): 3 × 1 = 3', 'Block (1,2): 3 × 2 = 6', 'Block (2,1): 3 × 3 = 9', 'Block (2,2): 3 × 4 = 12', '3A = [[3, 6], [9, 12]]'],
    warn: 'Multiply every block, not only the first one.' },
  { t: 'Matrix multiplication', op: 'mul',
    p: ['Multiplying two matrices is different from the other operations. To find block (i,j) of the answer, take row i of A and column j of B, multiply the pairs in order, and add the products.',
        'For this to work, the number of columns of A must equal the number of rows of B. If A is m×n and B is n×p, the answer AB is m×p.'],
    rule: 'Columns of A = rows of B. Result size = rows of A × columns of B.',
    ex: ['A = [[1, 2, 3], [4, 5, 6]] (2×3) and B = [[7, 8], [9, 10], [11, 12]] (3×2)', 'Columns of A (3) = rows of B (3), so AB is 2×2.',
         'Block (1,1): 1×7 + 2×9 + 3×11 = 7 + 18 + 33 = 58', 'Block (1,2): 1×8 + 2×10 + 3×12 = 8 + 20 + 36 = 64',
         'Block (2,1): 4×7 + 5×9 + 6×11 = 28 + 45 + 66 = 139', 'Block (2,2): 4×8 + 5×10 + 6×12 = 32 + 50 + 72 = 154',
         'AB = [[58, 64], [139, 154]]'],
    warn: 'Do not multiply matching blocks like in addition. Also, AB is usually not equal to BA, and BA may not even exist.' },
];

const OPS = [
  { key: 'add', label: 'ADD +', title: 'Matrix Addition (A + B)', rule: 'Both matrices must have the same size.', two: true },
  { key: 'sub', label: 'SUB −', title: 'Matrix Subtraction (A − B)', rule: 'Both matrices must have the same size. Order matters.', two: true },
  { key: 'scalar', label: 'SCALAR ×', title: 'Scalar Multiplication (k × A)', rule: 'Every block of A is multiplied by k.', two: false },
  { key: 'mul', label: 'MULT ×', title: 'Matrix Multiplication (A × B)', rule: 'Columns of A must equal rows of B.', two: true },
];
const EXAMPLES = {
  add: { A: [[1, 2], [3, 4]], B: [[5, 6], [7, 8]] },
  sub: { A: [[1, 2], [3, 4]], B: [[5, 6], [7, 8]] },
  scalar: { A: [[1, 2], [3, 4]], k: '3' },
  mul: { A: [[1, 2, 3], [4, 5, 6]], B: [[7, 8], [9, 10], [11, 12]] },
};


export { LESSONS, OPS, EXAMPLES };
