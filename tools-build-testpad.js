// Builds dbms-practice/topics/22-testpad.js: question text from the photo transcriptions,
// model solutions from here, expected output captured by running each solution on real MySQL (paiza.io).
const fs = require('fs');
const SRC = 'C:/Users/nikhi/AppData/Local/Temp/claude/b42cfe00f39a85e6/42a39a0e-3510-4f72-9bf4-e1f38792750d/scratchpad/testpad/';
const OUT = process.argv[2];
const MARK = '---CHECK---';
// the runner defaults to MyISAM, which ignores foreign keys; real MySQL and TestPad use InnoDB
const PRE = 'SET default_storage_engine = InnoDB;';

let all = [];
for (const f of ['out1', 'out2', 'out3', 'out4', 'out5']) all = all.concat(JSON.parse(fs.readFileSync(SRC + f + '.json', 'utf8')));
const text = {}, setupOf = {};
for (const q of all) {
  if (!text[q.n] || q.complete) text[q.n] = q.question.replace(/\s+/g, ' ').trim();
  if (q.complete !== false) setupOf[q.n] = q.setup;
}
// one canonical script per table set (the per-question DROP PROCEDURE/USER tail lines are not needed on a fresh database)
const clean = s => s.split('\n').filter(l => !/^\s*(DROP (PROCEDURE|FUNCTION|VIEW|USER)|CREATE USER|GRANT)/i.test(l)).join('\n').trim();
const setups = { clubs: clean(setupOf[1]), product: clean(setupOf[9]), result: clean(setupOf[14]), bank: clean(setupOf[20]), employee: clean(setupOf[25]), shop: clean(setupOf[30]) };

const proc = (name, params, body) => `DELIMITER //\nCREATE PROCEDURE ${name}(${params})\nBEGIN\n${body}\nEND //\nDELIMITER ;`;
const func = (name, params, ret, chars, body) => `DELIMITER //\nCREATE FUNCTION ${name}(${params}) RETURNS ${ret}\n${chars}\nBEGIN\n${body}\nEND //\nDELIMITER ;`;
const cursorLoop = (decl, cur, fetch, each, after) => `  DECLARE done INT DEFAULT 0;\n${decl}\n  DECLARE cur CURSOR FOR ${cur};\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO ${fetch};\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n${each}\n  END LOOP;\n  CLOSE cur;\n${after}`;

// [number, table set, topic, in ST2 syllabus?, solution, check SQL (empty = the answer's own output is checked)]
const Q = [
  [1, 'clubs', 'Set operations', false, `SELECT name FROM Coding_Club\nUNION\nSELECT name FROM Music_Club\nORDER BY name;`, ''],
  [2, 'clubs', 'Set operations', false, `SELECT student_id, name, 'Coding' AS club FROM Coding_Club\nUNION ALL\nSELECT student_id, name, 'Music' AS club FROM Music_Club\nORDER BY student_id, club;`, ''],
  [3, 'clubs', 'Set operations', false, `SELECT student_id, name FROM Coding_Club\nINTERSECT\nSELECT student_id, name FROM Music_Club\nORDER BY student_id;`, ''],
  [4, 'clubs', 'Set operations', false, `SELECT name FROM Coding_Club\nEXCEPT\nSELECT name FROM Music_Club\nORDER BY name;`, ''],
  [5, 'clubs', 'Set operations', false, `SELECT student_id FROM Student\nEXCEPT\nSELECT student_id FROM Event_Registration\nORDER BY student_id;`, ''],
  [6, 'clubs', 'Set operations', false, `SELECT student_id FROM Event_Registration WHERE event_name = 'Hackathon'\nINTERSECT\nSELECT student_id FROM Event_Registration WHERE event_name = 'Quiz'\nORDER BY student_id;`, ''],
  [7, 'clubs', 'DCL: GRANT and REVOKE', false, `CREATE USER IF NOT EXISTS 'fest_user'@'localhost' IDENTIFIED BY 'Fest@123';\n\nGRANT SELECT, INSERT ON Event_Registration TO 'fest_user'@'localhost';`, null],
  [8, 'clubs', 'DCL: GRANT and REVOKE', false, `REVOKE INSERT, UPDATE ON Event_Registration FROM 'fest_user'@'localhost';`, null],
  [9, 'product', 'Stored program block and variables', true, proc('welcome_store', '', `  SELECT 'Welcome to Bright Store' AS message;`), `CALL welcome_store();`],
  [10, 'product', 'Stored program block and variables', true, proc('store_summary', '', `  DECLARE v_total INT;\n  DECLARE v_stock INT;\n  SELECT COUNT(*), SUM(stock) INTO v_total, v_stock FROM Product;\n  SELECT v_total AS total_products, v_stock AS total_stock;`), `CALL store_summary();`],
  [11, 'product', 'Stored program block and variables', true, proc('price_info', '', `  DECLARE v_name VARCHAR(50);\n  DECLARE v_price DECIMAL(8,2);\n  SELECT product_name, price INTO v_name, v_price FROM Product WHERE product_id = 4;\n  SELECT v_name AS product_name, v_price AS price;`), `CALL price_info();`],
  [12, 'product', 'Stored program block and variables', true, `SET @discount = 10;\n\nSELECT product_name, ROUND(price - price * @discount / 100, 2) AS sale_price\nFROM Product\nWHERE category = 'Stationery'\nORDER BY product_id;`, ''],
  [13, 'product', 'Stored program block and variables', true, proc('scope_demo', '', `  DECLARE v_x INT DEFAULT 10;\n  BEGIN\n    DECLARE v_x INT DEFAULT 20;\n    SELECT v_x AS inner_value;\n  END;\n  SELECT v_x AS outer_value;`), `CALL scope_demo();`],
  [14, 'result', 'Control flow', true, proc('pass_or_fail', '', `  DECLARE v_marks INT;\n  DECLARE v_result VARCHAR(10);\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 40 THEN\n    SET v_result = 'Pass';\n  ELSE\n    SET v_result = 'Fail';\n  END IF;\n  SELECT v_marks AS marks, v_result AS result;`), `CALL pass_or_fail();`],
  [15, 'result', 'Control flow', true, proc('grade_student', '', `  DECLARE v_marks INT;\n  DECLARE v_grade VARCHAR(2);\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 2;\n  IF v_marks >= 90 THEN\n    SET v_grade = 'A+';\n  ELSEIF v_marks >= 75 THEN\n    SET v_grade = 'A';\n  ELSEIF v_marks >= 60 THEN\n    SET v_grade = 'B';\n  ELSEIF v_marks >= 40 THEN\n    SET v_grade = 'C';\n  ELSE\n    SET v_grade = 'F';\n  END IF;\n  SELECT v_marks AS marks, v_grade AS grade;`), `CALL grade_student();`],
  [16, 'result', 'Control flow', true, `SELECT student_name, marks,\n       CASE WHEN marks >= 40 THEN 'Pass' ELSE 'Fail' END AS result\nFROM Result\nORDER BY student_id;`, ''],
  [17, 'result', 'Control flow', true, proc('print_numbers', '', `  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 5 DO\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i);\n    SET i = i + 1;\n  END WHILE;\n  SELECT v_text AS roll_numbers;`), `CALL print_numbers();`],
  [18, 'result', 'Control flow', true, proc('total_savings', '', `  DECLARE v_month INT DEFAULT 0;\n  DECLARE v_total INT DEFAULT 0;\n  REPEAT\n    SET v_total = v_total + 100;\n    SET v_month = v_month + 1;\n  UNTIL v_month >= 6 END REPEAT;\n  SELECT v_total AS total_savings;`), `CALL total_savings();`],
  [19, 'result', 'Control flow', true, proc('table_of_five', '', `  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  my_loop: LOOP\n    IF i > 5 THEN\n      LEAVE my_loop;\n    END IF;\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i * 5);\n    SET i = i + 1;\n  END LOOP my_loop;\n  SELECT v_text AS table_of_five;`), `CALL table_of_five();`],
  [20, 'bank', 'Cursors', true, proc('list_accounts', '', cursorLoop(`  DECLARE v_name VARCHAR(50);\n  DECLARE v_text VARCHAR(500) DEFAULT '';`, `SELECT holder_name FROM Account ORDER BY account_id`, `v_name`, `    IF v_text <> '' THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, v_name);`, `\n  SELECT v_text AS holders;`)), `CALL list_accounts();`],
  [21, 'bank', 'Cursors', true, proc('total_balance', '', cursorLoop(`  DECLARE v_balance DECIMAL(10,2);\n  DECLARE v_total DECIMAL(12,2) DEFAULT 0;`, `SELECT balance FROM Account`, `v_balance`, `    SET v_total = v_total + v_balance;`, `\n  SELECT v_total AS total_balance;`)), `CALL total_balance();`],
  [22, 'bank', 'Cursors', true, proc('fill_low_balance', '', cursorLoop(`  DECLARE v_id INT;\n  DECLARE v_name VARCHAR(50);`, `SELECT account_id, holder_name FROM Account WHERE balance < 5000 ORDER BY account_id`, `v_id, v_name`, `    INSERT INTO Low_Balance_Log VALUES (v_id, v_name);`, ``)), `CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;`],
  [23, 'bank', 'Error handling', true, proc('add_duplicate_account', '', `  DECLARE CONTINUE HANDLER FOR 1062\n    SELECT 'Account already exists' AS message;\n\n  INSERT INTO Account VALUES (101, 'Test User', 1000.00);\n  SELECT COUNT(*) AS total_accounts FROM Account;`), `CALL add_duplicate_account();`],
  [24, 'bank', 'Error handling', true, proc('add_txn_safe', '', `  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    SELECT 'Transaction failed' AS message;\n\n  INSERT INTO Txn VALUES (3, 999, 700.00);\n  SELECT 'Transaction saved' AS message;`), `CALL add_txn_safe();`],
  [25, 'employee', 'Procedures with parameters', true, proc('get_employee', 'IN p_emp_id INT', `  SELECT emp_name, dept, salary FROM Employee WHERE emp_id = p_emp_id;`), `CALL get_employee(3);\nCALL get_employee(6);`],
  [26, 'employee', 'Procedures with parameters', true, proc('employees_in_dept', 'IN p_dept VARCHAR(20)', `  SELECT emp_id, emp_name FROM Employee WHERE dept = p_dept ORDER BY emp_id;`), `CALL employees_in_dept('IT');\nCALL employees_in_dept('HR');`],
  [27, 'employee', 'Procedures with parameters', true, proc('count_dept', 'IN p_dept VARCHAR(20), OUT p_count INT', `  SELECT COUNT(*) INTO p_count FROM Employee WHERE dept = p_dept;`), `CALL count_dept('IT', @c);\nSELECT @c AS p_count;\nCALL count_dept('Finance', @c);\nSELECT @c AS p_count;`],
  [28, 'employee', 'Procedures with parameters', true, proc('give_bonus', 'INOUT p_salary DECIMAL(10,2), IN p_bonus DECIMAL(10,2)', `  SET p_salary = p_salary + p_bonus;`), `SET @s = 45000.00;\nCALL give_bonus(@s, 5000.00);\nSELECT @s AS p_salary;`],
  [29, 'employee', 'Procedures with parameters', true, proc('raise_salary', 'IN p_emp_id INT, IN p_percent DECIMAL(5,2)', `  UPDATE Employee\n  SET salary = salary + salary * p_percent / 100\n  WHERE emp_id = p_emp_id;`), `CALL raise_salary(1, 10.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;`],
  [30, 'shop', 'Functions', true, func('add_gst', 'p_amount DECIMAL(8,2)', 'DECIMAL(10,2)', 'DETERMINISTIC', `  RETURN ROUND(p_amount * 1.18, 2);`), `SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;`],
  [31, 'shop', 'Functions', true, func('order_size', 'p_amount DECIMAL(8,2)', 'VARCHAR(10)', 'DETERMINISTIC', `  IF p_amount >= 2000 THEN\n    RETURN 'Large';\n  ELSEIF p_amount >= 500 THEN\n    RETURN 'Medium';\n  END IF;\n  RETURN 'Small';`), `SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;`],
  [32, 'shop', 'Functions', true, func('customer_order_count', 'p_customer_id INT', 'INT', 'READS SQL DATA', `  DECLARE v_count INT;\n  SELECT COUNT(*) INTO v_count FROM Orders WHERE customer_id = p_customer_id;\n  RETURN v_count;`), `SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;`],
  [33, 'shop', 'Functions', true, func('full_label', 'p_name VARCHAR(50), p_city VARCHAR(30)', 'VARCHAR(100)', 'DETERMINISTIC', `  RETURN CONCAT(UPPER(p_name), ' (', p_city, ')');`), `SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;`],
  [34, 'shop', 'Functions', true, func('discounted_price', 'p_amount DECIMAL(8,2), p_percent INT', 'DECIMAL(8,2)', 'DETERMINISTIC', `  RETURN ROUND(p_amount - p_amount * p_percent / 100, 2);`), `SELECT order_id, discounted_price(amount, 10) AS price FROM Orders ORDER BY order_id;`],
  [35, 'shop', 'Views', true, `CREATE VIEW delivered_orders AS\nSELECT order_id, customer_id, amount\nFROM Orders\nWHERE status = 'Delivered';`, `SELECT * FROM delivered_orders ORDER BY order_id;`],
  [36, 'shop', 'Views', true, `CREATE VIEW customer_orders AS\nSELECT c.customer_name, o.order_id, o.amount, o.status\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id;`, `SELECT * FROM customer_orders ORDER BY order_id;`],
  [37, 'shop', 'Views', true, `CREATE VIEW city_summary AS\nSELECT city, COUNT(*) AS total_customers\nFROM Customer\nGROUP BY city;`, `SELECT * FROM city_summary ORDER BY city;`],
  [38, 'shop', 'Views', true, `CREATE VIEW customer_totals AS\nSELECT c.customer_name, SUM(o.amount) AS total_spent\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nGROUP BY c.customer_id, c.customer_name;`, `SELECT * FROM customer_totals ORDER BY customer_name;`],
  [39, 'shop', 'Views', true, `CREATE VIEW high_value_customers AS\nSELECT DISTINCT c.customer_name, c.city\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nWHERE o.amount >= 1500;`, `SELECT * FROM high_value_customers ORDER BY customer_name;`],
];

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function run(sql) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const c = await (await fetch('https://api.paiza.io/runners/create', { method: 'POST', body: new URLSearchParams({ source_code: sql, language: 'mysql', api_key: 'guest' }) })).json();
      if (!c.id) throw new Error(JSON.stringify(c));
      for (let i = 0; i < 30; i++) {
        await sleep(800);
        const d = await (await fetch(`https://api.paiza.io/runners/get_details?id=${c.id}&api_key=guest`)).json();
        if (d.status === 'completed') return d;
      }
      throw new Error('timeout');
    } catch (e) { console.log('  retry:', e.message); await sleep(3000); }
  }
  throw new Error('runner failed');
}

(async () => {
  const questions = [];
  for (const [n, setup, topic, inSyl, sol, check] of Q) {
    if (!text[n]) throw new Error('no text for Q' + n);
    const q = { n, setup, topic, syl: inSyl, q: text[n], sol };
    if (check === null) q.norun = true;
    else {
      q.check = check;
      const d = await run(PRE + '\n' + setups[setup] +'\n\n' + sol + (check ? `\n\nSELECT '${MARK}' AS '';\n` + check : '') + '\n');
      if (d.stderr || d.result !== 'success') throw new Error(`Q${n} failed: ${d.stderr}`);
      q.expected = check ? d.stdout.split(MARK + '\n').pop() : d.stdout;
      if (!q.expected.trim()) throw new Error(`Q${n} empty expected`);
      console.log(`Q${n} ok:`, JSON.stringify(q.expected).slice(0, 110));
      await sleep(400);
    }
    questions.push(q);
  }
  const js = '// TestPad practice set: 39 SQL questions given by the faculty, transcribed from photos.\n' +
    '// expected = output of the model solution on real MySQL 8.0 (captured by the build script, not typed by hand).\n' +
    'window.TESTPAD = ' + JSON.stringify({ mark: MARK, pre: PRE, setups, questions }, null, 1) + ';\n';
  fs.writeFileSync(OUT, js);
  console.log('wrote', OUT, questions.length, 'questions');
})().catch(e => { console.error('BUILD FAILED:', e.message); process.exit(1); });
