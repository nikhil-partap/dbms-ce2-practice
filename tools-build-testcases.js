// Adds 6 test cases (1 visible + 5 hidden) to every runnable question in topics/22-testpad.js.
// A test case = a change to the table data (mut) and, for procedures/functions/views, the statements that use the object (check).
// Expected outputs are captured by running the model solution on real MySQL (paiza.io), never typed by hand.
// Usage: node tools-build-testcases.js   (run inside the repo folder)
const fs = require('fs');
const FILE = __dirname + '/topics/22-testpad.js';
global.window = {};
require(FILE);
const TP = window.TESTPAD;

// Data changes per table set. The first one is always empty: test case 1 is the data shown in the question.
const MUT = {
  clubs: [
    '',
    "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
    "DELETE FROM Music_Club;",
    "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
    "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
    "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
  ],
  product: [
    '',
    "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
    "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
    "DELETE FROM Product WHERE category = 'Stationery';",
    "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
    "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
  ],
  result: [
    '',
    "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
    "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
    "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
    "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
    "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
  ],
  bank: [
    '',
    "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
    "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
    "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
    "UPDATE Account SET balance = balance + 10000;",
    "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
  ],
  shop: [
    '',
    "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
    "UPDATE Orders SET status = 'Delivered';",
    "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
    "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
    "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
  ],
};
const NISHA = "INSERT INTO Employee VALUES (7, 'Nisha Paul', 'Sales', 27500.50);";
const count = d => `CALL count_dept('${d}', @c);\nSELECT @c AS p_count;`;
const bonus = (s, b) => `SET @s = ${s};\nCALL give_bonus(@s, ${b});\nSELECT @s AS p_salary;`;
const raise = (id, p) => `CALL raise_salary(${id}, ${p});\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;`;
// Questions whose test cases are not just "same check on changed data": [mut, check] pairs.
const CUSTOM = {
  23: MUT.bank.map((m, i) => [i === 3 ? "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id = 101;" : m, 'CALL add_duplicate_account();']),
  24: MUT.bank.map((m, i) => [i === 5 ? "INSERT INTO Account VALUES (999, 'Ghost User', 0.00);" : i === 2 ? "INSERT INTO Txn VALUES (3, 101, 50.00);" : m, 'CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;']),
  25: [['', 'CALL get_employee(3);'], ['', 'CALL get_employee(6);'], ['', 'CALL get_employee(1);'], [NISHA, 'CALL get_employee(7);'], ['', 'CALL get_employee(99);'],
    ["UPDATE Employee SET dept = 'Finance', salary = 61000.00 WHERE emp_id = 4;", 'CALL get_employee(4);\nCALL get_employee(2);']],
  26: [['', "CALL employees_in_dept('IT');"], ['', "CALL employees_in_dept('HR');"], ['', "CALL employees_in_dept('Finance');"], ['', "CALL employees_in_dept('Sales');"],
    [NISHA + "\nINSERT INTO Employee VALUES (8, 'Omar Ali', 'IT', 33000.00);", "CALL employees_in_dept('Sales');\nCALL employees_in_dept('IT');"],
    ["DELETE FROM Employee WHERE emp_id IN (1, 2);", "CALL employees_in_dept('IT');\nCALL employees_in_dept('HR');"]],
  27: [['', count('IT')], ['', count('HR')], ['', count('Finance')], ['', count('Sales')], [NISHA + "\nINSERT INTO Employee VALUES (8, 'Omar Ali', 'IT', 33000.00);", count('IT') + '\n' + count('Sales')],
    ["DELETE FROM Employee WHERE dept = 'IT';", count('IT') + '\n' + count('HR')]],
  28: [['', bonus('45000.00', '5000.00')], ['', bonus('0.00', '0.00')], ['', bonus('38000.50', '999.50')], ['', bonus('100000.00', '25000.25')], ['', bonus('1.01', '0.99')], ['', bonus('36000.00', '-1000.00')]],
  29: [['', raise(1, '10.00')], ['', raise(3, '5.50')], ['', raise(2, '0.00')], ['', raise(6, '100.00')], ['', raise(5, '12.25')], ['', raise(99, '10.00')]],
  34: MUT.shop.map(m => [m, 'SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;']),
};

// Same script layout as tpScript() in app.js: keep the two in step.
function script(q, code, ks) {
  const setup = TP.setups[q.setup] + '\n', mk = k => `SELECT '---CASE ${k + 1}---' AS '';\n`;
  let out = TP.pre + '\n';
  if (q.type === 'object') out += setup + '\n' + code + '\nDELIMITER ;\n';
  for (const k of ks) {
    const c = q.cases[k];
    if (q.type === 'object') out += mk(k) + setup + c.mut + '\n' + c.check + '\n';
    else out += setup + c.mut + '\n' + mk(k) + code + '\nDELIMITER ;\n';
  }
  return out;
}
const split = so => { const p = so.split(/^---CASE (\d+)---\n/m), seg = {}; for (let i = 1; i < p.length; i += 2) seg[p[i]] = p[i + 1]; return seg; };
const tidy = s => s.replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').trim();

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function run(sql) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const c = await (await fetch('https://api.paiza.io/runners/create', { method: 'POST', body: new URLSearchParams({ source_code: sql, language: 'mysql', api_key: 'guest' }) })).json();
      if (!c.id) throw new Error(JSON.stringify(c));
      for (let i = 0; i < 40; i++) { await sleep(800); const d = await (await fetch(`https://api.paiza.io/runners/get_details?id=${c.id}&api_key=guest`)).json(); if (d.status === 'completed') return d; }
      throw new Error('timeout');
    } catch (e) { console.log('  retry:', e.message); await sleep(3000); }
  }
  throw new Error('runner failed');
}

(async () => {
  for (const q of TP.questions) {
    if (q.norun) continue;
    const oldCheck = q.check !== undefined ? q.check : (q.cases && q.cases[0].check) || '';
    q.type = q.type || (oldCheck ? 'object' : 'query');
    const pairs = CUSTOM[q.n] || MUT[q.setup].map(m => [m, q.type === 'object' ? oldCheck : '']);
    if (pairs.length !== 6) throw new Error('Q' + q.n + ' needs 6 cases');
    q.cases = pairs.map(([mut, check]) => ({ mut, check }));
    delete q.check; delete q.expected;
    const d = await run(script(q, q.sol, [0, 1, 2, 3, 4, 5]));
    if (d.stderr || d.result !== 'success') throw new Error(`Q${q.n} failed: ${d.stderr}`);
    const seg = split(d.stdout);
    q.cases.forEach((c, k) => { if (seg[k + 1] === undefined) throw new Error(`Q${q.n} case ${k + 1} missing`); c.expected = tidy(seg[k + 1]); });
    const distinct = new Set(q.cases.map(c => c.expected)).size;
    console.log(`Q${q.n} ${q.type} distinct outputs: ${distinct}/6 | case 1: ${JSON.stringify(q.cases[0].expected).slice(0, 70)}`);
    await sleep(300);
  }
  delete TP.mark;
  fs.writeFileSync(FILE, '// TestPad practice set: 39 SQL questions given by the faculty, transcribed from photos.\n' +
    '// Each runnable question has 6 test cases; expected = output of the model solution on real MySQL 8.0 (built by tools-build-testcases.js).\n' +
    'window.TESTPAD = ' + JSON.stringify(TP, null, 1) + ';\n');
  console.log('wrote', FILE);
})().catch(e => { console.error('BUILD FAILED:', e.message); process.exit(1); });
