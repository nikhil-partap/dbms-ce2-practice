// Builds the step-by-step SQL flow in topics/22-testpad.js.
// Steps (written here) climb from fill-the-gap to exam level; the 39 photographed practice questions set that level.
// Two of the 39 are mixed into the flow; the rest are kept at the end as optional extras.
// Expected outputs come from running each model solution on real MySQL (paiza.io). Usage: node tools-build-ladder.js
// The 39 photographed questions already carry their test cases in the file; this tool only builds the steps.
const fs = require('fs');
const FILE = __dirname + '/topics/22-testpad.js';
global.window = {};
require(FILE);
const TP = window.TESTPAD;
const photo = {};
TP.questions.filter(q => typeof q.n === 'number').forEach(q => { photo[q.n] = q; });

const MUT = {
  product: ['',
    "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
    "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
    "DELETE FROM Product WHERE category = 'Stationery';",
    "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
    "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;"],
  result: ['',
    "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
    "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
    "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
    "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
    "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);"],
  bank: ['',
    "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
    "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
    "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
    "UPDATE Account SET balance = balance + 10000;",
    "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;"],
  shop: ['',
    "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
    "UPDATE Orders SET status = 'Delivered';",
    "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
    "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
    "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');"],
  employee: ['',
    "INSERT INTO Employee VALUES (7, 'Nisha Paul', 'Sales', 27500.50);",
    "UPDATE Employee SET dept = 'Finance', salary = 61000.00 WHERE emp_id = 4;",
    "DELETE FROM Employee WHERE emp_id IN (1, 2);",
    "INSERT INTO Employee VALUES (8, 'Omar Ali', 'IT', 33000.00);\nUPDATE Employee SET salary = salary + 500;",
    "DELETE FROM Employee WHERE dept = 'IT';"],
};
const P = (name, params, body) => `DELIMITER //\nCREATE PROCEDURE ${name}(${params})\nBEGIN\n${body}\nEND //\nDELIMITER ;`;
const Fn = (name, params, ret, chars, body) => `DELIMITER //\nCREATE FUNCTION ${name}(${params}) RETURNS ${ret}\n${chars}\nBEGIN\n${body}\nEND //\nDELIMITER ;`;
const TR = (name, when, table, body) => `DELIMITER //\nCREATE TRIGGER ${name}\n${when} ON ${table}\nFOR EACH ROW\nBEGIN\n${body}\nEND //\nDELIMITER ;`;
const GAP = '____';
const CUR = (decl, query, fetchInto, each, after) => `  DECLARE done INT DEFAULT 0;\n${decl}\n  DECLARE cur CURSOR FOR ${query};\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO ${fetchInto};\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n${each}\n  END LOOP;\n  CLOSE cur;\n\n${after}`;
const calls = (list) => list.map(c => ['', c]);

// A step: { id, setup, stage, title, q, start (code given at the start, ____ marks a gap), hint, sol, type, check | cases }
// type: 'query' (the answer's own output is checked), 'object' (answer creates a procedure/function/view, check statements use it),
//       'each' (answer is re-run on fresh tables for every case, then the check statements run: triggers, indexes, transactions).
const STEPS = [
  // ---- Warm-up ----
  { id: 'W1', setup: 'shop', stage: 'Warm-up: plain queries', title: 'Select everything', type: 'query',
    q: 'Display every column of the Customer table.', start: `SELECT ${GAP} FROM Customer;`, hint: 'A star (*) means all columns.', sol: 'SELECT * FROM Customer;' },
  { id: 'W2', setup: 'shop', stage: 'Warm-up: plain queries', title: 'Filter and sort', type: 'query',
    q: "Display the order_id and amount of the orders whose status is 'Delivered', sorted by order_id.",
    start: `SELECT order_id, amount\nFROM Orders\nWHERE status = ${GAP}\nORDER BY ${GAP};`, hint: "Text values go in single quotes: 'Delivered'.",
    sol: "SELECT order_id, amount\nFROM Orders\nWHERE status = 'Delivered'\nORDER BY order_id;" },
  { id: 'W3', setup: 'shop', stage: 'Warm-up: plain queries', title: 'Count per group', type: 'query',
    q: 'Display each city and the number of customers in it as total_customers, sorted by city.',
    start: `SELECT city, COUNT(*) AS total_customers\nFROM Customer\nGROUP BY ${GAP}\nORDER BY city;`, hint: 'Group by the column you want one row for.',
    sol: 'SELECT city, COUNT(*) AS total_customers\nFROM Customer\nGROUP BY city\nORDER BY city;' },
  { id: 'W4', setup: 'shop', stage: 'Warm-up: plain queries', title: 'Join two tables', type: 'query',
    q: 'Display customer_name, order_id and amount for every order, sorted by order_id. Join Customer and Orders on customer_id.',
    start: `SELECT c.customer_name, o.order_id, o.amount\nFROM Customer c\nJOIN Orders o ON c.customer_id = ${GAP}\nORDER BY o.order_id;`, hint: 'The matching column in Orders is o.customer_id.',
    sol: 'SELECT c.customer_name, o.order_id, o.amount\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nORDER BY o.order_id;' },

  // ---- Views ----
  { id: 'V1', setup: 'shop', stage: 'Views', title: 'Your first view', type: 'object', check: 'SELECT * FROM all_customers ORDER BY customer_id;',
    q: 'Create a view all_customers that shows the customer_id and customer_name of every customer.',
    start: `CREATE VIEW all_customers AS\nSELECT ${GAP}, ${GAP}\nFROM Customer;`, hint: 'A view is a saved SELECT. List the two column names.',
    sol: 'CREATE VIEW all_customers AS\nSELECT customer_id, customer_name\nFROM Customer;' },
  { id: 'V2', setup: 'shop', stage: 'Views', title: 'A view with a condition', type: 'object', check: 'SELECT * FROM delhi_customers ORDER BY customer_id;',
    q: "Create a view delhi_customers that shows customer_id and customer_name of the customers who live in 'Delhi'.",
    start: `CREATE VIEW delhi_customers AS\nSELECT customer_id, customer_name\nFROM Customer\nWHERE ${GAP};`, hint: "city = 'Delhi'",
    sol: "CREATE VIEW delhi_customers AS\nSELECT customer_id, customer_name\nFROM Customer\nWHERE city = 'Delhi';" },
  { id: 'V3', setup: 'shop', stage: 'Views', title: 'A view from a blank page', type: 'object', check: 'SELECT * FROM pending_orders ORDER BY order_id;',
    q: "Create a view pending_orders that shows order_id and amount of the orders whose status is 'Pending'.",
    start: '', hint: 'Same shape as the last two: CREATE VIEW name AS SELECT ... FROM ... WHERE ...;',
    sol: "CREATE VIEW pending_orders AS\nSELECT order_id, amount\nFROM Orders\nWHERE status = 'Pending';" },
  { id: 'K1', setup: 'shop', stage: 'Views', title: 'Only the delivered orders', type: 'object', check: 'SELECT * FROM delivered_only ORDER BY order_id;',
    q: "Create a view delivered_only that shows the order_id and amount of the orders whose status is 'Delivered'.",
    start: '', hint: "The table is Orders (ORDER alone is a reserved word). The filter is status = 'Delivered'.",
    sol: "CREATE VIEW delivered_only AS\nSELECT order_id, amount\nFROM Orders\nWHERE status = 'Delivered';" },
  { id: 'K2', setup: 'shop', stage: 'Views', title: 'A view with IN', type: 'object', check: 'SELECT * FROM pending_or_cancelled ORDER BY order_id;',
    q: "Create a view pending_or_cancelled that shows order_id, customer_id and status of the orders that are either 'Pending' or 'Cancelled'.",
    start: '', hint: "status IN ('Pending', 'Cancelled'): the values are separated by commas, never by OR.",
    sol: "CREATE VIEW pending_or_cancelled AS\nSELECT order_id, customer_id, status\nFROM Orders\nWHERE status IN ('Pending', 'Cancelled');" },
  { id: 'V4', setup: 'shop', stage: 'Views', title: 'A view that counts', type: 'object', check: 'SELECT * FROM orders_per_customer ORDER BY customer_id;',
    q: 'Create a view orders_per_customer that shows customer_id and the number of orders of that customer as total_orders.',
    start: `CREATE VIEW orders_per_customer AS\nSELECT customer_id, COUNT(*) AS total_orders\nFROM Orders\n${GAP};`, hint: 'GROUP BY customer_id',
    sol: 'CREATE VIEW orders_per_customer AS\nSELECT customer_id, COUNT(*) AS total_orders\nFROM Orders\nGROUP BY customer_id;' },
  { id: 'K3', setup: 'shop', stage: 'Views', title: 'Sum with a filter', type: 'object', check: 'SELECT * FROM delivered_total ORDER BY customer_id;',
    q: "Create a view delivered_total that shows each customer_id and the total amount of that customer's 'Delivered' orders, as a column named total_delivered.",
    start: '', hint: 'WHERE comes before GROUP BY: first keep the delivered rows, then group them by customer_id and SUM(amount).',
    sol: "CREATE VIEW delivered_total AS\nSELECT customer_id, SUM(amount) AS total_delivered\nFROM Orders\nWHERE status = 'Delivered'\nGROUP BY customer_id;" },
  { id: 'V5', setup: 'shop', stage: 'Views', title: 'A view over a join', type: 'object', check: 'SELECT * FROM order_details ORDER BY order_id;',
    q: 'Create a view order_details that shows order_id, customer_name and amount by joining Customer and Orders.',
    start: '', hint: 'Use the join from the warm-up inside CREATE VIEW ... AS.',
    sol: 'CREATE VIEW order_details AS\nSELECT o.order_id, c.customer_name, o.amount\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id;' },
  { id: 'V6', setup: 'shop', stage: 'Views', title: 'Replace a view', type: 'object', check: 'SELECT * FROM big_orders ORDER BY order_id;',
    q: 'A view can be redefined without dropping it. The code first creates a view big_orders (order_id and amount of orders of 1000 or more). Add a CREATE OR REPLACE VIEW statement so that big_orders shows only orders of 2000 or more.',
    start: `CREATE VIEW big_orders AS\nSELECT order_id, amount FROM Orders WHERE amount >= 1000;\n\nCREATE OR REPLACE VIEW big_orders AS\n${GAP};`, hint: 'Write the same SELECT with amount >= 2000.',
    sol: 'CREATE VIEW big_orders AS\nSELECT order_id, amount FROM Orders WHERE amount >= 1000;\n\nCREATE OR REPLACE VIEW big_orders AS\nSELECT order_id, amount FROM Orders WHERE amount >= 2000;' },
  { id: 'V7', setup: 'shop', stage: 'Views', title: 'Exam level: sales per city', type: 'object', check: 'SELECT * FROM city_sales ORDER BY city;',
    q: "The sales head wants the delivered sales of each city. Create a view city_sales that shows city and the total amount of the 'Delivered' orders of customers from that city as total_sales (cities without delivered orders are not needed).",
    start: '', hint: 'Join Customer and Orders, keep status = \'Delivered\', GROUP BY city, SUM(amount).',
    sol: "CREATE VIEW city_sales AS\nSELECT c.city, SUM(o.amount) AS total_sales\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nWHERE o.status = 'Delivered'\nGROUP BY c.city;" },

  // ---- Indexes ----
  { id: 'I1', setup: 'product', stage: 'Indexes', title: 'Create an index', type: 'each',
    check: "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
    q: 'Create an index idx_pname on the product_name column of Product.', start: `CREATE INDEX ${GAP} ON Product(${GAP});`, hint: 'CREATE INDEX index_name ON table(column);',
    sol: 'CREATE INDEX idx_pname ON Product(product_name);' },
  { id: 'I2', setup: 'product', stage: 'Indexes', title: 'Composite and unique indexes', type: 'each',
    check: "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
    q: 'Create a composite index idx_cat_price on (category, price) of Product, and a unique index idx_uname on product_name.',
    start: '', hint: 'CREATE INDEX name ON Product(category, price); and CREATE UNIQUE INDEX name ON Product(product_name);',
    sol: 'CREATE INDEX idx_cat_price ON Product(category, price);\nCREATE UNIQUE INDEX idx_uname ON Product(product_name);' },

  // ---- Stored program block and variables ----
  { id: 'B1', setup: 'product', stage: 'Stored procedures: block and variables', title: 'Your first procedure', type: 'object', check: 'CALL hello();',
    q: "Create a stored procedure hello (no parameters) that displays the text 'Hello' as a column named message. The frame is given; fill the gap.",
    start: P('hello', '', `  SELECT ${GAP} AS message;`), hint: "'Hello' in single quotes. DELIMITER // lets the semicolons inside the procedure pass through.",
    sol: P('hello', '', "  SELECT 'Hello' AS message;") },
  { id: 'B2', setup: 'product', stage: 'Stored procedures: block and variables', title: 'A query inside a procedure', type: 'object', check: 'CALL show_count();',
    q: 'Create a stored procedure show_count that displays the number of products as total.',
    start: P('show_count', '', `  ${GAP}`), hint: 'SELECT COUNT(*) AS total FROM Product;',
    sol: P('show_count', '', '  SELECT COUNT(*) AS total FROM Product;') },
  { id: 'B3', setup: 'product', stage: 'Stored procedures: block and variables', title: 'Declare a variable', type: 'object', check: 'CALL double_five();',
    q: 'Create a stored procedure double_five that declares an INT variable v_n with the value 5 and displays v_n * 2 as result.',
    start: P('double_five', '', `  DECLARE ${GAP} INT DEFAULT ${GAP};\n  SELECT v_n * 2 AS result;`), hint: 'DECLARE name type DEFAULT value;',
    sol: P('double_five', '', '  DECLARE v_n INT DEFAULT 5;\n  SELECT v_n * 2 AS result;') },
  { id: 'B4', setup: 'product', stage: 'Stored procedures: block and variables', title: 'SELECT ... INTO', type: 'object', check: 'CALL max_price();',
    q: 'Create a stored procedure max_price that declares a DECIMAL(8,2) variable v_max, stores the highest price in it with SELECT ... INTO, and displays it as max_price.',
    start: P('max_price', '', `  DECLARE v_max DECIMAL(8,2);\n  SELECT MAX(price) INTO ${GAP} FROM Product;\n  SELECT ${GAP} AS max_price;`), hint: 'Both gaps are the variable v_max.',
    sol: P('max_price', '', '  DECLARE v_max DECIMAL(8,2);\n  SELECT MAX(price) INTO v_max FROM Product;\n  SELECT v_max AS max_price;') },
  { id: 'B5', setup: 'product', stage: 'Stored procedures: block and variables', title: 'Two variables, blank page', type: 'object', check: 'CALL cheapest();',
    q: 'Create a stored procedure cheapest that declares a VARCHAR(50) variable v_name and a DECIMAL(8,2) variable v_price, reads the product_name and price of the product with product_id 2 into them, and displays them as product_name and price.',
    start: '', hint: 'SELECT product_name, price INTO v_name, v_price FROM Product WHERE product_id = 2;',
    sol: P('cheapest', '', '  DECLARE v_name VARCHAR(50);\n  DECLARE v_price DECIMAL(8,2);\n  SELECT product_name, price INTO v_name, v_price FROM Product WHERE product_id = 2;\n  SELECT v_name AS product_name, v_price AS price;') },
  { id: 'B6', setup: 'product', stage: 'Stored procedures: block and variables', title: 'Exam level: stock value', type: 'object', check: 'CALL stock_value();',
    q: 'The owner wants to know what the stock is worth. Create a stored procedure stock_value that declares an INT variable v_items and a DECIMAL(12,2) variable v_value, stores in them the number of products and the total of price multiplied by stock (use SELECT ... INTO), and displays them as items and stock_value.',
    start: '', hint: 'SELECT COUNT(*), SUM(price * stock) INTO v_items, v_value FROM Product;',
    sol: P('stock_value', '', '  DECLARE v_items INT;\n  DECLARE v_value DECIMAL(12,2);\n  SELECT COUNT(*), SUM(price * stock) INTO v_items, v_value FROM Product;\n  SELECT v_items AS items, v_value AS stock_value;') },

  // ---- Control flow ----
  { id: 'F1', setup: 'result', stage: 'Control flow', title: 'IF ... ELSE', type: 'object', check: 'CALL level_of_three();',
    q: "Create a stored procedure level_of_three that reads the marks of student 3 into a variable and displays 'High' as level when the marks are 50 or more, otherwise 'Low'.",
    start: P('level_of_three', '', `  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF ${GAP} THEN\n    SELECT 'High' AS level;\n  ELSE\n    SELECT ${GAP} AS level;\n  END IF;`), hint: 'The condition is v_marks >= 50.',
    sol: P('level_of_three', '', "  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 50 THEN\n    SELECT 'High' AS level;\n  ELSE\n    SELECT 'Low' AS level;\n  END IF;") },
  { photo: 14, stage: 'Control flow' },
  { id: 'F2', setup: 'result', stage: 'Control flow', title: 'IF ... ELSEIF ... ELSE', type: 'object', check: 'CALL rate_three();',
    q: "Create a stored procedure rate_three that reads the marks of student 3 and displays as rating: 'Good' for 70 or more, 'Average' for 40 to 69, otherwise 'Poor'.",
    start: P('rate_three', '', `  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 70 THEN\n    SELECT 'Good' AS rating;\n  ${GAP}\n  ELSE\n    SELECT 'Poor' AS rating;\n  END IF;`), hint: "ELSEIF v_marks >= 40 THEN SELECT 'Average' AS rating;",
    sol: P('rate_three', '', "  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 70 THEN\n    SELECT 'Good' AS rating;\n  ELSEIF v_marks >= 40 THEN\n    SELECT 'Average' AS rating;\n  ELSE\n    SELECT 'Poor' AS rating;\n  END IF;") },
  { id: 'F3', setup: 'result', stage: 'Control flow', title: 'CASE in a SELECT', type: 'query',
    q: "Using a CASE expression, display student_name and a column category ('Distinction' when the marks are 75 or more, otherwise 'Regular') for all students, sorted by student_id.",
    start: `SELECT student_name,\n       CASE WHEN ${GAP} THEN 'Distinction' ELSE ${GAP} END AS category\nFROM Result\nORDER BY student_id;`, hint: "marks >= 75, and 'Regular'.",
    sol: "SELECT student_name,\n       CASE WHEN marks >= 75 THEN 'Distinction' ELSE 'Regular' END AS category\nFROM Result\nORDER BY student_id;" },
  { id: 'F4', setup: 'result', stage: 'Control flow', title: 'WHILE loop', type: 'object', check: 'CALL sum_five();',
    q: 'Create a stored procedure sum_five that uses a WHILE loop to add the numbers 1 to 5 and displays the sum as total.',
    start: P('sum_five', '', `  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  WHILE ${GAP} DO\n    SET s = s + i;\n    SET i = ${GAP};\n  END WHILE;\n  SELECT s AS total;`), hint: 'Loop while i <= 5, and move on with i + 1.',
    sol: P('sum_five', '', '  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  WHILE i <= 5 DO\n    SET s = s + i;\n    SET i = i + 1;\n  END WHILE;\n  SELECT s AS total;') },
  { id: 'F5', setup: 'result', stage: 'Control flow', title: 'Build text in a loop', type: 'object', check: 'CALL one_two_three();',
    q: 'Create a stored procedure one_two_three that uses a WHILE loop to build the text 1,2,3 (commas, no spaces) in a variable and displays it as numbers.',
    start: P('one_two_three', '', `  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 3 DO\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(${GAP}, ${GAP});\n    SET i = i + 1;\n  END WHILE;\n  SELECT v_text AS numbers;`), hint: 'Join the text so far with the number: CONCAT(v_text, i). The comma goes before every number except the first.',
    sol: P('one_two_three', '', "  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 3 DO\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i);\n    SET i = i + 1;\n  END WHILE;\n  SELECT v_text AS numbers;") },
  { id: 'F6', setup: 'result', stage: 'Control flow', title: 'REPEAT ... UNTIL', type: 'object', check: 'CALL three_tens();',
    q: 'Create a stored procedure three_tens that uses a REPEAT ... UNTIL loop to add 10 three times and displays the result as total.',
    start: P('three_tens', '', `  DECLARE n INT DEFAULT 0;\n  DECLARE s INT DEFAULT 0;\n  REPEAT\n    SET s = s + 10;\n    SET n = n + 1;\n  UNTIL ${GAP} END REPEAT;\n  SELECT s AS total;`), hint: 'Stop when n >= 3. There is no semicolon after the UNTIL condition.',
    sol: P('three_tens', '', '  DECLARE n INT DEFAULT 0;\n  DECLARE s INT DEFAULT 0;\n  REPEAT\n    SET s = s + 10;\n    SET n = n + 1;\n  UNTIL n >= 3 END REPEAT;\n  SELECT s AS total;') },
  { id: 'F7', setup: 'result', stage: 'Control flow', title: 'LOOP with LEAVE', type: 'object', check: 'CALL sum_four();',
    q: 'Create a stored procedure sum_four that uses a labelled LOOP with LEAVE to add the numbers 1 to 4 and displays the sum as total.',
    start: P('sum_four', '', `  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  my_loop: LOOP\n    IF i > 4 THEN\n      ${GAP};\n    END IF;\n    SET s = s + i;\n    SET i = i + 1;\n  END LOOP my_loop;\n  SELECT s AS total;`), hint: 'LEAVE my_loop',
    sol: P('sum_four', '', '  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  my_loop: LOOP\n    IF i > 4 THEN\n      LEAVE my_loop;\n    END IF;\n    SET s = s + i;\n    SET i = i + 1;\n  END LOOP my_loop;\n  SELECT s AS total;') },
  { id: 'F8', setup: 'product', stage: 'Control flow', title: 'Exam level: stock status', type: 'object', check: 'CALL stock_status();',
    q: "The store wants a quick stock check for the product with product_id 4. Create a stored procedure stock_status that reads its stock into a variable and uses IF ... ELSEIF ... ELSE to decide the status: 'Out' for 0, 'Low' for 1 to 19, otherwise 'OK'. Display the stock as stock and the status as status.",
    start: '', hint: 'Declare v_stock INT and v_status VARCHAR(5); SELECT stock INTO v_stock ...; then IF v_stock = 0 ... ELSEIF v_stock < 20 ... ELSE ...',
    sol: P('stock_status', '', "  DECLARE v_stock INT;\n  DECLARE v_status VARCHAR(5);\n  SELECT stock INTO v_stock FROM Product WHERE product_id = 4;\n  IF v_stock = 0 THEN\n    SET v_status = 'Out';\n  ELSEIF v_stock < 20 THEN\n    SET v_status = 'Low';\n  ELSE\n    SET v_status = 'OK';\n  END IF;\n  SELECT v_stock AS stock, v_status AS status;"),
    cases: ['', 'UPDATE Product SET stock = 0 WHERE product_id = 4;', 'UPDATE Product SET stock = 19 WHERE product_id = 4;', 'UPDATE Product SET stock = 20 WHERE product_id = 4;', 'UPDATE Product SET stock = 1 WHERE product_id = 4;', 'UPDATE Product SET stock = 500 WHERE product_id = 4;'].map(m => [m, 'CALL stock_status();']) },
  { id: 'F9', setup: 'result', stage: 'Control flow', title: 'Exam level: even numbers', type: 'object', check: 'CALL even_numbers();',
    q: 'A teacher wants the even numbers up to 10. Create a stored procedure even_numbers that uses a WHILE loop to build the text 2,4,6,8,10 (separated by commas, no spaces) and displays it as evens.',
    start: '', hint: 'Start i at 2 and add 2 each time. Put a comma before every number except the first.',
    sol: P('even_numbers', '', "  DECLARE i INT DEFAULT 2;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 10 DO\n    IF i > 2 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i);\n    SET i = i + 2;\n  END WHILE;\n  SELECT v_text AS evens;") },

  // ---- Procedures with parameters ----
  { id: 'P1', setup: 'employee', stage: 'Procedures with parameters', title: 'An IN parameter', type: 'object',
    q: 'Create a stored procedure emp_name_of with an IN parameter p_id (INT) that displays the emp_name of that employee.',
    start: P('emp_name_of', 'IN p_id INT', `  SELECT emp_name FROM Employee WHERE emp_id = ${GAP};`), hint: 'Compare the column with the parameter p_id.',
    sol: P('emp_name_of', 'IN p_id INT', '  SELECT emp_name FROM Employee WHERE emp_id = p_id;'),
    cases: calls([1, 2, 3, 4, 5, 6].map(i => `CALL emp_name_of(${i});`)) },
  { id: 'P2', setup: 'employee', stage: 'Procedures with parameters', title: 'Two IN parameters', type: 'object',
    q: 'Create a stored procedure paid_above with IN parameters p_dept (VARCHAR(20)) and p_min (DECIMAL(10,2)) that displays emp_id and emp_name of the employees of that department whose salary is more than p_min, sorted by emp_id.',
    start: P('paid_above', 'IN p_dept VARCHAR(20), IN p_min DECIMAL(10,2)', `  SELECT emp_id, emp_name\n  FROM Employee\n  WHERE dept = ${GAP} AND salary > ${GAP}\n  ORDER BY emp_id;`), hint: 'Use the two parameters: p_dept and p_min.',
    sol: P('paid_above', 'IN p_dept VARCHAR(20), IN p_min DECIMAL(10,2)', '  SELECT emp_id, emp_name\n  FROM Employee\n  WHERE dept = p_dept AND salary > p_min\n  ORDER BY emp_id;'),
    cases: calls(["CALL paid_above('IT', 40000);", "CALL paid_above('IT', 0);", "CALL paid_above('HR', 37000);", "CALL paid_above('Finance', 41000);", "CALL paid_above('IT', 52000);", "CALL paid_above('Sales', 1);"]) },
  { id: 'P3', setup: 'employee', stage: 'Procedures with parameters', title: 'An OUT parameter', type: 'object',
    q: 'Create a stored procedure salary_of with an IN parameter p_id (INT) and an OUT parameter p_salary (DECIMAL(10,2)) that returns the salary of that employee in p_salary.',
    start: P('salary_of', 'IN p_id INT, OUT p_salary DECIMAL(10,2)', `  SELECT salary INTO ${GAP} FROM Employee WHERE emp_id = p_id;`), hint: 'Store the result INTO the OUT parameter p_salary.',
    sol: P('salary_of', 'IN p_id INT, OUT p_salary DECIMAL(10,2)', '  SELECT salary INTO p_salary FROM Employee WHERE emp_id = p_id;'),
    cases: calls([1, 2, 3, 4, 5, 6].map(i => `CALL salary_of(${i}, @s);\nSELECT @s AS p_salary;`)) },
  { photo: 27, stage: 'Procedures with parameters' },
  { id: 'P4', setup: 'employee', stage: 'Procedures with parameters', title: 'An INOUT parameter', type: 'object',
    q: 'Create a stored procedure double_it with an INOUT parameter p_n (INT) that doubles the value it is given.',
    start: P('double_it', 'INOUT p_n INT', `  SET p_n = ${GAP};`), hint: 'p_n * 2',
    sol: P('double_it', 'INOUT p_n INT', '  SET p_n = p_n * 2;'),
    cases: calls([4, 0, -3, 25, 1, 1000].map(v => `SET @n = ${v};\nCALL double_it(@n);\nSELECT @n AS p_n;`)) },
  { id: 'P5', setup: 'employee', stage: 'Procedures with parameters', title: 'Change data from a procedure', type: 'object',
    q: 'Create a stored procedure move_emp with IN parameters p_id (INT) and p_dept (VARCHAR(20)) that changes the department of that employee to p_dept.',
    start: '', hint: 'One UPDATE: SET dept = p_dept WHERE emp_id = p_id.',
    sol: P('move_emp', 'IN p_id INT, IN p_dept VARCHAR(20)', '  UPDATE Employee SET dept = p_dept WHERE emp_id = p_id;'),
    cases: calls([[1, 'HR'], [2, 'IT'], [3, 'Sales'], [6, 'Finance'], [4, 'IT'], [99, 'HR']].map(([i, d]) => `CALL move_emp(${i}, '${d}');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;`)) },
  { id: 'P6', setup: 'employee', stage: 'Procedures with parameters', title: 'Exam level: department pay', type: 'object',
    q: 'The finance team wants the pay bill of a department. Create a stored procedure dept_pay with an IN parameter p_dept (VARCHAR(20)) and two OUT parameters p_count (INT) and p_total (DECIMAL(12,2)) that returns the number of employees of that department and the total of their salaries.',
    start: '', hint: 'SELECT COUNT(*), SUM(salary) INTO p_count, p_total FROM Employee WHERE dept = p_dept;',
    sol: P('dept_pay', 'IN p_dept VARCHAR(20), OUT p_count INT, OUT p_total DECIMAL(12,2)', '  SELECT COUNT(*), SUM(salary) INTO p_count, p_total FROM Employee WHERE dept = p_dept;'),
    cases: [['', 'IT'], ['', 'HR'], ['', 'Finance'], [MUT.employee[1], 'Sales'], [MUT.employee[4], 'IT'], [MUT.employee[3], 'HR']].map(([m, d]) => [m, `CALL dept_pay('${d}', @c, @t);\nSELECT @c AS p_count, @t AS p_total;`]) },
  { id: 'P7', setup: 'employee', stage: 'Procedures with parameters', title: 'Exam level: department raise', type: 'object',
    q: 'A department gets a raise. Create a stored procedure raise_dept with IN parameters p_dept (VARCHAR(20)) and p_percent (DECIMAL(5,2)) that increases the salary of every employee of that department by the given percent.',
    start: '', hint: 'UPDATE Employee SET salary = salary + salary * p_percent / 100 WHERE dept = p_dept;',
    sol: P('raise_dept', 'IN p_dept VARCHAR(20), IN p_percent DECIMAL(5,2)', '  UPDATE Employee\n  SET salary = salary + salary * p_percent / 100\n  WHERE dept = p_dept;'),
    cases: calls([['IT', '10.00'], ['HR', '5.00'], ['Finance', '2.50'], ['IT', '0.00'], ['Sales', '10.00'], ['HR', '100.00']].map(([d, p]) => `CALL raise_dept('${d}', ${p});\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;`)) },

  // ---- Functions ----
  { id: 'N1', setup: 'shop', stage: 'Functions', title: 'Your first function', type: 'object', check: 'SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;',
    q: 'Create a function double_amt with a parameter p_amount (DECIMAL(8,2)) that returns twice the amount as DECIMAL(10,2). Declare it DETERMINISTIC.',
    start: Fn('double_amt', 'p_amount DECIMAL(8,2)', 'DECIMAL(10,2)', 'DETERMINISTIC', `  RETURN ${GAP};`), hint: 'p_amount * 2. A function gives back one value with RETURN.',
    sol: Fn('double_amt', 'p_amount DECIMAL(8,2)', 'DECIMAL(10,2)', 'DETERMINISTIC', '  RETURN p_amount * 2;') },
  { id: 'N2', setup: 'shop', stage: 'Functions', title: 'A function with IF', type: 'object', check: 'SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;',
    q: "Create a function is_big with a parameter p_amount (DECIMAL(8,2)) that returns a VARCHAR(3): 'Yes' when the amount is 1000 or more, otherwise 'No'. Declare it DETERMINISTIC.",
    start: Fn('is_big', 'p_amount DECIMAL(8,2)', 'VARCHAR(3)', 'DETERMINISTIC', `  IF ${GAP} THEN\n    RETURN 'Yes';\n  END IF;\n  RETURN ${GAP};`), hint: "p_amount >= 1000, and 'No'.",
    sol: Fn('is_big', 'p_amount DECIMAL(8,2)', 'VARCHAR(3)', 'DETERMINISTIC', "  IF p_amount >= 1000 THEN\n    RETURN 'Yes';\n  END IF;\n  RETURN 'No';") },
  { id: 'N3', setup: 'shop', stage: 'Functions', title: 'A function that reads a table', type: 'object', check: "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
    q: 'Create a function city_count with a parameter p_city (VARCHAR(30)) that returns the number of customers in that city as INT. Declare it READS SQL DATA.',
    start: Fn('city_count', 'p_city VARCHAR(30)', 'INT', 'READS SQL DATA', `  DECLARE v_count INT;\n  SELECT COUNT(*) INTO ${GAP} FROM Customer WHERE city = p_city;\n  RETURN ${GAP};`), hint: 'Both gaps are v_count.',
    sol: Fn('city_count', 'p_city VARCHAR(30)', 'INT', 'READS SQL DATA', '  DECLARE v_count INT;\n  SELECT COUNT(*) INTO v_count FROM Customer WHERE city = p_city;\n  RETURN v_count;') },
  { id: 'N4', setup: 'shop', stage: 'Functions', title: 'A text function, blank page', type: 'object', check: 'SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;',
    q: 'Create a function greet with a parameter p_name (VARCHAR(50)) that returns a VARCHAR(60): the word Hello, a space, and the name, for example Hello Anil Kumar. Declare it DETERMINISTIC.',
    start: '', hint: "RETURN CONCAT('Hello ', p_name);",
    sol: Fn('greet', 'p_name VARCHAR(50)', 'VARCHAR(60)', 'DETERMINISTIC', "  RETURN CONCAT('Hello ', p_name);") },
  { id: 'N5', setup: 'result', stage: 'Functions', title: 'Exam level: grade function', type: 'object', check: 'SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;',
    q: "The exam cell wants grades next to names. Create a function grade_of with a parameter p_marks (INT) that returns a CHAR(1): 'A' for 75 or more, 'B' for 40 to 74, otherwise 'F'. Declare it DETERMINISTIC.",
    start: '', hint: 'IF ... THEN RETURN ...; ELSEIF ... THEN RETURN ...; END IF; then a final RETURN.',
    sol: Fn('grade_of', 'p_marks INT', 'CHAR(1)', 'DETERMINISTIC', "  IF p_marks >= 75 THEN\n    RETURN 'A';\n  ELSEIF p_marks >= 40 THEN\n    RETURN 'B';\n  END IF;\n  RETURN 'F';") },
  { id: 'N6', setup: 'shop', stage: 'Functions', title: 'Exam level: customer total', type: 'object', check: 'SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;',
    q: 'The support team wants to know how much a customer has spent. Create a function customer_total with a parameter p_customer_id (INT) that returns the total amount of all orders of that customer as DECIMAL(10,2), and 0 when the customer has no orders. Declare it READS SQL DATA.',
    start: '', hint: 'SUM gives NULL when there are no rows: use COALESCE(SUM(amount), 0).',
    sol: Fn('customer_total', 'p_customer_id INT', 'DECIMAL(10,2)', 'READS SQL DATA', '  DECLARE v_total DECIMAL(10,2);\n  SELECT COALESCE(SUM(amount), 0) INTO v_total FROM Orders WHERE customer_id = p_customer_id;\n  RETURN v_total;') },

  // ---- Error handling ----
  { id: 'E1', setup: 'bank', stage: 'Error handling', title: 'CONTINUE handler', type: 'object', check: 'CALL dup_demo();',
    q: "Create a stored procedure dup_demo. It declares a CONTINUE HANDLER for the duplicate-key error 1062 that displays 'Duplicate' as message. It then tries to insert (102, 'Copy', 10.00) into Account, and finally displays 'End' as message.",
    start: P('dup_demo', '', `  DECLARE ${GAP} HANDLER FOR 1062\n    SELECT 'Duplicate' AS message;\n\n  INSERT INTO Account VALUES (102, 'Copy', 10.00);\n  SELECT 'End' AS message;`), hint: 'CONTINUE: after the handler runs, the procedure carries on with the next statement.',
    sol: P('dup_demo', '', "  DECLARE CONTINUE HANDLER FOR 1062\n    SELECT 'Duplicate' AS message;\n\n  INSERT INTO Account VALUES (102, 'Copy', 10.00);\n  SELECT 'End' AS message;") },
  { id: 'E2', setup: 'bank', stage: 'Error handling', title: 'EXIT handler', type: 'object', check: 'CALL safe_delete();',
    q: "Create a stored procedure safe_delete. It declares an EXIT HANDLER FOR SQLEXCEPTION that displays 'Cannot delete' as message. It then deletes account 101 from Account and, only if that works, displays 'Deleted' as message. (Account 101 has a transaction, so the delete fails.)",
    start: P('safe_delete', '', `  DECLARE ${GAP} HANDLER FOR ${GAP}\n    SELECT 'Cannot delete' AS message;\n\n  DELETE FROM Account WHERE account_id = 101;\n  SELECT 'Deleted' AS message;`), hint: 'EXIT and SQLEXCEPTION. EXIT leaves the procedure after the handler runs.',
    sol: P('safe_delete', '', "  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    SELECT 'Cannot delete' AS message;\n\n  DELETE FROM Account WHERE account_id = 101;\n  SELECT 'Deleted' AS message;") },
  { id: 'E3', setup: 'product', stage: 'Error handling', title: 'Exam level: safe insert', type: 'object', check: 'CALL add_product_safe();',
    q: "A clerk enters product 1 a second time. Create a stored procedure add_product_safe that declares a CONTINUE HANDLER for the duplicate-key error 1062 which displays 'Product already exists' (column message). The procedure must try to insert (1, 'Diary', 'Stationery', 80.00, 50) into Product and then display the number of products as total_products.",
    start: '', hint: 'Handler first, then the INSERT, then SELECT COUNT(*) AS total_products FROM Product;',
    sol: P('add_product_safe', '', "  DECLARE CONTINUE HANDLER FOR 1062\n    SELECT 'Product already exists' AS message;\n\n  INSERT INTO Product VALUES (1, 'Diary', 'Stationery', 80.00, 50);\n  SELECT COUNT(*) AS total_products FROM Product;") },

  // ---- Cursors ----
  { id: 'C1', setup: 'bank', stage: 'Cursors', title: 'A cursor loop', type: 'object', check: 'CALL count_accounts();',
    q: 'Create a stored procedure count_accounts that uses a cursor over the account_id of all accounts, counts the rows one by one in the loop, and displays the count as total. The whole cursor frame is given; fill the two gaps.',
    start: P('count_accounts', '', CUR('  DECLARE v_id INT;\n  DECLARE v_count INT DEFAULT 0;', 'SELECT account_id FROM Account', GAP, `    SET v_count = ${GAP};`, '  SELECT v_count AS total;')), hint: 'FETCH cur INTO v_id; and v_count + 1.',
    sol: P('count_accounts', '', CUR('  DECLARE v_id INT;\n  DECLARE v_count INT DEFAULT 0;', 'SELECT account_id FROM Account', 'v_id', '    SET v_count = v_count + 1;', '  SELECT v_count AS total;')) },
  { id: 'C2', setup: 'bank', stage: 'Cursors', title: 'Add up with a cursor', type: 'object', check: 'CALL low_total();',
    q: 'Create a stored procedure low_total that uses a cursor over the balance of the accounts whose balance is below 5000, adds the balances in a DECIMAL(12,2) variable, and displays the sum as low_total.',
    start: P('low_total', '', CUR('  DECLARE v_balance DECIMAL(10,2);\n  DECLARE v_total DECIMAL(12,2) DEFAULT 0;', `SELECT balance FROM Account WHERE ${GAP}`, 'v_balance', `    ${GAP}`, '  SELECT v_total AS low_total;')), hint: 'balance < 5000, and SET v_total = v_total + v_balance;',
    sol: P('low_total', '', CUR('  DECLARE v_balance DECIMAL(10,2);\n  DECLARE v_total DECIMAL(12,2) DEFAULT 0;', 'SELECT balance FROM Account WHERE balance < 5000', 'v_balance', '    SET v_total = v_total + v_balance;', '  SELECT v_total AS low_total;')) },
  { id: 'C3', setup: 'bank', stage: 'Cursors', title: 'Exam level: list with a cursor', type: 'object', check: 'CALL id_list();',
    q: 'The bank wants its account numbers in one line. Create a stored procedure id_list that declares a cursor over the account_id of all accounts ordered by account_id, reads the ids one by one in a loop (use a CONTINUE HANDLER FOR NOT FOUND) and displays all ids in one text, separated by commas (no spaces), as ids.',
    start: '', hint: 'Order of declarations: variables, cursor, handler. Then OPEN, loop with FETCH, CLOSE. Add a comma before every id except the first.',
    sol: P('id_list', '', CUR("  DECLARE v_id INT;\n  DECLARE v_text VARCHAR(500) DEFAULT '';", 'SELECT account_id FROM Account ORDER BY account_id', 'v_id', "    IF v_text <> '' THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, v_id);", '  SELECT v_text AS ids;')) },

  // ---- Triggers ----
  { id: 'T1', setup: 'result', stage: 'Triggers', title: 'Your first trigger', type: 'each',
    q: 'Create a trigger no_negative that runs BEFORE INSERT on Result and changes negative marks to 0.',
    start: TR('no_negative', 'BEFORE INSERT', 'Result', `  IF NEW.marks < 0 THEN\n    SET ${GAP} = 0;\n  END IF;`), hint: 'NEW.marks is the value about to be stored.',
    sol: TR('no_negative', 'BEFORE INSERT', 'Result', '  IF NEW.marks < 0 THEN\n    SET NEW.marks = 0;\n  END IF;'),
    cases: calls([-5, 30, 0, -100, 99, -1].map(v => `INSERT INTO Result VALUES (20, 'New Student', ${v});\nSELECT student_id, marks FROM Result WHERE student_id = 20;`)) },
  { id: 'T2', setup: 'bank', stage: 'Triggers', title: 'Change the incoming row', type: 'each',
    q: 'Create a trigger upper_name that runs BEFORE INSERT on Account and stores holder_name in capital letters.',
    start: TR('upper_name', 'BEFORE INSERT', 'Account', `  SET NEW.holder_name = ${GAP};`), hint: 'UPPER(NEW.holder_name)',
    sol: TR('upper_name', 'BEFORE INSERT', 'Account', '  SET NEW.holder_name = UPPER(NEW.holder_name);'),
    cases: calls(['ravi kumar', 'Meera', 'JOHN', 'a b c', 'Zoya Khan', 'x'].map(v => `INSERT INTO Account VALUES (300, '${v}', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;`)) },
  { id: 'T3', setup: 'bank', stage: 'Triggers', title: 'Exam level: log low balances', type: 'each',
    q: 'New accounts with little money must be noted. Create a trigger log_low that runs AFTER INSERT on Account. When the balance of the new account is below 5000, it inserts the new account_id and holder_name into Low_Balance_Log.',
    start: '', hint: 'AFTER INSERT ON Account FOR EACH ROW; inside, IF NEW.balance < 5000 THEN INSERT INTO Low_Balance_Log VALUES (NEW.account_id, NEW.holder_name); END IF;',
    sol: TR('log_low', 'AFTER INSERT', 'Account', '  IF NEW.balance < 5000 THEN\n    INSERT INTO Low_Balance_Log VALUES (NEW.account_id, NEW.holder_name);\n  END IF;'),
    cases: calls(["(200, 'New A', 100.00)", "(200, 'New B', 9000.00)", "(200, 'New C', 4999.99)", "(200, 'New D', 5000.00)", "(200, 'New E', 0.00), (201, 'New F', 7000.00), (202, 'New G', 10.00)", "(200, 'New H', 5000.01)"].map(v => `INSERT INTO Account VALUES ${v};\nSELECT * FROM Low_Balance_Log ORDER BY account_id;`)) },
  { id: 'T4', setup: 'bank', stage: 'Triggers', title: 'Exam level: guard an update', type: 'each',
    q: 'A balance must never go below zero. Create a trigger no_minus that runs BEFORE UPDATE on Account. If the new balance is below 0, it sets the new balance to 0.',
    start: '', hint: 'BEFORE UPDATE ON Account FOR EACH ROW; IF NEW.balance < 0 THEN SET NEW.balance = 0; END IF;',
    sol: TR('no_minus', 'BEFORE UPDATE', 'Account', '  IF NEW.balance < 0 THEN\n    SET NEW.balance = 0;\n  END IF;'),
    cases: calls([[5000, 102], [100, 101], [3500, 102], [20000, 103], [4200.01, 104], [1, 104]].map(([x, id]) => `UPDATE Account SET balance = balance - ${x} WHERE account_id = ${id};\nSELECT account_id, balance FROM Account ORDER BY account_id;`)) },

  // ---- Transactions ----
  { id: 'X1', setup: 'bank', stage: 'Transactions', title: 'COMMIT', type: 'each', check: 'SELECT account_id, balance FROM Account ORDER BY account_id;',
    q: 'As one transaction, move 500 from account 101 to account 103 and make it permanent.',
    start: `START TRANSACTION;\n\nUPDATE Account SET balance = balance - 500 WHERE account_id = 101;\nUPDATE Account SET balance = ${GAP} WHERE account_id = ${GAP};\n\n${GAP};`, hint: 'Add 500 to account 103, then COMMIT.',
    sol: 'START TRANSACTION;\n\nUPDATE Account SET balance = balance - 500 WHERE account_id = 101;\nUPDATE Account SET balance = balance + 500 WHERE account_id = 103;\n\nCOMMIT;' },
  { id: 'X2', setup: 'bank', stage: 'Transactions', title: 'ROLLBACK', type: 'each', check: 'SELECT COUNT(*) AS txn_rows FROM Txn;',
    q: 'Start a transaction, delete every row of Txn, and then undo the delete with ROLLBACK so that no row is lost.',
    start: `START TRANSACTION;

DELETE FROM Txn;

${GAP};`, hint: 'ROLLBACK undoes everything since START TRANSACTION.',
    sol: 'START TRANSACTION;\n\nDELETE FROM Txn;\n\nROLLBACK;' },
  { id: 'X3', setup: 'bank', stage: 'Transactions', title: 'Exam level: SAVEPOINT', type: 'each', check: 'SELECT account_id, balance FROM Account ORDER BY account_id;',
    q: 'In one transaction: add 1000 to account 101, create a savepoint sp1, add 1000 to account 103, roll back to sp1, and commit. Only account 101 should change.',
    start: '', hint: 'START TRANSACTION; UPDATE ...; SAVEPOINT sp1; UPDATE ...; ROLLBACK TO sp1; COMMIT;',
    sol: 'START TRANSACTION;\n\nUPDATE Account SET balance = balance + 1000 WHERE account_id = 101;\nSAVEPOINT sp1;\n\nUPDATE Account SET balance = balance + 1000 WHERE account_id = 103;\nROLLBACK TO sp1;\n\nCOMMIT;' },
];
// Same script layout as tpScript() in app.js: keep the two in step.
function script(q, code, ks) {
  const setup = TP.setups[q.setup] + '\n', mk = k => `SELECT '---CASE ${k + 1}---' AS '';\n`;
  let out = TP.pre + '\n';
  if (q.type === 'object') out += setup + '\n' + code + '\nDELIMITER ;\n';
  for (const k of ks) {
    const c = q.cases[k];
    if (q.type === 'object') out += mk(k) + setup + c.mut + '\n' + c.check + '\n';
    else if (q.type === 'each') out += setup + c.mut + '\n' + code + '\nDELIMITER ;\n' + mk(k) + c.check + '\n';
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
  const out = [], used = {};
  for (const s of STEPS) {
    if (s.photo) { const p = photo[s.photo]; p.stage = s.stage; p.tp = true; out.push(p); used[s.photo] = true; continue; }
    const q = { n: s.id, setup: s.setup, stage: s.stage, title: s.title, syl: true, q: s.q, start: s.start, hint: s.hint, sol: s.sol, type: s.type };
    const pairs = s.cases || MUT[s.setup].map(m => [m, s.check || '']);
    q.cases = pairs.map(([mut, check]) => ({ mut, check }));
    if (s.start && s.start.indexOf(GAP) < 0) throw new Error(s.id + ': starter has no gap');
    const d = await run(script(q, q.sol, q.cases.map((_, k) => k)));
    if (d.stderr || d.result !== 'success') throw new Error(`${s.id} failed: ${d.stderr}`);
    const seg = split(d.stdout);
    q.cases.forEach((c, k) => { if (seg[k + 1] === undefined) throw new Error(`${s.id} case ${k + 1} missing`); c.expected = tidy(seg[k + 1]); });
    console.log(`${s.id} ${q.type} distinct ${new Set(q.cases.map(c => c.expected)).size}/${q.cases.length} | ${JSON.stringify(q.cases[0].expected).slice(0, 70)}`);
    out.push(q);
    await sleep(300);
  }
  // the rest of the photographed practice questions: optional extras after the flow
  Object.keys(photo).map(Number).sort((a, b) => a - b).forEach(n => {
    if (used[n]) return;
    const p = photo[n]; p.tp = true; p.extra = true;
    p.stage = p.syl ? 'Extra: the practice questions from your photos' : 'Extra: practice questions outside the ST2 syllabus';
    out.push(p);
  });
  out.sort((a, b) => (a.extra ? (a.syl ? 1 : 2) : 0) - (b.extra ? (b.syl ? 1 : 2) : 0));
  TP.questions = out;
  fs.writeFileSync(FILE, '// The step-by-step SQL flow, built by tools-build-ladder.js. Steps climb to exam level; questions with tp:true are the photographed practice questions.\n' +
    '// expected = output of the model solution on real MySQL 8.0.\n' +
    'window.TESTPAD = ' + JSON.stringify(TP, null, 1) + ';\n');
  console.log('wrote', out.length, 'questions:', out.filter(q => !q.extra).length, 'in the flow');
})().catch(e => { console.error('BUILD FAILED:', e.message); process.exit(1); });
