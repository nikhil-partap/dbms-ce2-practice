// TestPad practice set: 39 SQL questions given by the faculty, transcribed from photos.
// Each runnable question has 6 test cases; expected = output of the model solution on real MySQL 8.0 (built by tools-build-testcases.js).
window.TESTPAD = {
 "pre": "SET default_storage_engine = InnoDB;",
 "setups": {
  "clubs": "DROP TABLE IF EXISTS Event_Registration;\nDROP TABLE IF EXISTS Music_Club;\nDROP TABLE IF EXISTS Coding_Club;\nDROP TABLE IF EXISTS Student;\n\nCREATE TABLE Student (\n  student_id INT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  dept VARCHAR(20)\n);\n\nINSERT INTO Student VALUES\n  (101, 'Aarav Sharma', 'CSE'),\n  (102, 'Simran Kaur', 'CSE'),\n  (103, 'Rohan Verma', 'IT'),\n  (104, 'Priya Singh', 'IT'),\n  (105, 'Karan Mehta', 'ECE'),\n  (106, 'Neha Gupta', 'CSE'),\n  (107, 'Aditya Rao', 'ME'),\n  (108, 'Manpreet Kaur', 'ECE');\n\nCREATE TABLE Coding_Club (\n  student_id INT PRIMARY KEY,\n  name VARCHAR(50),\n  FOREIGN KEY (student_id) REFERENCES Student(student_id)\n);\n\nINSERT INTO Coding_Club VALUES\n  (101, 'Aarav Sharma'),\n  (102, 'Simran Kaur'),\n  (103, 'Rohan Verma'),\n  (106, 'Neha Gupta');\n\nCREATE TABLE Music_Club (\n  student_id INT PRIMARY KEY,\n  name VARCHAR(50),\n  FOREIGN KEY (student_id) REFERENCES Student(student_id)\n);\n\nINSERT INTO Music_Club VALUES\n  (102, 'Simran Kaur'),\n  (104, 'Priya Singh'),\n  (106, 'Neha Gupta'),\n  (108, 'Manpreet Kaur');\n\nCREATE TABLE Event_Registration (\n  reg_id INT PRIMARY KEY,\n  student_id INT,\n  event_name VARCHAR(30),\n  FOREIGN KEY (student_id) REFERENCES Student(student_id)\n);\n\nINSERT INTO Event_Registration VALUES\n  (1, 101, 'Hackathon'),\n  (2, 102, 'Hackathon'),\n  (3, 103, 'Quiz'),\n  (4, 102, 'Quiz'),\n  (5, 106, 'Hackathon'),\n  (6, 106, 'Quiz'),\n  (7, 104, 'Dance');",
  "product": "DROP TABLE IF EXISTS Product;\n\nCREATE TABLE Product (\n  product_id INT PRIMARY KEY,\n  product_name VARCHAR(50),\n  category VARCHAR(30),\n  price DECIMAL(8,2),\n  stock INT\n);\n\nINSERT INTO Product VALUES\n  (1, 'Notebook', 'Stationery', 50.00, 120),\n  (2, 'Pen Pack', 'Stationery', 30.00, 200),\n  (3, 'Water Bottle', 'Home', 250.00, 40),\n  (4, 'Backpack', 'Bags', 899.00, 15),\n  (5, 'Desk Lamp', 'Home', 450.00, 25),\n  (6, 'Headphones', 'Electronics', 1299.00, 10);",
  "result": "DROP TABLE IF EXISTS Result;\n\nCREATE TABLE Result (\n  student_id INT PRIMARY KEY,\n  student_name VARCHAR(50),\n  marks INT\n);\n\nINSERT INTO Result VALUES\n  (1, 'Aman Gupta', 85),\n  (2, 'Bhavna Rao', 72),\n  (3, 'Chirag Jain', 38),\n  (4, 'Divya Nair', 91),\n  (5, 'Esha Kapoor', 55),\n  (6, 'Farhan Ali', 40);",
  "bank": "DROP TABLE IF EXISTS Low_Balance_Log;\nDROP TABLE IF EXISTS Txn;\nDROP TABLE IF EXISTS Account;\n\nCREATE TABLE Account (\n  account_id INT PRIMARY KEY,\n  holder_name VARCHAR(50) NOT NULL,\n  balance DECIMAL(10,2)\n);\n\nINSERT INTO Account VALUES\n  (101, 'Anita Sharma', 12000.00),\n  (102, 'Bharat Singh', 3500.00),\n  (103, 'Chetan Rao', 8000.00),\n  (104, 'Deepa Nair', 4200.00);\n\nCREATE TABLE Txn (\n  txn_id INT PRIMARY KEY,\n  account_id INT,\n  amount DECIMAL(10,2),\n  FOREIGN KEY (account_id) REFERENCES Account(account_id)\n);\n\nINSERT INTO Txn VALUES\n  (1, 101, 2000.00),\n  (2, 103, 1500.00);\n\nCREATE TABLE Low_Balance_Log (\n  account_id INT,\n  holder_name VARCHAR(50)\n);",
  "employee": "DROP TABLE IF EXISTS Employee;\n\nCREATE TABLE Employee (\n  emp_id INT PRIMARY KEY,\n  emp_name VARCHAR(50),\n  dept VARCHAR(20),\n  salary DECIMAL(10,2)\n);\n\nINSERT INTO Employee VALUES\n  (1, 'Rahul Verma', 'IT', 45000.00),\n  (2, 'Sneha Kapoor', 'HR', 38000.00),\n  (3, 'Amit Joshi', 'IT', 52000.00),\n  (4, 'Pooja Menon', 'Finance', 41000.00),\n  (5, 'Vikas Rana', 'IT', 30000.00),\n  (6, 'Kavita Sethi', 'HR', 36000.00);",
  "shop": "DROP TABLE IF EXISTS Orders;\nDROP TABLE IF EXISTS Customer;\n\nCREATE TABLE Customer (\n  customer_id INT PRIMARY KEY,\n  customer_name VARCHAR(50),\n  city VARCHAR(30)\n);\n\nINSERT INTO Customer VALUES\n  (1, 'Anil Kumar', 'Delhi'),\n  (2, 'Bina Shah', 'Mumbai'),\n  (3, 'Charu Jain', 'Delhi'),\n  (4, 'Dev Patel', 'Surat'),\n  (5, 'Esha Rao', 'Mumbai');\n\nCREATE TABLE Orders (\n  order_id INT PRIMARY KEY,\n  customer_id INT,\n  amount DECIMAL(8,2),\n  status VARCHAR(15),\n  FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)\n);\n\nINSERT INTO Orders VALUES\n  (1, 1, 1200.00, 'Delivered'),\n  (2, 1, 800.00, 'Pending'),\n  (3, 2, 2500.00, 'Delivered'),\n  (4, 3, 450.00, 'Cancelled'),\n  (5, 3, 1500.00, 'Delivered'),\n  (6, 4, 600.00, 'Pending'),\n  (7, 2, 300.00, 'Delivered');"
 },
 "questions": [
  {
   "n": 1,
   "setup": "clubs",
   "topic": "Set operations",
   "syl": false,
   "q": "Sunrise College is organising its annual fest. The fest coordinator wants one list of students who are members of the Coding Club or the Music Club. Write a query using UNION to display the name of every such student once, sorted by name.",
   "sol": "SELECT name FROM Coding_Club\nUNION\nSELECT name FROM Music_Club\nORDER BY name;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "name\nAarav Sharma\nManpreet Kaur\nNeha Gupta\nPriya Singh\nRohan Verma\nSimran Kaur"
    },
    {
     "mut": "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
     "check": "",
     "expected": "name\nAarav Sharma\nKaran Mehta\nManpreet Kaur\nNeha Gupta\nPriya Singh\nRohan Verma\nSimran Kaur"
    },
    {
     "mut": "DELETE FROM Music_Club;",
     "check": "",
     "expected": "name\nAarav Sharma\nNeha Gupta\nRohan Verma\nSimran Kaur"
    },
    {
     "mut": "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
     "check": "",
     "expected": "name\nAarav Sharma\nManpreet Kaur\nNeha Gupta\nPriya Singh\nRohan Verma\nSimran Kaur"
    },
    {
     "mut": "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
     "check": "",
     "expected": "name\nAarav Sharma\nManpreet Kaur\nNeha Gupta\nPriya Singh\nRohan Verma\nSimran Kaur"
    },
    {
     "mut": "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
     "check": "",
     "expected": "name\nAarav Sharma\nAditya Rao\nManpreet Kaur\nNeha Gupta\nPriya Singh\nRohan Verma\nSimran Kaur"
    }
   ]
  },
  {
   "n": 2,
   "setup": "clubs",
   "topic": "Set operations",
   "syl": false,
   "q": "The coordinator now needs an attendance sheet in which a student who belongs to both clubs appears once for each club. Using UNION ALL, display student_id, name and a column club (the value 'Coding' or 'Music') for all club members, sorted by student_id and then club.",
   "sol": "SELECT student_id, name, 'Coding' AS club FROM Coding_Club\nUNION ALL\nSELECT student_id, name, 'Music' AS club FROM Music_Club\nORDER BY student_id, club;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "student_id\tname\tclub\n101\tAarav Sharma\tCoding\n102\tSimran Kaur\tCoding\n102\tSimran Kaur\tMusic\n103\tRohan Verma\tCoding\n104\tPriya Singh\tMusic\n106\tNeha Gupta\tCoding\n106\tNeha Gupta\tMusic\n108\tManpreet Kaur\tMusic"
    },
    {
     "mut": "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
     "check": "",
     "expected": "student_id\tname\tclub\n101\tAarav Sharma\tCoding\n102\tSimran Kaur\tCoding\n102\tSimran Kaur\tMusic\n103\tRohan Verma\tCoding\n104\tPriya Singh\tMusic\n105\tKaran Mehta\tCoding\n105\tKaran Mehta\tMusic\n106\tNeha Gupta\tCoding\n106\tNeha Gupta\tMusic\n108\tManpreet Kaur\tMusic"
    },
    {
     "mut": "DELETE FROM Music_Club;",
     "check": "",
     "expected": "student_id\tname\tclub\n101\tAarav Sharma\tCoding\n102\tSimran Kaur\tCoding\n103\tRohan Verma\tCoding\n106\tNeha Gupta\tCoding"
    },
    {
     "mut": "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
     "check": "",
     "expected": "student_id\tname\tclub\n101\tAarav Sharma\tCoding\n101\tAarav Sharma\tMusic\n102\tSimran Kaur\tMusic\n103\tRohan Verma\tCoding\n104\tPriya Singh\tMusic\n106\tNeha Gupta\tMusic\n108\tManpreet Kaur\tMusic"
    },
    {
     "mut": "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
     "check": "",
     "expected": "student_id\tname\tclub\n101\tAarav Sharma\tCoding\n102\tSimran Kaur\tCoding\n102\tSimran Kaur\tMusic\n103\tRohan Verma\tCoding\n104\tPriya Singh\tMusic\n106\tNeha Gupta\tCoding\n106\tNeha Gupta\tMusic\n108\tManpreet Kaur\tMusic"
    },
    {
     "mut": "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
     "check": "",
     "expected": "student_id\tname\tclub\n101\tAarav Sharma\tCoding\n102\tSimran Kaur\tCoding\n102\tSimran Kaur\tMusic\n103\tRohan Verma\tCoding\n104\tPriya Singh\tMusic\n106\tNeha Gupta\tCoding\n106\tNeha Gupta\tMusic\n107\tAditya Rao\tCoding\n108\tManpreet Kaur\tCoding\n108\tManpreet Kaur\tMusic"
    }
   ]
  },
  {
   "n": 3,
   "setup": "clubs",
   "topic": "Set operations",
   "syl": false,
   "q": "The Principal wants to thank the students who are active in both clubs. Using INTERSECT, display the student_id and name of students who are members of both Coding_Club and Music_Club, sorted by student_id.",
   "sol": "SELECT student_id, name FROM Coding_Club\nINTERSECT\nSELECT student_id, name FROM Music_Club\nORDER BY student_id;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "student_id\tname\n102\tSimran Kaur\n106\tNeha Gupta"
    },
    {
     "mut": "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
     "check": "",
     "expected": "student_id\tname\n102\tSimran Kaur\n105\tKaran Mehta\n106\tNeha Gupta"
    },
    {
     "mut": "DELETE FROM Music_Club;",
     "check": "",
     "expected": ""
    },
    {
     "mut": "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
     "check": "",
     "expected": "student_id\tname\n101\tAarav Sharma"
    },
    {
     "mut": "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
     "check": "",
     "expected": "student_id\tname\n102\tSimran Kaur\n106\tNeha Gupta"
    },
    {
     "mut": "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
     "check": "",
     "expected": "student_id\tname\n102\tSimran Kaur\n106\tNeha Gupta\n108\tManpreet Kaur"
    }
   ]
  },
  {
   "n": 4,
   "setup": "clubs",
   "topic": "Set operations",
   "syl": false,
   "q": "A coding workshop is planned only for students who are in the Coding Club but not in the Music Club. Using EXCEPT, display the name of these students, sorted by name.",
   "sol": "SELECT name FROM Coding_Club\nEXCEPT\nSELECT name FROM Music_Club\nORDER BY name;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "name\nAarav Sharma\nRohan Verma"
    },
    {
     "mut": "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
     "check": "",
     "expected": "name\nAarav Sharma\nRohan Verma"
    },
    {
     "mut": "DELETE FROM Music_Club;",
     "check": "",
     "expected": "name\nAarav Sharma\nNeha Gupta\nRohan Verma\nSimran Kaur"
    },
    {
     "mut": "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
     "check": "",
     "expected": "name\nRohan Verma"
    },
    {
     "mut": "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
     "check": "",
     "expected": "name\nAarav Sharma\nRohan Verma"
    },
    {
     "mut": "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
     "check": "",
     "expected": "name\nAarav Sharma\nAditya Rao\nRohan Verma"
    }
   ]
  },
  {
   "n": 5,
   "setup": "clubs",
   "topic": "Set operations",
   "syl": false,
   "q": "The fest team wants to remind the students who have not registered for any event. Using EXCEPT, display the student_id of every student in Student who has no row in Event_Registration, sorted by student_id.",
   "sol": "SELECT student_id FROM Student\nEXCEPT\nSELECT student_id FROM Event_Registration\nORDER BY student_id;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "student_id\n105\n107\n108"
    },
    {
     "mut": "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
     "check": "",
     "expected": "student_id\n105\n107\n108"
    },
    {
     "mut": "DELETE FROM Music_Club;",
     "check": "",
     "expected": "student_id\n105\n107\n108"
    },
    {
     "mut": "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
     "check": "",
     "expected": "student_id\n105\n107\n108"
    },
    {
     "mut": "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
     "check": "",
     "expected": ""
    },
    {
     "mut": "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
     "check": "",
     "expected": "student_id\n103\n105\n107\n108"
    }
   ]
  },
  {
   "n": 6,
   "setup": "clubs",
   "topic": "Set operations",
   "syl": false,
   "q": "Special prizes will be given to students who registered for both the 'Hackathon' and the 'Quiz'. Using INTERSECT, display the student_id of such students, sorted by student_id.",
   "sol": "SELECT student_id FROM Event_Registration WHERE event_name = 'Hackathon'\nINTERSECT\nSELECT student_id FROM Event_Registration WHERE event_name = 'Quiz'\nORDER BY student_id;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "student_id\n102\n106"
    },
    {
     "mut": "INSERT INTO Coding_Club VALUES (105, 'Karan Mehta');\nINSERT INTO Music_Club VALUES (105, 'Karan Mehta');",
     "check": "",
     "expected": "student_id\n102\n106"
    },
    {
     "mut": "DELETE FROM Music_Club;",
     "check": "",
     "expected": "student_id\n102\n106"
    },
    {
     "mut": "DELETE FROM Coding_Club WHERE student_id IN (102, 106);\nINSERT INTO Music_Club VALUES (101, 'Aarav Sharma');",
     "check": "",
     "expected": "student_id\n102\n106"
    },
    {
     "mut": "INSERT INTO Event_Registration VALUES (8, 105, 'Hackathon'), (9, 105, 'Quiz'), (10, 107, 'Dance'), (11, 108, 'Quiz');",
     "check": "",
     "expected": "student_id\n102\n105\n106"
    },
    {
     "mut": "DELETE FROM Event_Registration WHERE event_name = 'Quiz';\nINSERT INTO Coding_Club VALUES (107, 'Aditya Rao'), (108, 'Manpreet Kaur');",
     "check": "",
     "expected": ""
    }
   ]
  },
  {
   "n": 7,
   "setup": "clubs",
   "topic": "DCL: GRANT and REVOKE",
   "syl": false,
   "q": "The fest office clerk will use a new MySQL account. Create the user 'fest_user'@'localhost' with the password 'Fest@123' (use CREATE USER IF NOT EXISTS) and grant this user the SELECT and INSERT privileges on the table Event_Registration.",
   "sol": "CREATE USER IF NOT EXISTS 'fest_user'@'localhost' IDENTIFIED BY 'Fest@123';\n\nGRANT SELECT, INSERT ON Event_Registration TO 'fest_user'@'localhost';",
   "norun": true
  },
  {
   "n": 8,
   "setup": "clubs",
   "topic": "DCL: GRANT and REVOKE",
   "syl": false,
   "q": "The account 'fest_user'@'localhost' already has the SELECT, INSERT and UPDATE privileges on Event_Registration (this is done in the setup). The college now decides that the clerk may only read the data. Use REVOKE to remove the INSERT and UPDATE privileges on Event_Registration from this user.",
   "sol": "REVOKE INSERT, UPDATE ON Event_Registration FROM 'fest_user'@'localhost';",
   "norun": true
  },
  {
   "n": 9,
   "setup": "product",
   "topic": "Stored program block and variables",
   "syl": true,
   "q": "Bright Store wants a friendly message when its billing screen starts. Create a stored procedure welcome_store (no parameters) that displays the message 'Welcome to Bright Store' as a column named message. Use a BEGIN ... END block.",
   "sol": "DELIMITER //\nCREATE PROCEDURE welcome_store()\nBEGIN\n  SELECT 'Welcome to Bright Store' AS message;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL welcome_store();",
     "expected": "message\nWelcome to Bright Store"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL welcome_store();",
     "expected": "message\nWelcome to Bright Store"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL welcome_store();",
     "expected": "message\nWelcome to Bright Store"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL welcome_store();",
     "expected": "message\nWelcome to Bright Store"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL welcome_store();",
     "expected": "message\nWelcome to Bright Store"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL welcome_store();",
     "expected": "message\nWelcome to Bright Store"
    }
   ]
  },
  {
   "n": 10,
   "setup": "product",
   "topic": "Stored program block and variables",
   "syl": true,
   "q": "The store manager wants a quick summary of the shop. Create a stored procedure store_summary that declares two INT variables v_total and v_stock, stores in them the number of products and the total stock quantity of all products (use SELECT ... INTO), and displays them as total_products and total_stock.",
   "sol": "DELIMITER //\nCREATE PROCEDURE store_summary()\nBEGIN\n  DECLARE v_total INT;\n  DECLARE v_stock INT;\n  SELECT COUNT(*), SUM(stock) INTO v_total, v_stock FROM Product;\n  SELECT v_total AS total_products, v_stock AS total_stock;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL store_summary();",
     "expected": "total_products\ttotal_stock\n6\t410"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL store_summary();",
     "expected": "total_products\ttotal_stock\n8\t745"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL store_summary();",
     "expected": "total_products\ttotal_stock\n6\t410"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL store_summary();",
     "expected": "total_products\ttotal_stock\n4\t90"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL store_summary();",
     "expected": "total_products\ttotal_stock\n7\t1320"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL store_summary();",
     "expected": "total_products\ttotal_stock\n4\t280"
    }
   ]
  },
  {
   "n": 11,
   "setup": "product",
   "topic": "Stored program block and variables",
   "syl": true,
   "q": "The billing clerk wants the details of the product with product_id 4. Create a stored procedure price_info that declares a VARCHAR(50) variable v_name and a DECIMAL(8,2) variable v_price, reads the name and price of that product into them, and displays them as product_name and price.",
   "sol": "DELIMITER //\nCREATE PROCEDURE price_info()\nBEGIN\n  DECLARE v_name VARCHAR(50);\n  DECLARE v_price DECIMAL(8,2);\n  SELECT product_name, price INTO v_name, v_price FROM Product WHERE product_id = 4;\n  SELECT v_name AS product_name, v_price AS price;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL price_info();",
     "expected": "product_name\tprice\nBackpack\t899.00"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL price_info();",
     "expected": "product_name\tprice\nBackpack\t899.00"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL price_info();",
     "expected": "product_name\tprice\nTrolley Bag\t999.00"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL price_info();",
     "expected": "product_name\tprice\nBackpack\t899.00"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL price_info();",
     "expected": "product_name\tprice\nBackpack\t899.00"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL price_info();",
     "expected": "product_name\tprice\nBackpack\t899.00"
    }
   ]
  },
  {
   "n": 12,
   "setup": "product",
   "topic": "Stored program block and variables",
   "syl": true,
   "q": "During a festival sale, every Stationery item gets a discount. Create a user-defined (session) variable @discount with the value 10 (percent). Then display the product_name and the discounted price sale_price (price minus the discount, rounded to 2 decimals) of all products of the category 'Stationery', sorted by product_id.",
   "sol": "SET @discount = 10;\n\nSELECT product_name, ROUND(price - price * @discount / 100, 2) AS sale_price\nFROM Product\nWHERE category = 'Stationery'\nORDER BY product_id;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "product_name\tsale_price\nNotebook\t45.00\nPen Pack\t27.00"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "",
     "expected": "product_name\tsale_price\nNotebook\t45.00\nPen Pack\t27.00\nMarker\t18.00\nStapler\t108.45"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "",
     "expected": "product_name\tsale_price\nNotebook\t45.00\nPen Pack\t27.00"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "",
     "expected": ""
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "",
     "expected": "product_name\tsale_price\nNotebook\t45.00\nPen Pack\t27.00\nEraser\t4.73"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "",
     "expected": "product_name\tsale_price\nPen Pack\t28.58"
    }
   ]
  },
  {
   "n": 13,
   "setup": "product",
   "topic": "Stored program block and variables",
   "syl": true,
   "q": "The store system uses nested blocks. Create a stored procedure scope_demo that declares an INT variable v_x with the value 10 in the outer block, and another INT variable also named v_x with the value 20 inside a nested BEGIN ... END block. Inside the nested block display v_x as inner_value; after the nested block ends, display v_x as outer_value.",
   "sol": "DELIMITER //\nCREATE PROCEDURE scope_demo()\nBEGIN\n  DECLARE v_x INT DEFAULT 10;\n  BEGIN\n    DECLARE v_x INT DEFAULT 20;\n    SELECT v_x AS inner_value;\n  END;\n  SELECT v_x AS outer_value;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL scope_demo();",
     "expected": "inner_value\n20\nouter_value\n10"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL scope_demo();",
     "expected": "inner_value\n20\nouter_value\n10"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL scope_demo();",
     "expected": "inner_value\n20\nouter_value\n10"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL scope_demo();",
     "expected": "inner_value\n20\nouter_value\n10"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL scope_demo();",
     "expected": "inner_value\n20\nouter_value\n10"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL scope_demo();",
     "expected": "inner_value\n20\nouter_value\n10"
    }
   ]
  },
  {
   "n": 14,
   "setup": "result",
   "topic": "Control flow",
   "syl": true,
   "q": "The exam cell wants to know whether Chirag Jain (student_id 3) has passed. Create a stored procedure pass_or_fail that reads the marks of student 3 into a variable and uses IF ... ELSE to set the result to 'Pass' when the marks are 40 or more, otherwise 'Fail'. Display the marks as marks and the result as result.",
   "sol": "DELIMITER //\nCREATE PROCEDURE pass_or_fail()\nBEGIN\n  DECLARE v_marks INT;\n  DECLARE v_result VARCHAR(10);\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 40 THEN\n    SET v_result = 'Pass';\n  ELSE\n    SET v_result = 'Fail';\n  END IF;\n  SELECT v_marks AS marks, v_result AS result;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL pass_or_fail();",
     "expected": "marks\tresult\n38\tFail"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL pass_or_fail();",
     "expected": "marks\tresult\n40\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL pass_or_fail();",
     "expected": "marks\tresult\n39\tFail"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL pass_or_fail();",
     "expected": "marks\tresult\n100\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL pass_or_fail();",
     "expected": "marks\tresult\n0\tFail"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL pass_or_fail();",
     "expected": "marks\tresult\n55\tPass"
    }
   ]
  },
  {
   "n": 15,
   "setup": "result",
   "topic": "Control flow",
   "syl": true,
   "q": "The school gives grades on the marks. Create a stored procedure grade_student that reads the marks of student 2 (Bhavna Rao) and uses IF ... ELSEIF ... ELSE to decide the grade: 'A+' for 90 or more, 'A' for 75 to 89, 'B' for 60 to 74, 'C' for 40 to 59, otherwise 'F'. Display the marks as marks and the grade as grade.",
   "sol": "DELIMITER //\nCREATE PROCEDURE grade_student()\nBEGIN\n  DECLARE v_marks INT;\n  DECLARE v_grade VARCHAR(2);\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 2;\n  IF v_marks >= 90 THEN\n    SET v_grade = 'A+';\n  ELSEIF v_marks >= 75 THEN\n    SET v_grade = 'A';\n  ELSEIF v_marks >= 60 THEN\n    SET v_grade = 'B';\n  ELSEIF v_marks >= 40 THEN\n    SET v_grade = 'C';\n  ELSE\n    SET v_grade = 'F';\n  END IF;\n  SELECT v_marks AS marks, v_grade AS grade;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL grade_student();",
     "expected": "marks\tgrade\n72\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL grade_student();",
     "expected": "marks\tgrade\n90\tA+"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL grade_student();",
     "expected": "marks\tgrade\n75\tA"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL grade_student();",
     "expected": "marks\tgrade\n59\tC"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL grade_student();",
     "expected": "marks\tgrade\n60\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL grade_student();",
     "expected": "marks\tgrade\n12\tF"
    }
   ]
  },
  {
   "n": 16,
   "setup": "result",
   "topic": "Control flow",
   "syl": true,
   "q": "The exam cell wants a result list for the notice board. Using a CASE expression in a SELECT, display student_name, marks and a column result ('Pass' when the marks are 40 or more, otherwise 'Fail') for all students, sorted by student_id.",
   "sol": "SELECT student_name, marks,\n       CASE WHEN marks >= 40 THEN 'Pass' ELSE 'Fail' END AS result\nFROM Result\nORDER BY student_id;",
   "type": "query",
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "student_name\tmarks\tresult\nAman Gupta\t85\tPass\nBhavna Rao\t72\tPass\nChirag Jain\t38\tFail\nDivya Nair\t91\tPass\nEsha Kapoor\t55\tPass\nFarhan Ali\t40\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "",
     "expected": "student_name\tmarks\tresult\nAman Gupta\t85\tPass\nBhavna Rao\t90\tPass\nChirag Jain\t40\tPass\nDivya Nair\t91\tPass\nEsha Kapoor\t55\tPass\nFarhan Ali\t40\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "",
     "expected": "student_name\tmarks\tresult\nAman Gupta\t85\tPass\nBhavna Rao\t75\tPass\nChirag Jain\t39\tFail\nDivya Nair\t91\tPass\nEsha Kapoor\t55\tPass\nFarhan Ali\t40\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "",
     "expected": "student_name\tmarks\tresult\nAman Gupta\t85\tPass\nBhavna Rao\t59\tPass\nChirag Jain\t100\tPass\nDivya Nair\t91\tPass\nEsha Kapoor\t55\tPass\nFarhan Ali\t40\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "",
     "expected": "student_name\tmarks\tresult\nAman Gupta\t85\tPass\nBhavna Rao\t60\tPass\nChirag Jain\t0\tFail\nDivya Nair\t91\tPass\nEsha Kapoor\t55\tPass\nFarhan Ali\t40\tPass\nGauri Shah\t39\tFail\nHarsh Vora\t40\tPass"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "",
     "expected": "student_name\tmarks\tresult\nBhavna Rao\t12\tFail\nChirag Jain\t55\tPass\nEsha Kapoor\t55\tPass\nFarhan Ali\t40\tPass"
    }
   ]
  },
  {
   "n": 17,
   "setup": "result",
   "topic": "Control flow",
   "syl": true,
   "q": "The school wants a roll-call sheet for the first five roll numbers. Create a stored procedure print_numbers that uses a WHILE loop to build the text 1,2,3,4,5 (numbers separated by commas, no spaces) in a variable and displays it as roll_numbers.",
   "sol": "DELIMITER //\nCREATE PROCEDURE print_numbers()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 5 DO\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i);\n    SET i = i + 1;\n  END WHILE;\n  SELECT v_text AS roll_numbers;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL print_numbers();",
     "expected": "roll_numbers\n1,2,3,4,5"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL print_numbers();",
     "expected": "roll_numbers\n1,2,3,4,5"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL print_numbers();",
     "expected": "roll_numbers\n1,2,3,4,5"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL print_numbers();",
     "expected": "roll_numbers\n1,2,3,4,5"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL print_numbers();",
     "expected": "roll_numbers\n1,2,3,4,5"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL print_numbers();",
     "expected": "roll_numbers\n1,2,3,4,5"
    }
   ]
  },
  {
   "n": 18,
   "setup": "result",
   "topic": "Control flow",
   "syl": true,
   "q": "A student saves Rs 100 every month. Create a stored procedure total_savings that uses a REPEAT ... UNTIL loop to add Rs 100 for each of 6 months and displays the total savings as total_savings.",
   "sol": "DELIMITER //\nCREATE PROCEDURE total_savings()\nBEGIN\n  DECLARE v_month INT DEFAULT 0;\n  DECLARE v_total INT DEFAULT 0;\n  REPEAT\n    SET v_total = v_total + 100;\n    SET v_month = v_month + 1;\n  UNTIL v_month >= 6 END REPEAT;\n  SELECT v_total AS total_savings;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL total_savings();",
     "expected": "total_savings\n600"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL total_savings();",
     "expected": "total_savings\n600"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL total_savings();",
     "expected": "total_savings\n600"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL total_savings();",
     "expected": "total_savings\n600"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL total_savings();",
     "expected": "total_savings\n600"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL total_savings();",
     "expected": "total_savings\n600"
    }
   ]
  },
  {
   "n": 19,
   "setup": "result",
   "topic": "Control flow",
   "syl": true,
   "q": "A maths teacher wants the table of 5 up to 5 x 5. Create a stored procedure table_of_five that uses a labelled LOOP with LEAVE to build the text 5,10,15,20,25 (separated by commas, no spaces) and displays it as table_of_five.",
   "sol": "DELIMITER //\nCREATE PROCEDURE table_of_five()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  my_loop: LOOP\n    IF i > 5 THEN\n      LEAVE my_loop;\n    END IF;\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i * 5);\n    SET i = i + 1;\n  END LOOP my_loop;\n  SELECT v_text AS table_of_five;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL table_of_five();",
     "expected": "table_of_five\n5,10,15,20,25"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL table_of_five();",
     "expected": "table_of_five\n5,10,15,20,25"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL table_of_five();",
     "expected": "table_of_five\n5,10,15,20,25"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL table_of_five();",
     "expected": "table_of_five\n5,10,15,20,25"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL table_of_five();",
     "expected": "table_of_five\n5,10,15,20,25"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL table_of_five();",
     "expected": "table_of_five\n5,10,15,20,25"
    }
   ]
  },
  {
   "n": 20,
   "setup": "bank",
   "topic": "Cursors",
   "syl": true,
   "q": "Metro Bank wants a quick list of its account holders. Create a stored procedure list_accounts that declares a cursor over the holder_name of all accounts ordered by account_id, reads the names one by one in a loop (use a CONTINUE HANDLER FOR NOT FOUND) and displays all names in one text, separated by commas (no spaces), as holders.",
   "sol": "DELIMITER //\nCREATE PROCEDURE list_accounts()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_name VARCHAR(50);\n  DECLARE v_text VARCHAR(500) DEFAULT '';\n  DECLARE cur CURSOR FOR SELECT holder_name FROM Account ORDER BY account_id;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_name;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    IF v_text <> '' THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, v_name);\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_text AS holders;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL list_accounts();",
     "expected": "holders\nAnita Sharma,Bharat Singh,Chetan Rao,Deepa Nair"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL list_accounts();",
     "expected": "holders\nAnita Sharma,Bharat Singh,Chetan Rao,Deepa Nair,Esha Verma,Farid Khan"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL list_accounts();",
     "expected": "holders\nAnita Sharma,Bharat Singh,Chetan Rao,Deepa Nair"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL list_accounts();",
     "expected": "holders\nAnita Sharma,Chetan Rao"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL list_accounts();",
     "expected": "holders\nAnita Sharma,Bharat Singh,Chetan Rao,Deepa Nair"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL list_accounts();",
     "expected": "holders\nZubin Mistry,Anita Sharma,Bharat Singh,Chetan R. Rao,Deepa Nair"
    }
   ]
  },
  {
   "n": 21,
   "setup": "bank",
   "topic": "Cursors",
   "syl": true,
   "q": "The bank manager wants the total money held by the bank. Create a stored procedure total_balance that uses a cursor over the balance of all accounts, adds the balances in a DECIMAL(12,2) variable and displays the total as total_balance.",
   "sol": "DELIMITER //\nCREATE PROCEDURE total_balance()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_balance DECIMAL(10,2);\n  DECLARE v_total DECIMAL(12,2) DEFAULT 0;\n  DECLARE cur CURSOR FOR SELECT balance FROM Account;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_balance;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    SET v_total = v_total + v_balance;\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_total AS total_balance;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL total_balance();",
     "expected": "total_balance\n27700.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL total_balance();",
     "expected": "total_balance\n37699.99"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL total_balance();",
     "expected": "total_balance\n15800.50"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL total_balance();",
     "expected": "total_balance\n20000.00"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL total_balance();",
     "expected": "total_balance\n67700.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL total_balance();",
     "expected": "total_balance\n27950.00"
    }
   ]
  },
  {
   "n": 22,
   "setup": "bank",
   "topic": "Cursors",
   "syl": true,
   "q": "Accounts with a balance below 5000 need a low-balance alert. Create a stored procedure fill_low_balance that uses a cursor over such accounts (account_id, holder_name, ordered by account_id) and inserts every row into the table Low_Balance_Log.",
   "sol": "DELIMITER //\nCREATE PROCEDURE fill_low_balance()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_id INT;\n  DECLARE v_name VARCHAR(50);\n  DECLARE cur CURSOR FOR SELECT account_id, holder_name FROM Account WHERE balance < 5000 ORDER BY account_id;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_id, v_name;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    INSERT INTO Low_Balance_Log VALUES (v_id, v_name);\n  END LOOP;\n  CLOSE cur;\n\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n102\tBharat Singh\n104\tDeepa Nair"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n102\tBharat Singh\n104\tDeepa Nair\n105\tEsha Verma"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n101\tAnita Sharma\n102\tBharat Singh\n104\tDeepa Nair"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": ""
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": ""
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL fill_low_balance();\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n100\tZubin Mistry\n102\tBharat Singh\n104\tDeepa Nair"
    }
   ]
  },
  {
   "n": 23,
   "setup": "bank",
   "topic": "Error handling",
   "syl": true,
   "q": "A clerk accidentally tries to open account 101 again. Create a stored procedure add_duplicate_account that declares a CONTINUE HANDLER for the duplicate-key error 1062 which displays the message 'Account already exists' (column message). The procedure must try to insert (101, 'Test User', 1000.00) into Account and then display the number of accounts as total_accounts.",
   "sol": "DELIMITER //\nCREATE PROCEDURE add_duplicate_account()\nBEGIN\n  DECLARE CONTINUE HANDLER FOR 1062\n    SELECT 'Account already exists' AS message;\n\n  INSERT INTO Account VALUES (101, 'Test User', 1000.00);\n  SELECT COUNT(*) AS total_accounts FROM Account;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL add_duplicate_account();",
     "expected": "message\nAccount already exists\ntotal_accounts\n4"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL add_duplicate_account();",
     "expected": "message\nAccount already exists\ntotal_accounts\n6"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL add_duplicate_account();",
     "expected": "message\nAccount already exists\ntotal_accounts\n4"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id = 101;",
     "check": "CALL add_duplicate_account();",
     "expected": "total_accounts\n4"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL add_duplicate_account();",
     "expected": "message\nAccount already exists\ntotal_accounts\n4"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL add_duplicate_account();",
     "expected": "message\nAccount already exists\ntotal_accounts\n5"
    }
   ]
  },
  {
   "n": 24,
   "setup": "bank",
   "topic": "Error handling",
   "syl": true,
   "q": "A transaction is recorded for a customer who does not exist. Create a stored procedure add_txn_safe that declares an EXIT HANDLER FOR SQLEXCEPTION which displays 'Transaction failed' (column message). The procedure must insert the row (3, 999, 700.00) into Txn (account 999 does not exist, so the insert fails) and, only if the insert works, display 'Transaction saved' (column message).",
   "sol": "DELIMITER //\nCREATE PROCEDURE add_txn_safe()\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    SELECT 'Transaction failed' AS message;\n\n  INSERT INTO Txn VALUES (3, 999, 700.00);\n  SELECT 'Transaction saved' AS message;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "message\nTransaction failed\ntxn_rows\n2"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "message\nTransaction failed\ntxn_rows\n2"
    },
    {
     "mut": "INSERT INTO Txn VALUES (3, 101, 50.00);",
     "check": "CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "message\nTransaction failed\ntxn_rows\n3"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "message\nTransaction failed\ntxn_rows\n0"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "message\nTransaction failed\ntxn_rows\n2"
    },
    {
     "mut": "INSERT INTO Account VALUES (999, 'Ghost User', 0.00);",
     "check": "CALL add_txn_safe();\nSELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "message\nTransaction saved\ntxn_rows\n3"
    }
   ]
  },
  {
   "n": 25,
   "setup": "employee",
   "topic": "Procedures with parameters",
   "syl": true,
   "q": "The HR department wants to look up an employee by id. Create a stored procedure get_employee with an IN parameter p_emp_id (INT) that displays the emp_name, dept and salary of that employee.",
   "sol": "DELIMITER //\nCREATE PROCEDURE get_employee(IN p_emp_id INT)\nBEGIN\n  SELECT emp_name, dept, salary FROM Employee WHERE emp_id = p_emp_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL get_employee(3);",
     "expected": "emp_name\tdept\tsalary\nAmit Joshi\tIT\t52000.00"
    },
    {
     "mut": "",
     "check": "CALL get_employee(6);",
     "expected": "emp_name\tdept\tsalary\nKavita Sethi\tHR\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL get_employee(1);",
     "expected": "emp_name\tdept\tsalary\nRahul Verma\tIT\t45000.00"
    },
    {
     "mut": "INSERT INTO Employee VALUES (7, 'Nisha Paul', 'Sales', 27500.50);",
     "check": "CALL get_employee(7);",
     "expected": "emp_name\tdept\tsalary\nNisha Paul\tSales\t27500.50"
    },
    {
     "mut": "",
     "check": "CALL get_employee(99);",
     "expected": ""
    },
    {
     "mut": "UPDATE Employee SET dept = 'Finance', salary = 61000.00 WHERE emp_id = 4;",
     "check": "CALL get_employee(4);\nCALL get_employee(2);",
     "expected": "emp_name\tdept\tsalary\nPooja Menon\tFinance\t61000.00\nemp_name\tdept\tsalary\nSneha Kapoor\tHR\t38000.00"
    }
   ]
  },
  {
   "n": 26,
   "setup": "employee",
   "topic": "Procedures with parameters",
   "syl": true,
   "q": "The HR department wants to see all employees of one department. Create a stored procedure employees_in_dept with an IN parameter p_dept (VARCHAR(20)) that displays the emp_id and emp_name of all employees of that department, sorted by emp_id.",
   "sol": "DELIMITER //\nCREATE PROCEDURE employees_in_dept(IN p_dept VARCHAR(20))\nBEGIN\n  SELECT emp_id, emp_name FROM Employee WHERE dept = p_dept ORDER BY emp_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL employees_in_dept('IT');",
     "expected": "emp_id\temp_name\n1\tRahul Verma\n3\tAmit Joshi\n5\tVikas Rana"
    },
    {
     "mut": "",
     "check": "CALL employees_in_dept('HR');",
     "expected": "emp_id\temp_name\n2\tSneha Kapoor\n6\tKavita Sethi"
    },
    {
     "mut": "",
     "check": "CALL employees_in_dept('Finance');",
     "expected": "emp_id\temp_name\n4\tPooja Menon"
    },
    {
     "mut": "",
     "check": "CALL employees_in_dept('Sales');",
     "expected": ""
    },
    {
     "mut": "INSERT INTO Employee VALUES (7, 'Nisha Paul', 'Sales', 27500.50);\nINSERT INTO Employee VALUES (8, 'Omar Ali', 'IT', 33000.00);",
     "check": "CALL employees_in_dept('Sales');\nCALL employees_in_dept('IT');",
     "expected": "emp_id\temp_name\n7\tNisha Paul\nemp_id\temp_name\n1\tRahul Verma\n3\tAmit Joshi\n5\tVikas Rana\n8\tOmar Ali"
    },
    {
     "mut": "DELETE FROM Employee WHERE emp_id IN (1, 2);",
     "check": "CALL employees_in_dept('IT');\nCALL employees_in_dept('HR');",
     "expected": "emp_id\temp_name\n3\tAmit Joshi\n5\tVikas Rana\nemp_id\temp_name\n6\tKavita Sethi"
    }
   ]
  },
  {
   "n": 27,
   "setup": "employee",
   "topic": "Procedures with parameters",
   "syl": true,
   "q": "The HR head wants the head count of a department. Create a stored procedure count_dept with an IN parameter p_dept (VARCHAR(20)) and an OUT parameter p_count (INT) that returns the number of employees of that department in p_count.",
   "sol": "DELIMITER //\nCREATE PROCEDURE count_dept(IN p_dept VARCHAR(20), OUT p_count INT)\nBEGIN\n  SELECT COUNT(*) INTO p_count FROM Employee WHERE dept = p_dept;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL count_dept('IT', @c);\nSELECT @c AS p_count;",
     "expected": "p_count\n3"
    },
    {
     "mut": "",
     "check": "CALL count_dept('HR', @c);\nSELECT @c AS p_count;",
     "expected": "p_count\n2"
    },
    {
     "mut": "",
     "check": "CALL count_dept('Finance', @c);\nSELECT @c AS p_count;",
     "expected": "p_count\n1"
    },
    {
     "mut": "",
     "check": "CALL count_dept('Sales', @c);\nSELECT @c AS p_count;",
     "expected": "p_count\n0"
    },
    {
     "mut": "INSERT INTO Employee VALUES (7, 'Nisha Paul', 'Sales', 27500.50);\nINSERT INTO Employee VALUES (8, 'Omar Ali', 'IT', 33000.00);",
     "check": "CALL count_dept('IT', @c);\nSELECT @c AS p_count;\nCALL count_dept('Sales', @c);\nSELECT @c AS p_count;",
     "expected": "p_count\n4\np_count\n1"
    },
    {
     "mut": "DELETE FROM Employee WHERE dept = 'IT';",
     "check": "CALL count_dept('IT', @c);\nSELECT @c AS p_count;\nCALL count_dept('HR', @c);\nSELECT @c AS p_count;",
     "expected": "p_count\n0\np_count\n2"
    }
   ]
  },
  {
   "n": 28,
   "setup": "employee",
   "topic": "Procedures with parameters",
   "syl": true,
   "q": "At festival time every employee gets a bonus. Create a stored procedure give_bonus with an INOUT parameter p_salary (DECIMAL(10,2)) and an IN parameter p_bonus (DECIMAL(10,2)) that adds the bonus to the salary, so the new salary comes back in p_salary.",
   "sol": "DELIMITER //\nCREATE PROCEDURE give_bonus(INOUT p_salary DECIMAL(10,2), IN p_bonus DECIMAL(10,2))\nBEGIN\n  SET p_salary = p_salary + p_bonus;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SET @s = 45000.00;\nCALL give_bonus(@s, 5000.00);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n50000.00"
    },
    {
     "mut": "",
     "check": "SET @s = 0.00;\nCALL give_bonus(@s, 0.00);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n0.00"
    },
    {
     "mut": "",
     "check": "SET @s = 38000.50;\nCALL give_bonus(@s, 999.50);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n39000.00"
    },
    {
     "mut": "",
     "check": "SET @s = 100000.00;\nCALL give_bonus(@s, 25000.25);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n125000.25"
    },
    {
     "mut": "",
     "check": "SET @s = 1.01;\nCALL give_bonus(@s, 0.99);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n2.00"
    },
    {
     "mut": "",
     "check": "SET @s = 36000.00;\nCALL give_bonus(@s, -1000.00);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n35000.00"
    }
   ]
  },
  {
   "n": 29,
   "setup": "employee",
   "topic": "Procedures with parameters",
   "syl": true,
   "q": "The company gives a yearly raise. Create a stored procedure raise_salary with the IN parameters p_emp_id (INT) and p_percent (DECIMAL(5,2)) that increases the salary of that employee by the given percent.",
   "sol": "DELIMITER //\nCREATE PROCEDURE raise_salary(IN p_emp_id INT, IN p_percent DECIMAL(5,2))\nBEGIN\n  UPDATE Employee\n  SET salary = salary + salary * p_percent / 100\n  WHERE emp_id = p_emp_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL raise_salary(1, 10.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t49500.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_salary(3, 5.50);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t54860.00\n4\t41000.00\n5\t30000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_salary(2, 0.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_salary(6, 100.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t72000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_salary(5, 12.25);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t33675.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_salary(99, 10.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t36000.00"
    }
   ]
  },
  {
   "n": 30,
   "setup": "shop",
   "topic": "Functions",
   "syl": true,
   "q": "QuickKart adds 18% GST to every order amount. Create a function add_gst with a parameter p_amount (DECIMAL(8,2)) that returns the amount with 18% GST added, rounded to 2 decimals, as DECIMAL(10,2). Declare it DETERMINISTIC.",
   "sol": "DELIMITER //\nCREATE FUNCTION add_gst(p_amount DECIMAL(8,2)) RETURNS DECIMAL(10,2)\nDETERMINISTIC\nBEGIN\n  RETURN ROUND(p_amount * 1.18, 2);\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;",
     "expected": "order_id\twith_gst\n1\t1416.00\n2\t944.00\n3\t2950.00\n4\t531.00\n5\t1770.00\n6\t708.00\n7\t354.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;",
     "expected": "order_id\twith_gst\n1\t1416.00\n2\t944.00\n3\t2950.00\n4\t531.00\n5\t1770.00\n6\t708.00\n7\t354.00\n8\t2360.00\n9\t589.99\n10\t590.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;",
     "expected": "order_id\twith_gst\n1\t1416.00\n2\t944.00\n3\t2950.00\n4\t531.00\n5\t1770.00\n6\t708.00\n7\t354.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;",
     "expected": "order_id\twith_gst\n1\t1416.00\n2\t944.00\n4\t531.00\n5\t1770.00\n6\t708.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;",
     "expected": "order_id\twith_gst\n1\t1416.00\n2\t944.00\n3\t1769.99\n4\t531.00\n5\t1769.99\n6\t708.00\n7\t354.00\n11\t1770.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT order_id, add_gst(amount) AS with_gst FROM Orders ORDER BY order_id;",
     "expected": "order_id\twith_gst\n1\t1416.00\n2\t944.00\n3\t2950.00\n4\t531.00\n5\t1770.00\n6\t708.00\n7\t354.00\n12\t117.41\n13\t3776.00\n14\t177.30"
    }
   ]
  },
  {
   "n": 31,
   "setup": "shop",
   "topic": "Functions",
   "syl": true,
   "q": "QuickKart labels its orders by size. Create a function order_size with a parameter p_amount (DECIMAL(8,2)) that returns a VARCHAR(10): 'Large' for 2000 or more, 'Medium' for 500 or more (but below 2000), otherwise 'Small'. Declare it DETERMINISTIC.",
   "sol": "DELIMITER //\nCREATE FUNCTION order_size(p_amount DECIMAL(8,2)) RETURNS VARCHAR(10)\nDETERMINISTIC\nBEGIN\n  IF p_amount >= 2000 THEN\n    RETURN 'Large';\n  ELSEIF p_amount >= 500 THEN\n    RETURN 'Medium';\n  END IF;\n  RETURN 'Small';\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;",
     "expected": "order_id\tsize\n1\tMedium\n2\tMedium\n3\tLarge\n4\tSmall\n5\tMedium\n6\tMedium\n7\tSmall"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;",
     "expected": "order_id\tsize\n1\tMedium\n2\tMedium\n3\tLarge\n4\tSmall\n5\tMedium\n6\tMedium\n7\tSmall\n8\tLarge\n9\tSmall\n10\tMedium"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;",
     "expected": "order_id\tsize\n1\tMedium\n2\tMedium\n3\tLarge\n4\tSmall\n5\tMedium\n6\tMedium\n7\tSmall"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;",
     "expected": "order_id\tsize\n1\tMedium\n2\tMedium\n4\tSmall\n5\tMedium\n6\tMedium"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;",
     "expected": "order_id\tsize\n1\tMedium\n2\tMedium\n3\tMedium\n4\tSmall\n5\tMedium\n6\tMedium\n7\tSmall\n11\tMedium"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT order_id, order_size(amount) AS size FROM Orders ORDER BY order_id;",
     "expected": "order_id\tsize\n1\tMedium\n2\tMedium\n3\tLarge\n4\tSmall\n5\tMedium\n6\tMedium\n7\tSmall\n12\tSmall\n13\tLarge\n14\tSmall"
    }
   ]
  },
  {
   "n": 32,
   "setup": "shop",
   "topic": "Functions",
   "syl": true,
   "q": "The support team wants to know how many orders a customer has placed. Create a function customer_order_count with a parameter p_customer_id (INT) that returns the number of orders of that customer as INT. Declare it READS SQL DATA.",
   "sol": "DELIMITER //\nCREATE FUNCTION customer_order_count(p_customer_id INT) RETURNS INT\nREADS SQL DATA\nBEGIN\n  DECLARE v_count INT;\n  SELECT COUNT(*) INTO v_count FROM Orders WHERE customer_id = p_customer_id;\n  RETURN v_count;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\torders\n1\t2\n2\t2\n3\t2\n4\t1\n5\t0"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\torders\n1\t2\n2\t2\n3\t2\n4\t2\n5\t2"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\torders\n1\t2\n2\t2\n3\t2\n4\t1\n5\t0"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\torders\n1\t2\n2\t0\n3\t2\n4\t1\n5\t0\n6\t0"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\torders\n1\t2\n2\t2\n3\t2\n4\t2\n5\t0"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT customer_id, customer_order_count(customer_id) AS orders FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\torders\n1\t2\n2\t2\n3\t2\n4\t1\n5\t0\n7\t2\n8\t1"
    }
   ]
  },
  {
   "n": 33,
   "setup": "shop",
   "topic": "Functions",
   "syl": true,
   "q": "For courier labels, create a function full_label with the parameters p_name (VARCHAR(50)) and p_city (VARCHAR(30)) that returns a VARCHAR(100): the name in capital letters followed by the city in brackets, for example ANIL KUMAR (Delhi). Declare it DETERMINISTIC.",
   "sol": "DELIMITER //\nCREATE FUNCTION full_label(p_name VARCHAR(50), p_city VARCHAR(30)) RETURNS VARCHAR(100)\nDETERMINISTIC\nBEGIN\n  RETURN CONCAT(UPPER(p_name), ' (', p_city, ')');\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;",
     "expected": "label\nANIL KUMAR (Delhi)\nBINA SHAH (Mumbai)\nCHARU JAIN (Delhi)\nDEV PATEL (Surat)\nESHA RAO (Mumbai)"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;",
     "expected": "label\nANIL KUMAR (Delhi)\nBINA SHAH (Mumbai)\nCHARU JAIN (Delhi)\nDEV PATEL (Surat)\nESHA RAO (Mumbai)"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;",
     "expected": "label\nANIL KUMAR (Delhi)\nBINA SHAH (Mumbai)\nCHARU JAIN (Delhi)\nDEV PATEL (Surat)\nESHA RAO (Mumbai)"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;",
     "expected": "label\nANIL KUMAR (Delhi)\nBINA SHAH (Mumbai)\nCHARU JAIN (Delhi)\nDEV PATEL (Surat)\nESHA RAO (Mumbai)\nFARAH KHAN (Pune)"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;",
     "expected": "label\nANIL KUMAR (Delhi)\nBINA SHAH (Mumbai)\nCHARU JAIN (Delhi)\nDEV PATEL (Surat)\nESHA RAO (Mumbai)"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT full_label(customer_name, city) AS label FROM Customer ORDER BY customer_id;",
     "expected": "label\nANIL KUMAR (Delhi)\nBINA SHAH (Mumbai)\nCHARU JAIN (Delhi)\nDEV PATEL (Surat)\nESHA RAO (Mumbai)\nGOPAL DAS (Delhi)\nHINA ROY (Surat)"
    }
   ]
  },
  {
   "n": 34,
   "setup": "shop",
   "topic": "Functions",
   "syl": true,
   "q": "QuickKart runs discount offers. Create a function discounted_price with the parameters p_amount (DECIMAL(8,2)) and p_percent (INT) that returns the amount after reducing it by the given percent, rounded to 2 decimals, as DECIMAL(8,2). Declare it DETERMINISTIC.",
   "sol": "DELIMITER //\nCREATE FUNCTION discounted_price(p_amount DECIMAL(8,2), p_percent INT) RETURNS DECIMAL(8,2)\nDETERMINISTIC\nBEGIN\n  RETURN ROUND(p_amount - p_amount * p_percent / 100, 2);\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;",
     "expected": "order_id\toff_10\toff_25\n1\t1080.00\t900.00\n2\t720.00\t600.00\n3\t2250.00\t1875.00\n4\t405.00\t337.50\n5\t1350.00\t1125.00\n6\t540.00\t450.00\n7\t270.00\t225.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;",
     "expected": "order_id\toff_10\toff_25\n1\t1080.00\t900.00\n2\t720.00\t600.00\n3\t2250.00\t1875.00\n4\t405.00\t337.50\n5\t1350.00\t1125.00\n6\t540.00\t450.00\n7\t270.00\t225.00\n8\t1800.00\t1500.00\n9\t449.99\t374.99\n10\t450.00\t375.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;",
     "expected": "order_id\toff_10\toff_25\n1\t1080.00\t900.00\n2\t720.00\t600.00\n3\t2250.00\t1875.00\n4\t405.00\t337.50\n5\t1350.00\t1125.00\n6\t540.00\t450.00\n7\t270.00\t225.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;",
     "expected": "order_id\toff_10\toff_25\n1\t1080.00\t900.00\n2\t720.00\t600.00\n4\t405.00\t337.50\n5\t1350.00\t1125.00\n6\t540.00\t450.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;",
     "expected": "order_id\toff_10\toff_25\n1\t1080.00\t900.00\n2\t720.00\t600.00\n3\t1349.99\t1124.99\n4\t405.00\t337.50\n5\t1349.99\t1124.99\n6\t540.00\t450.00\n7\t270.00\t225.00\n11\t1350.00\t1125.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT order_id, discounted_price(amount, 10) AS off_10, discounted_price(amount, 25) AS off_25 FROM Orders ORDER BY order_id;",
     "expected": "order_id\toff_10\toff_25\n1\t1080.00\t900.00\n2\t720.00\t600.00\n3\t2250.00\t1875.00\n4\t405.00\t337.50\n5\t1350.00\t1125.00\n6\t540.00\t450.00\n7\t270.00\t225.00\n12\t89.55\t74.63\n13\t2880.00\t2400.00\n14\t135.23\t112.69"
    }
   ]
  },
  {
   "n": 35,
   "setup": "shop",
   "topic": "Views",
   "syl": true,
   "q": "The accounts team only wants to see delivered orders. Create a view delivered_orders that shows order_id, customer_id and amount of the orders whose status is 'Delivered'.",
   "sol": "CREATE VIEW delivered_orders AS\nSELECT order_id, customer_id, amount\nFROM Orders\nWHERE status = 'Delivered';",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM delivered_orders ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tamount\n1\t1\t1200.00\n3\t2\t2500.00\n5\t3\t1500.00\n7\t2\t300.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM delivered_orders ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tamount\n1\t1\t1200.00\n3\t2\t2500.00\n5\t3\t1500.00\n7\t2\t300.00\n8\t5\t2000.00\n9\t4\t499.99"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM delivered_orders ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tamount\n1\t1\t1200.00\n2\t1\t800.00\n3\t2\t2500.00\n4\t3\t450.00\n5\t3\t1500.00\n6\t4\t600.00\n7\t2\t300.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM delivered_orders ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tamount\n1\t1\t1200.00\n5\t3\t1500.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM delivered_orders ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tamount\n1\t1\t1200.00\n3\t2\t1499.99\n5\t3\t1499.99\n7\t2\t300.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM delivered_orders ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tamount\n1\t1\t1200.00\n3\t2\t2500.00\n5\t3\t1500.00\n7\t2\t300.00\n12\t7\t99.50\n13\t8\t3200.00"
    }
   ]
  },
  {
   "n": 36,
   "setup": "shop",
   "topic": "Views",
   "syl": true,
   "q": "The support team wants customer names next to their orders. Create a view customer_orders that shows customer_name, order_id, amount and status by joining Customer and Orders.",
   "sol": "CREATE VIEW customer_orders AS\nSELECT c.customer_name, o.order_id, o.amount, o.status\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM customer_orders ORDER BY order_id;",
     "expected": "customer_name\torder_id\tamount\tstatus\nAnil Kumar\t1\t1200.00\tDelivered\nAnil Kumar\t2\t800.00\tPending\nBina Shah\t3\t2500.00\tDelivered\nCharu Jain\t4\t450.00\tCancelled\nCharu Jain\t5\t1500.00\tDelivered\nDev Patel\t6\t600.00\tPending\nBina Shah\t7\t300.00\tDelivered"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM customer_orders ORDER BY order_id;",
     "expected": "customer_name\torder_id\tamount\tstatus\nAnil Kumar\t1\t1200.00\tDelivered\nAnil Kumar\t2\t800.00\tPending\nBina Shah\t3\t2500.00\tDelivered\nCharu Jain\t4\t450.00\tCancelled\nCharu Jain\t5\t1500.00\tDelivered\nDev Patel\t6\t600.00\tPending\nBina Shah\t7\t300.00\tDelivered\nEsha Rao\t8\t2000.00\tDelivered\nDev Patel\t9\t499.99\tDelivered\nEsha Rao\t10\t500.00\tPending"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM customer_orders ORDER BY order_id;",
     "expected": "customer_name\torder_id\tamount\tstatus\nAnil Kumar\t1\t1200.00\tDelivered\nAnil Kumar\t2\t800.00\tDelivered\nBina Shah\t3\t2500.00\tDelivered\nCharu Jain\t4\t450.00\tDelivered\nCharu Jain\t5\t1500.00\tDelivered\nDev Patel\t6\t600.00\tDelivered\nBina Shah\t7\t300.00\tDelivered"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM customer_orders ORDER BY order_id;",
     "expected": "customer_name\torder_id\tamount\tstatus\nAnil Kumar\t1\t1200.00\tDelivered\nAnil Kumar\t2\t800.00\tPending\nCharu Jain\t4\t450.00\tCancelled\nCharu Jain\t5\t1500.00\tDelivered\nDev Patel\t6\t600.00\tPending"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM customer_orders ORDER BY order_id;",
     "expected": "customer_name\torder_id\tamount\tstatus\nAnil Kumar\t1\t1200.00\tDelivered\nAnil Kumar\t2\t800.00\tPending\nBina Shah\t3\t1499.99\tDelivered\nCharu Jain\t4\t450.00\tCancelled\nCharu Jain\t5\t1499.99\tDelivered\nDev Patel\t6\t600.00\tPending\nBina Shah\t7\t300.00\tDelivered\nDev Patel\t11\t1500.00\tCancelled"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM customer_orders ORDER BY order_id;",
     "expected": "customer_name\torder_id\tamount\tstatus\nAnil Kumar\t1\t1200.00\tDelivered\nAnil Kumar\t2\t800.00\tPending\nBina Shah\t3\t2500.00\tDelivered\nCharu Jain\t4\t450.00\tCancelled\nCharu Jain\t5\t1500.00\tDelivered\nDev Patel\t6\t600.00\tPending\nBina Shah\t7\t300.00\tDelivered\nGopal Das\t12\t99.50\tDelivered\nHina Roy\t13\t3200.00\tDelivered\nGopal Das\t14\t150.25\tPending"
    }
   ]
  },
  {
   "n": 37,
   "setup": "shop",
   "topic": "Views",
   "syl": true,
   "q": "The marketing team wants to know how many customers live in each city. Create a view city_summary that shows city and the number of customers in it as total_customers.",
   "sol": "CREATE VIEW city_summary AS\nSELECT city, COUNT(*) AS total_customers\nFROM Customer\nGROUP BY city;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM city_summary ORDER BY city;",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM city_summary ORDER BY city;",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM city_summary ORDER BY city;",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM city_summary ORDER BY city;",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nPune\t1\nSurat\t1"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM city_summary ORDER BY city;",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM city_summary ORDER BY city;",
     "expected": "city\ttotal_customers\nDelhi\t3\nMumbai\t2\nSurat\t2"
    }
   ]
  },
  {
   "n": 38,
   "setup": "shop",
   "topic": "Views",
   "syl": true,
   "q": "The sales head wants to know how much each customer has ordered. Create a view customer_totals that shows customer_name and the total amount of all their orders as total_spent (customers without orders are not needed).",
   "sol": "CREATE VIEW customer_totals AS\nSELECT c.customer_name, SUM(o.amount) AS total_spent\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nGROUP BY c.customer_id, c.customer_name;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM customer_totals ORDER BY customer_name;",
     "expected": "customer_name\ttotal_spent\nAnil Kumar\t2000.00\nBina Shah\t2800.00\nCharu Jain\t1950.00\nDev Patel\t600.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM customer_totals ORDER BY customer_name;",
     "expected": "customer_name\ttotal_spent\nAnil Kumar\t2000.00\nBina Shah\t2800.00\nCharu Jain\t1950.00\nDev Patel\t1099.99\nEsha Rao\t2500.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM customer_totals ORDER BY customer_name;",
     "expected": "customer_name\ttotal_spent\nAnil Kumar\t2000.00\nBina Shah\t2800.00\nCharu Jain\t1950.00\nDev Patel\t600.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM customer_totals ORDER BY customer_name;",
     "expected": "customer_name\ttotal_spent\nAnil Kumar\t2000.00\nCharu Jain\t1950.00\nDev Patel\t600.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM customer_totals ORDER BY customer_name;",
     "expected": "customer_name\ttotal_spent\nAnil Kumar\t2000.00\nBina Shah\t1799.99\nCharu Jain\t1949.99\nDev Patel\t2100.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM customer_totals ORDER BY customer_name;",
     "expected": "customer_name\ttotal_spent\nAnil Kumar\t2000.00\nBina Shah\t2800.00\nCharu Jain\t1950.00\nDev Patel\t600.00\nGopal Das\t249.75\nHina Roy\t3200.00"
    }
   ]
  },
  {
   "n": 39,
   "setup": "shop",
   "topic": "Views",
   "syl": true,
   "q": "QuickKart wants to send a thank-you gift to its big buyers. Create a view high_value_customers that shows the customer_name and city of customers who have placed at least one order of 1500 or more.",
   "sol": "CREATE VIEW high_value_customers AS\nSELECT DISTINCT c.customer_name, c.city\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nWHERE o.amount >= 1500;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM high_value_customers ORDER BY customer_name;",
     "expected": "customer_name\tcity\nBina Shah\tMumbai\nCharu Jain\tDelhi"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM high_value_customers ORDER BY customer_name;",
     "expected": "customer_name\tcity\nBina Shah\tMumbai\nCharu Jain\tDelhi\nEsha Rao\tMumbai"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM high_value_customers ORDER BY customer_name;",
     "expected": "customer_name\tcity\nBina Shah\tMumbai\nCharu Jain\tDelhi"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM high_value_customers ORDER BY customer_name;",
     "expected": "customer_name\tcity\nCharu Jain\tDelhi"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM high_value_customers ORDER BY customer_name;",
     "expected": "customer_name\tcity\nDev Patel\tSurat"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM high_value_customers ORDER BY customer_name;",
     "expected": "customer_name\tcity\nBina Shah\tMumbai\nCharu Jain\tDelhi\nHina Roy\tSurat"
    }
   ]
  }
 ]
};
