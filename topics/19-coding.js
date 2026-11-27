// Coding questions (3 marks each in CE2). Shape: { l, q: task, sol: model solution, w: [key points] }.
// The site cannot run MySQL, so these are self-marked against the model solution.
window.SETUP_SQL = `CREATE DATABASE IF NOT EXISTS ce2_practice;
USE ce2_practice;

DROP TABLE IF EXISTS student_log, student, account;

CREATE TABLE student (
  id    INT PRIMARY KEY,
  name  VARCHAR(50),
  dept  VARCHAR(10),
  marks INT
);

CREATE TABLE account (
  id      INT PRIMARY KEY,
  name    VARCHAR(50),
  balance DECIMAL(10,2)
);

CREATE TABLE student_log (
  log_id     INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  action     VARCHAR(20),
  log_time   DATETIME
);

INSERT INTO student VALUES
  (1, 'Ravi', 'CSE', 82), (2, 'Asha', 'CSE', 91), (3, 'Karan', 'ECE', 67),
  (4, 'Meera', 'ECE', 35), (5, 'Zoya', 'ME', 74);

INSERT INTO account VALUES (1, 'Ravi', 5000.00), (2, 'Asha', 3000.00);
`;

(function () {
  var T = "Tables:\nstudent(id, name, dept, marks)\n\n";
  var A = "Table:\naccount(id, name, balance)\n\n";
  var L = "Tables:\nstudent(id, name, dept, marks)\nstudent_log(log_id, student_id, action, log_time)\n\n";

  TOPICS.push({ id: 'c-views', lect: 14, title: 'Coding: Views', sub: 'Write the view statements yourself', questions: [
    { l: 1, q: T + "Create a view cse_students that shows the id, name and marks of students in the 'CSE' department. Then display everything in the view.",
      sol: "CREATE VIEW cse_students AS\nSELECT id, name, marks\nFROM student\nWHERE dept = 'CSE';\n\nSELECT * FROM cse_students;",
      w: ["CREATE VIEW name AS followed by a complete SELECT.", "The view is queried exactly like a table."] },
    { l: 2, q: T + "The view cse_students already exists. Change it, without dropping it, so that it shows only CSE students with marks of 40 or more.",
      sol: "CREATE OR REPLACE VIEW cse_students AS\nSELECT id, name, marks\nFROM student\nWHERE dept = 'CSE' AND marks >= 40;",
      w: ["CREATE OR REPLACE VIEW redefines an existing view.", "ALTER VIEW cse_students AS SELECT ... is also accepted."] },
    { l: 2, q: T + "Using the view cse_students(id, name, marks), set the marks of the student with id 1 to 90. Which table really changes?",
      sol: "UPDATE cse_students\nSET marks = 90\nWHERE id = 1;\n\n-- The row in the base table student is what changes.",
      w: ["A simple one-table view is updatable, and the UPDATE is passed on to the base table."] },
    { l: 2, q: T + "Create a view dept_summary that shows each department with its number of students and average marks.",
      sol: "CREATE VIEW dept_summary AS\nSELECT dept, COUNT(*) AS total_students, AVG(marks) AS avg_marks\nFROM student\nGROUP BY dept;",
      w: ["Give the aggregate columns names with AS.", "Because it uses GROUP BY and aggregates, this view is read-only."] },
    { l: 2, q: T + "Create a view passed_students of students with marks >= 40, such that nobody can insert or update a row through the view that has marks below 40. Then drop the view.",
      sol: "CREATE VIEW passed_students AS\nSELECT id, name, dept, marks\nFROM student\nWHERE marks >= 40\nWITH CHECK OPTION;\n\nDROP VIEW passed_students;",
      w: ["WITH CHECK OPTION rejects changes that would make the row fall outside the view's WHERE condition.", "DROP VIEW removes only the view, not the data."] }
  ] });

  TOPICS.push({ id: 'c-index', lect: 18, title: 'Coding: Indexes', sub: 'Create, show and drop indexes', questions: [
    { l: 1, q: T + "Create an index idx_name on the name column of student, then list all indexes of the table.",
      sol: "CREATE INDEX idx_name ON student(name);\n\nSHOW INDEX FROM student;",
      w: ["Syntax: CREATE INDEX index_name ON table(column);", "SHOW INDEX FROM table lists them, including PRIMARY."] },
    { l: 2, q: T + "Create a composite index idx_dept_marks on (dept, marks), and then remove the index idx_name.",
      sol: "CREATE INDEX idx_dept_marks ON student(dept, marks);\n\nDROP INDEX idx_name ON student;",
      w: ["A composite index lists several columns in order.", "In MySQL, DROP INDEX needs ON table_name."] },
    { l: 2, q: A + "Make sure no two accounts can have the same name, using an index.",
      sol: "CREATE UNIQUE INDEX idx_acc_name ON account(name);",
      w: ["A UNIQUE index both speeds up lookups and rejects duplicate values."] }
  ] });

  TOPICS.push({ id: 'c-block', lect: 20, title: 'Coding: Stored Program Block and Variables', sub: 'DELIMITER, BEGIN...END, DECLARE, SET, SELECT INTO', questions: [
    { l: 2, q: T + "Write a procedure show_total() that declares a local variable, stores the number of students in it, and displays it. Then run it.",
      sol: "DELIMITER //\nCREATE PROCEDURE show_total()\nBEGIN\n  DECLARE total INT DEFAULT 0;\n  SELECT COUNT(*) INTO total FROM student;\n  SELECT total AS total_students;\nEND //\nDELIMITER ;\n\nCALL show_total();",
      w: ["DELIMITER // before and DELIMITER ; after.", "DECLARE is the first statement inside BEGIN.", "SELECT ... INTO stores a query result in the variable."] },
    { l: 2, q: T + "Write a procedure marks_gap() that declares two variables, stores the highest marks in one and the lowest in the other, and displays their difference.",
      sol: "DELIMITER //\nCREATE PROCEDURE marks_gap()\nBEGIN\n  DECLARE hi INT;\n  DECLARE lo INT;\n  SELECT MAX(marks), MIN(marks) INTO hi, lo FROM student;\n  SELECT hi - lo AS gap;\nEND //\nDELIMITER ;\n\nCALL marks_gap();",
      w: ["One SELECT can fill several variables: SELECT a, b INTO x, y.", "All DECLAREs come before any other statement."] }
  ] });

  TOPICS.push({ id: 'c-flow', lect: 21, title: 'Coding: Control Flow', sub: 'IF, CASE, WHILE, REPEAT, LOOP inside procedures', questions: [
    { l: 2, q: "Write a procedure show_grade(IN p_marks INT) that displays 'A' for marks >= 90, 'B' for marks >= 75, and 'C' otherwise. Use IF.",
      sol: "DELIMITER //\nCREATE PROCEDURE show_grade(IN p_marks INT)\nBEGIN\n  DECLARE g CHAR(1);\n  IF p_marks >= 90 THEN\n    SET g = 'A';\n  ELSEIF p_marks >= 75 THEN\n    SET g = 'B';\n  ELSE\n    SET g = 'C';\n  END IF;\n  SELECT g AS grade;\nEND //\nDELIMITER ;\n\nCALL show_grade(80);",
      w: ["ELSEIF is one word.", "The statement ends with END IF;"] },
    { l: 2, q: "Write a procedure sum_to(IN n INT) that uses a WHILE loop to add the numbers 1 to n and displays the sum.",
      sol: "DELIMITER //\nCREATE PROCEDURE sum_to(IN n INT)\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  WHILE i <= n DO\n    SET s = s + i;\n    SET i = i + 1;\n  END WHILE;\n  SELECT s AS total;\nEND //\nDELIMITER ;\n\nCALL sum_to(5);   -- 15",
      w: ["WHILE condition DO ... END WHILE;", "Give the counter and the sum DEFAULT values, otherwise they are NULL.", "Do not forget to increase the counter."] },
    { l: 2, q: "Write a procedure factorial(IN n INT) that uses a REPEAT loop to compute n! and displays it. Assume n >= 1.",
      sol: "DELIMITER //\nCREATE PROCEDURE factorial(IN n INT)\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE f BIGINT DEFAULT 1;\n  REPEAT\n    SET f = f * i;\n    SET i = i + 1;\n  UNTIL i > n END REPEAT;\n  SELECT f AS factorial;\nEND //\nDELIMITER ;\n\nCALL factorial(5);   -- 120",
      w: ["REPEAT ... UNTIL condition END REPEAT;", "There is no semicolon after the UNTIL condition.", "The loop stops when the condition becomes TRUE."] },
    { l: 3, q: "Write a procedure sum_even(IN n INT) that uses LOOP with LEAVE and ITERATE to add the even numbers from 1 to n and displays the sum.",
      sol: "DELIMITER //\nCREATE PROCEDURE sum_even(IN n INT)\nBEGIN\n  DECLARE i INT DEFAULT 0;\n  DECLARE s INT DEFAULT 0;\n  my_loop: LOOP\n    SET i = i + 1;\n    IF i > n THEN\n      LEAVE my_loop;\n    END IF;\n    IF i % 2 = 1 THEN\n      ITERATE my_loop;\n    END IF;\n    SET s = s + i;\n  END LOOP my_loop;\n  SELECT s AS sum_even;\nEND //\nDELIMITER ;\n\nCALL sum_even(10);   -- 30",
      w: ["The loop needs a label so LEAVE and ITERATE can name it.", "LEAVE exits the loop; ITERATE jumps to the next round.", "Increase the counter before ITERATE, or the loop never ends."] },
    { l: 2, q: "Write a procedure day_type(IN d INT) that uses CASE to display 'Weekday' for 1 to 5, 'Weekend' for 6 and 7, and 'Invalid' for anything else.",
      sol: "DELIMITER //\nCREATE PROCEDURE day_type(IN d INT)\nBEGIN\n  CASE\n    WHEN d BETWEEN 1 AND 5 THEN SELECT 'Weekday' AS result;\n    WHEN d IN (6, 7) THEN SELECT 'Weekend' AS result;\n    ELSE SELECT 'Invalid' AS result;\n  END CASE;\nEND //\nDELIMITER ;\n\nCALL day_type(6);",
      w: ["A CASE statement ends with END CASE;", "Always include ELSE: with no match and no ELSE, MySQL raises an error."] }
  ] });

  TOPICS.push({ id: 'c-cursor', lect: 22, title: 'Coding: Cursors and Error Handling', sub: 'The full cursor loop and handlers', questions: [
    { l: 3, q: T + "Write a procedure list_names() that uses a cursor to read every student's name and builds one string of all names separated by spaces, then displays it.",
      sol: "DELIMITER //\nCREATE PROCEDURE list_names()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_name VARCHAR(50);\n  DECLARE result VARCHAR(1000) DEFAULT '';\n  DECLARE cur CURSOR FOR SELECT name FROM student;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_name;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    SET result = CONCAT(result, v_name, ' ');\n  END LOOP;\n  CLOSE cur;\n\n  SELECT result AS all_names;\nEND //\nDELIMITER ;\n\nCALL list_names();",
      w: ["Declaration order: variables, then the cursor, then the handler.", "The NOT FOUND handler sets a flag when the rows run out.", "Check the flag right after FETCH, before using the row.", "OPEN before the loop, CLOSE after it."] },
    { l: 3, q: T + "Write a procedure total_marks() that uses a cursor to add up the marks of all students and displays the total. (Do not use SUM.)",
      sol: "DELIMITER //\nCREATE PROCEDURE total_marks()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_marks INT;\n  DECLARE total INT DEFAULT 0;\n  DECLARE cur CURSOR FOR SELECT marks FROM student;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_marks;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    SET total = total + v_marks;\n  END LOOP;\n  CLOSE cur;\n\n  SELECT total AS total_marks;\nEND //\nDELIMITER ;\n\nCALL total_marks();",
      w: ["total needs DEFAULT 0, otherwise NULL + marks stays NULL.", "Same four steps every time: DECLARE, OPEN, FETCH in a loop, CLOSE."] },
    { l: 3, q: T + "Write a procedure safe_add(IN p_id INT, IN p_name VARCHAR(50)) that inserts a student. If the insert fails (for example a duplicate id), it must display 'Insert failed' instead of crashing.",
      sol: "DELIMITER //\nCREATE PROCEDURE safe_add(IN p_id INT, IN p_name VARCHAR(50))\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    SELECT 'Insert failed' AS msg;\n\n  INSERT INTO student(id, name) VALUES (p_id, p_name);\n  SELECT 'Inserted' AS msg;\nEND //\nDELIMITER ;\n\nCALL safe_add(1, 'Test');   -- id 1 exists: Insert failed",
      w: ["EXIT HANDLER FOR SQLEXCEPTION catches any error and then leaves the block.", "Because it exits, 'Inserted' is not shown after a failure.", "The handler is declared before the statements it protects."] }
  ] });

  TOPICS.push({ id: 'c-proc', lect: 23, title: 'Coding: Stored Procedures with Parameters', sub: 'IN, OUT and INOUT, and how to CALL them', questions: [
    { l: 1, q: T + "Write a procedure students_of(IN p_dept VARCHAR(10)) that displays all students of the given department. Call it for 'CSE'.",
      sol: "DELIMITER //\nCREATE PROCEDURE students_of(IN p_dept VARCHAR(10))\nBEGIN\n  SELECT * FROM student WHERE dept = p_dept;\nEND //\nDELIMITER ;\n\nCALL students_of('CSE');",
      w: ["Name the parameter differently from the column (p_dept, not dept), or the WHERE compares the column with itself."] },
    { l: 2, q: T + "Write a procedure count_dept(IN p_dept VARCHAR(10), OUT p_count INT) that returns the number of students in a department. Call it for 'ECE' and display the result.",
      sol: "DELIMITER //\nCREATE PROCEDURE count_dept(IN p_dept VARCHAR(10), OUT p_count INT)\nBEGIN\n  SELECT COUNT(*) INTO p_count FROM student WHERE dept = p_dept;\nEND //\nDELIMITER ;\n\nCALL count_dept('ECE', @n);\nSELECT @n;",
      w: ["Fill the OUT parameter with SELECT ... INTO or SET.", "Pass a user variable (@n) for the OUT parameter and read it after the CALL."] },
    { l: 2, q: "Write a procedure add_bonus(INOUT p_marks INT) that adds 5 to the marks but never lets them go above 100. Show how to call it for 97.",
      sol: "DELIMITER //\nCREATE PROCEDURE add_bonus(INOUT p_marks INT)\nBEGIN\n  SET p_marks = p_marks + 5;\n  IF p_marks > 100 THEN\n    SET p_marks = 100;\n  END IF;\nEND //\nDELIMITER ;\n\nSET @m = 97;\nCALL add_bonus(@m);\nSELECT @m;   -- 100",
      w: ["INOUT takes the caller's value in and sends the changed value back.", "Set the variable before the CALL, read it after."] },
    { l: 2, q: T + "Write a procedure min_max(OUT p_min INT, OUT p_max INT) that returns the lowest and highest marks. Call it and display both.",
      sol: "DELIMITER //\nCREATE PROCEDURE min_max(OUT p_min INT, OUT p_max INT)\nBEGIN\n  SELECT MIN(marks), MAX(marks) INTO p_min, p_max FROM student;\nEND //\nDELIMITER ;\n\nCALL min_max(@lo, @hi);\nSELECT @lo, @hi;",
      w: ["A procedure can return several values through several OUT parameters. A function cannot."] },
    { l: 2, q: T + "Write a procedure add_student(IN p_id INT, IN p_name VARCHAR(50), IN p_dept VARCHAR(10), IN p_marks INT) that inserts a row into student. Call it once, then remove the procedure.",
      sol: "DELIMITER //\nCREATE PROCEDURE add_student(IN p_id INT, IN p_name VARCHAR(50), IN p_dept VARCHAR(10), IN p_marks INT)\nBEGIN\n  INSERT INTO student(id, name, dept, marks)\n  VALUES (p_id, p_name, p_dept, p_marks);\nEND //\nDELIMITER ;\n\nCALL add_student(6, 'Dev', 'CSE', 58);\n\nDROP PROCEDURE add_student;",
      w: ["Arguments in CALL go in the same order as the parameters.", "DROP PROCEDURE takes the name without brackets."] }
  ] });

  TOPICS.push({ id: 'c-func', lect: 24, title: 'Coding: Stored Functions', sub: 'RETURNS, RETURN, and using a function in a query', questions: [
    { l: 1, q: "Write a function square(n INT) that returns n × n. Use it to display the square of 7.",
      sol: "DELIMITER //\nCREATE FUNCTION square(n INT) RETURNS INT\nDETERMINISTIC\nBEGIN\n  RETURN n * n;\nEND //\nDELIMITER ;\n\nSELECT square(7);   -- 49",
      w: ["RETURNS type in the header, RETURN value in the body.", "A function is used inside SELECT, never with CALL.", "DETERMINISTIC: same input always gives the same output."] },
    { l: 2, q: T + "Write a function grade(p_marks INT) that returns 'A' for marks >= 90, 'B' for >= 75, 'C' otherwise. Use it to show every student's name with their grade.",
      sol: "DELIMITER //\nCREATE FUNCTION grade(p_marks INT) RETURNS CHAR(1)\nDETERMINISTIC\nBEGIN\n  IF p_marks >= 90 THEN\n    RETURN 'A';\n  ELSEIF p_marks >= 75 THEN\n    RETURN 'B';\n  END IF;\n  RETURN 'C';\nEND //\nDELIMITER ;\n\nSELECT name, grade(marks) AS grade FROM student;",
      w: ["Every path must reach a RETURN.", "Function parameters have no IN/OUT keyword.", "The function is called once per row in the SELECT."] },
    { l: 2, q: T + "Write a function dept_count(p_dept VARCHAR(10)) that returns how many students are in that department. Display the count for 'CSE'.",
      sol: "DELIMITER //\nCREATE FUNCTION dept_count(p_dept VARCHAR(10)) RETURNS INT\nREADS SQL DATA\nBEGIN\n  DECLARE c INT;\n  SELECT COUNT(*) INTO c FROM student WHERE dept = p_dept;\n  RETURN c;\nEND //\nDELIMITER ;\n\nSELECT dept_count('CSE');",
      w: ["A function that reads tables is declared READS SQL DATA.", "Inside a function use SELECT ... INTO; a SELECT that outputs rows is not allowed."] },
    { l: 2, q: T + "Write a function result_of(p_marks INT) that returns 'PASS' if marks are 40 or more and 'FAIL' otherwise. Use it to list only the students who failed. Then remove the function.",
      sol: "DELIMITER //\nCREATE FUNCTION result_of(p_marks INT) RETURNS VARCHAR(4)\nDETERMINISTIC\nBEGIN\n  IF p_marks >= 40 THEN\n    RETURN 'PASS';\n  END IF;\n  RETURN 'FAIL';\nEND //\nDELIMITER ;\n\nSELECT name, marks FROM student WHERE result_of(marks) = 'FAIL';\n\nDROP FUNCTION result_of;",
      w: ["A function can be used in WHERE, which a procedure cannot.", "RETURNS VARCHAR(4) must be long enough for the value."] }
  ] });

  TOPICS.push({ id: 'c-trigger', lect: 25, title: 'Coding: Triggers', sub: 'BEFORE and AFTER triggers with NEW and OLD', questions: [
    { l: 2, q: T + "Write a trigger fix_marks that runs before a student is inserted and forces marks into the range 0 to 100 (below 0 becomes 0, above 100 becomes 100).",
      sol: "DELIMITER //\nCREATE TRIGGER fix_marks\nBEFORE INSERT ON student\nFOR EACH ROW\nBEGIN\n  IF NEW.marks < 0 THEN\n    SET NEW.marks = 0;\n  ELSEIF NEW.marks > 100 THEN\n    SET NEW.marks = 100;\n  END IF;\nEND //\nDELIMITER ;",
      w: ["Changing NEW is only possible in a BEFORE trigger.", "Header order: name, timing, event, ON table, FOR EACH ROW."] },
    { l: 2, q: L + "Write a trigger log_insert that, after a student is inserted, adds a row to student_log with the student's id, the action 'INSERT' and the current time.",
      sol: "DELIMITER //\nCREATE TRIGGER log_insert\nAFTER INSERT ON student\nFOR EACH ROW\nBEGIN\n  INSERT INTO student_log(student_id, action, log_time)\n  VALUES (NEW.id, 'INSERT', NOW());\nEND //\nDELIMITER ;",
      w: ["Logging goes in an AFTER trigger.", "In an INSERT trigger only NEW exists."] },
    { l: 2, q: L + "Write a trigger log_delete that, after a student is deleted, adds a row to student_log with that student's id and the action 'DELETE'.",
      sol: "DELIMITER //\nCREATE TRIGGER log_delete\nAFTER DELETE ON student\nFOR EACH ROW\nBEGIN\n  INSERT INTO student_log(student_id, action, log_time)\n  VALUES (OLD.id, 'DELETE', NOW());\nEND //\nDELIMITER ;",
      w: ["In a DELETE trigger only OLD exists, so use OLD.id."] },
    { l: 3, q: T + "Write a trigger no_decrease that stops any UPDATE that tries to lower a student's marks, with the error message 'Marks cannot be decreased'.",
      sol: "DELIMITER //\nCREATE TRIGGER no_decrease\nBEFORE UPDATE ON student\nFOR EACH ROW\nBEGIN\n  IF NEW.marks < OLD.marks THEN\n    SIGNAL SQLSTATE '45000'\n      SET MESSAGE_TEXT = 'Marks cannot be decreased';\n  END IF;\nEND //\nDELIMITER ;",
      w: ["An UPDATE trigger has both OLD (before) and NEW (after).", "SIGNAL SQLSTATE '45000' raises an error, which cancels the UPDATE.", "Use BEFORE so the bad change never happens."] },
    { l: 2, q: T + "Write a trigger upper_dept that stores the department in capital letters whenever a student is inserted. Then show how to remove the trigger.",
      sol: "DELIMITER //\nCREATE TRIGGER upper_dept\nBEFORE INSERT ON student\nFOR EACH ROW\nBEGIN\n  SET NEW.dept = UPPER(NEW.dept);\nEND //\nDELIMITER ;\n\nDROP TRIGGER upper_dept;",
      w: ["SET NEW.column = ... changes the value about to be stored.", "A trigger is never called; it fires on its own event."] }
  ] });

  TOPICS.push({ id: 'c-txn', lect: 26, title: 'Coding: Transactions', sub: 'START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT', questions: [
    { l: 1, q: A + "Transfer 500 from account 1 to account 2 as a single transaction and make it permanent.",
      sol: "START TRANSACTION;\n\nUPDATE account SET balance = balance - 500 WHERE id = 1;\nUPDATE account SET balance = balance + 500 WHERE id = 2;\n\nCOMMIT;",
      w: ["Both updates sit between START TRANSACTION and COMMIT, so they succeed or fail together (atomicity)."] },
    { l: 2, q: A + "Start a transaction, delete all rows from account, check the table, and then undo the delete.",
      sol: "START TRANSACTION;\n\nDELETE FROM account;\nSELECT * FROM account;   -- empty inside the transaction\n\nROLLBACK;\n\nSELECT * FROM account;   -- rows are back",
      w: ["ROLLBACK undoes everything since START TRANSACTION.", "It only works before COMMIT."] },
    { l: 2, q: A + "In one transaction: add 1000 to account 1, create a savepoint, add 1000 to account 2, undo only the second update, and commit.",
      sol: "START TRANSACTION;\n\nUPDATE account SET balance = balance + 1000 WHERE id = 1;\nSAVEPOINT after_first;\n\nUPDATE account SET balance = balance + 1000 WHERE id = 2;\nROLLBACK TO after_first;\n\nCOMMIT;   -- only account 1 changed",
      w: ["SAVEPOINT name marks a point inside the transaction.", "ROLLBACK TO name undoes only what came after it; the transaction stays open."] },
    { l: 3, q: A + "Write a procedure transfer(IN p_from INT, IN p_to INT, IN p_amt DECIMAL(10,2)) that moves money between two accounts in a transaction. If any error occurs, it must roll back and display 'Transfer failed'.",
      sol: "DELIMITER //\nCREATE PROCEDURE transfer(IN p_from INT, IN p_to INT, IN p_amt DECIMAL(10,2))\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n  BEGIN\n    ROLLBACK;\n    SELECT 'Transfer failed' AS msg;\n  END;\n\n  START TRANSACTION;\n  UPDATE account SET balance = balance - p_amt WHERE id = p_from;\n  UPDATE account SET balance = balance + p_amt WHERE id = p_to;\n  COMMIT;\n\n  SELECT 'Transfer done' AS msg;\nEND //\nDELIMITER ;\n\nCALL transfer(1, 2, 500);",
      w: ["The handler's own BEGIN...END lets it run two statements.", "On any error: ROLLBACK, show the message, and exit the procedure.", "COMMIT is reached only if both updates worked."] }
  ] });
})();
