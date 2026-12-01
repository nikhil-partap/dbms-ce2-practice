// The step-by-step SQL flow, built by tools-build-ladder.js. Steps climb to exam level; questions with tp:true are the photographed practice questions.
// expected = output of the model solution on real MySQL 8.0.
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
   "n": "W1",
   "setup": "shop",
   "stage": "Warm-up: plain queries",
   "title": "Select everything",
   "syl": true,
   "q": "Display every column of the Customer table.",
   "start": "SELECT ____ FROM Customer;",
   "hint": "A star (*) means all columns.",
   "sol": "SELECT * FROM Customer;",
   "type": "query",
   "learn": {
    "t": "SELECT picks columns, FROM names the table. A star means every column.",
    "c": "SELECT column1, column2 FROM table_name;\nSELECT * FROM table_name;"
   },
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "customer_id\tcustomer_name\tcity\n1\tAnil Kumar\tDelhi\n2\tBina Shah\tMumbai\n3\tCharu Jain\tDelhi\n4\tDev Patel\tSurat\n5\tEsha Rao\tMumbai"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "",
     "expected": "customer_id\tcustomer_name\tcity\n1\tAnil Kumar\tDelhi\n2\tBina Shah\tMumbai\n3\tCharu Jain\tDelhi\n4\tDev Patel\tSurat\n5\tEsha Rao\tMumbai"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "",
     "expected": "customer_id\tcustomer_name\tcity\n1\tAnil Kumar\tDelhi\n2\tBina Shah\tMumbai\n3\tCharu Jain\tDelhi\n4\tDev Patel\tSurat\n5\tEsha Rao\tMumbai"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "",
     "expected": "customer_id\tcustomer_name\tcity\n1\tAnil Kumar\tDelhi\n2\tBina Shah\tMumbai\n3\tCharu Jain\tDelhi\n4\tDev Patel\tSurat\n5\tEsha Rao\tMumbai\n6\tFarah Khan\tPune"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "",
     "expected": "customer_id\tcustomer_name\tcity\n1\tAnil Kumar\tDelhi\n2\tBina Shah\tMumbai\n3\tCharu Jain\tDelhi\n4\tDev Patel\tSurat\n5\tEsha Rao\tMumbai"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "",
     "expected": "customer_id\tcustomer_name\tcity\n1\tAnil Kumar\tDelhi\n2\tBina Shah\tMumbai\n3\tCharu Jain\tDelhi\n4\tDev Patel\tSurat\n5\tEsha Rao\tMumbai\n7\tGopal Das\tDelhi\n8\tHina Roy\tSurat"
    }
   ]
  },
  {
   "n": "W2",
   "setup": "shop",
   "stage": "Warm-up: plain queries",
   "title": "Filter and sort",
   "syl": true,
   "q": "Display the order_id and amount of the orders whose status is 'Delivered', sorted by order_id.",
   "start": "SELECT order_id, amount\nFROM Orders\nWHERE status = ____\nORDER BY ____;",
   "hint": "Text values go in single quotes: 'Delivered'.",
   "sol": "SELECT order_id, amount\nFROM Orders\nWHERE status = 'Delivered'\nORDER BY order_id;",
   "type": "query",
   "learn": {
    "t": "WHERE keeps only the rows that match a condition. ORDER BY sorts the result. Text values go in single quotes.",
    "c": "SELECT column1, column2\nFROM table_name\nWHERE column3 = 'text'\nORDER BY column1;"
   },
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "order_id\tamount\n1\t1200.00\n3\t2500.00\n5\t1500.00\n7\t300.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "",
     "expected": "order_id\tamount\n1\t1200.00\n3\t2500.00\n5\t1500.00\n7\t300.00\n8\t2000.00\n9\t499.99"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "",
     "expected": "order_id\tamount\n1\t1200.00\n2\t800.00\n3\t2500.00\n4\t450.00\n5\t1500.00\n6\t600.00\n7\t300.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "",
     "expected": "order_id\tamount\n1\t1200.00\n5\t1500.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "",
     "expected": "order_id\tamount\n1\t1200.00\n3\t1499.99\n5\t1499.99\n7\t300.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "",
     "expected": "order_id\tamount\n1\t1200.00\n3\t2500.00\n5\t1500.00\n7\t300.00\n12\t99.50\n13\t3200.00"
    }
   ]
  },
  {
   "n": "W3",
   "setup": "shop",
   "stage": "Warm-up: plain queries",
   "title": "Count per group",
   "syl": true,
   "q": "Display each city and the number of customers in it as total_customers, sorted by city.",
   "start": "SELECT city, COUNT(*) AS total_customers\nFROM Customer\nGROUP BY ____\nORDER BY city;",
   "hint": "Group by the column you want one row for.",
   "sol": "SELECT city, COUNT(*) AS total_customers\nFROM Customer\nGROUP BY city\nORDER BY city;",
   "type": "query",
   "learn": {
    "t": "GROUP BY makes one result row for each different value of a column. COUNT(*) counts the rows in each group, and AS gives the count a column name.",
    "c": "SELECT column1, COUNT(*) AS new_name\nFROM table_name\nGROUP BY column1;"
   },
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nPune\t1\nSurat\t1"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "",
     "expected": "city\ttotal_customers\nDelhi\t2\nMumbai\t2\nSurat\t1"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "",
     "expected": "city\ttotal_customers\nDelhi\t3\nMumbai\t2\nSurat\t2"
    }
   ]
  },
  {
   "n": "W4",
   "setup": "shop",
   "stage": "Warm-up: plain queries",
   "title": "Join two tables",
   "syl": true,
   "q": "Display customer_name, order_id and amount for every order, sorted by order_id. Join Customer and Orders on customer_id.",
   "start": "SELECT c.customer_name, o.order_id, o.amount\nFROM Customer c\nJOIN Orders o ON c.customer_id = ____\nORDER BY o.order_id;",
   "hint": "The matching column in Orders is o.customer_id.",
   "sol": "SELECT c.customer_name, o.order_id, o.amount\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nORDER BY o.order_id;",
   "type": "query",
   "learn": {
    "t": "JOIN puts rows of two tables side by side where a column matches. Short names (c, o) save typing.",
    "c": "SELECT a.column1, b.column2\nFROM table_a a\nJOIN table_b b ON a.key_column = b.key_column;"
   },
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "customer_name\torder_id\tamount\nAnil Kumar\t1\t1200.00\nAnil Kumar\t2\t800.00\nBina Shah\t3\t2500.00\nCharu Jain\t4\t450.00\nCharu Jain\t5\t1500.00\nDev Patel\t6\t600.00\nBina Shah\t7\t300.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "",
     "expected": "customer_name\torder_id\tamount\nAnil Kumar\t1\t1200.00\nAnil Kumar\t2\t800.00\nBina Shah\t3\t2500.00\nCharu Jain\t4\t450.00\nCharu Jain\t5\t1500.00\nDev Patel\t6\t600.00\nBina Shah\t7\t300.00\nEsha Rao\t8\t2000.00\nDev Patel\t9\t499.99\nEsha Rao\t10\t500.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "",
     "expected": "customer_name\torder_id\tamount\nAnil Kumar\t1\t1200.00\nAnil Kumar\t2\t800.00\nBina Shah\t3\t2500.00\nCharu Jain\t4\t450.00\nCharu Jain\t5\t1500.00\nDev Patel\t6\t600.00\nBina Shah\t7\t300.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "",
     "expected": "customer_name\torder_id\tamount\nAnil Kumar\t1\t1200.00\nAnil Kumar\t2\t800.00\nCharu Jain\t4\t450.00\nCharu Jain\t5\t1500.00\nDev Patel\t6\t600.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "",
     "expected": "customer_name\torder_id\tamount\nAnil Kumar\t1\t1200.00\nAnil Kumar\t2\t800.00\nBina Shah\t3\t1499.99\nCharu Jain\t4\t450.00\nCharu Jain\t5\t1499.99\nDev Patel\t6\t600.00\nBina Shah\t7\t300.00\nDev Patel\t11\t1500.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "",
     "expected": "customer_name\torder_id\tamount\nAnil Kumar\t1\t1200.00\nAnil Kumar\t2\t800.00\nBina Shah\t3\t2500.00\nCharu Jain\t4\t450.00\nCharu Jain\t5\t1500.00\nDev Patel\t6\t600.00\nBina Shah\t7\t300.00\nGopal Das\t12\t99.50\nHina Roy\t13\t3200.00\nGopal Das\t14\t150.25"
    }
   ]
  },
  {
   "n": "V1",
   "setup": "shop",
   "stage": "Views",
   "title": "Your first view",
   "syl": true,
   "q": "Create a view all_customers that shows the customer_id and customer_name of every customer.",
   "start": "CREATE VIEW all_customers AS\nSELECT ____, ____\nFROM Customer;",
   "hint": "A view is a saved SELECT. List the two column names.",
   "sol": "CREATE VIEW all_customers AS\nSELECT customer_id, customer_name\nFROM Customer;",
   "type": "object",
   "learn": {
    "t": "A view is a SELECT saved under a name. After creating it you can use it like a table.",
    "c": "CREATE VIEW view_name AS\nSELECT column1, column2\nFROM table_name;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM all_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n2\tBina Shah\n3\tCharu Jain\n4\tDev Patel\n5\tEsha Rao"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM all_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n2\tBina Shah\n3\tCharu Jain\n4\tDev Patel\n5\tEsha Rao"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM all_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n2\tBina Shah\n3\tCharu Jain\n4\tDev Patel\n5\tEsha Rao"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM all_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n2\tBina Shah\n3\tCharu Jain\n4\tDev Patel\n5\tEsha Rao\n6\tFarah Khan"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM all_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n2\tBina Shah\n3\tCharu Jain\n4\tDev Patel\n5\tEsha Rao"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM all_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n2\tBina Shah\n3\tCharu Jain\n4\tDev Patel\n5\tEsha Rao\n7\tGopal Das\n8\tHina Roy"
    }
   ]
  },
  {
   "n": "V2",
   "setup": "shop",
   "stage": "Views",
   "title": "A view with a condition",
   "syl": true,
   "q": "Create a view delhi_customers that shows customer_id and customer_name of the customers who live in 'Delhi'.",
   "start": "CREATE VIEW delhi_customers AS\nSELECT customer_id, customer_name\nFROM Customer\nWHERE ____;",
   "hint": "city = 'Delhi'",
   "sol": "CREATE VIEW delhi_customers AS\nSELECT customer_id, customer_name\nFROM Customer\nWHERE city = 'Delhi';",
   "type": "object",
   "learn": {
    "t": "The SELECT inside a view can have a WHERE, so the view shows only some rows.",
    "c": "CREATE VIEW view_name AS\nSELECT column1, column2\nFROM table_name\nWHERE column3 = 'text';"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM delhi_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n3\tCharu Jain"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM delhi_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n3\tCharu Jain"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM delhi_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n3\tCharu Jain"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM delhi_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n3\tCharu Jain"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM delhi_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n3\tCharu Jain"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM delhi_customers ORDER BY customer_id;",
     "expected": "customer_id\tcustomer_name\n1\tAnil Kumar\n3\tCharu Jain\n7\tGopal Das"
    }
   ]
  },
  {
   "n": "V3",
   "setup": "shop",
   "stage": "Views",
   "title": "A view from a blank page",
   "syl": true,
   "q": "Create a view pending_orders that shows order_id and amount of the orders whose status is 'Pending'.",
   "start": "",
   "hint": "Same shape as the last two: CREATE VIEW name AS SELECT ... FROM ... WHERE ...;",
   "sol": "CREATE VIEW pending_orders AS\nSELECT order_id, amount\nFROM Orders\nWHERE status = 'Pending';",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM pending_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n2\t800.00\n6\t600.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM pending_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n2\t800.00\n6\t600.00\n10\t500.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM pending_orders ORDER BY order_id;",
     "expected": ""
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM pending_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n2\t800.00\n6\t600.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM pending_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n2\t800.00\n6\t600.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM pending_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n2\t800.00\n6\t600.00\n14\t150.25"
    }
   ]
  },
  {
   "n": "K1",
   "setup": "shop",
   "stage": "Views",
   "title": "Only the delivered orders",
   "syl": true,
   "q": "Create a view delivered_only that shows the order_id and amount of the orders whose status is 'Delivered'.",
   "start": "",
   "hint": "The table is Orders (ORDER alone is a reserved word). The filter is status = 'Delivered'.",
   "sol": "CREATE VIEW delivered_only AS\nSELECT order_id, amount\nFROM Orders\nWHERE status = 'Delivered';",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM delivered_only ORDER BY order_id;",
     "expected": "order_id\tamount\n1\t1200.00\n3\t2500.00\n5\t1500.00\n7\t300.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM delivered_only ORDER BY order_id;",
     "expected": "order_id\tamount\n1\t1200.00\n3\t2500.00\n5\t1500.00\n7\t300.00\n8\t2000.00\n9\t499.99"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM delivered_only ORDER BY order_id;",
     "expected": "order_id\tamount\n1\t1200.00\n2\t800.00\n3\t2500.00\n4\t450.00\n5\t1500.00\n6\t600.00\n7\t300.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM delivered_only ORDER BY order_id;",
     "expected": "order_id\tamount\n1\t1200.00\n5\t1500.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM delivered_only ORDER BY order_id;",
     "expected": "order_id\tamount\n1\t1200.00\n3\t1499.99\n5\t1499.99\n7\t300.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM delivered_only ORDER BY order_id;",
     "expected": "order_id\tamount\n1\t1200.00\n3\t2500.00\n5\t1500.00\n7\t300.00\n12\t99.50\n13\t3200.00"
    }
   ]
  },
  {
   "n": "K2",
   "setup": "shop",
   "stage": "Views",
   "title": "A view with IN",
   "syl": true,
   "q": "Create a view pending_or_cancelled that shows order_id, customer_id and status of the orders that are either 'Pending' or 'Cancelled'.",
   "start": "",
   "hint": "status IN ('Pending', 'Cancelled'): the values are separated by commas, never by OR.",
   "sol": "CREATE VIEW pending_or_cancelled AS\nSELECT order_id, customer_id, status\nFROM Orders\nWHERE status IN ('Pending', 'Cancelled');",
   "type": "object",
   "learn": {
    "t": "IN checks a column against a list of values. The values are separated by commas, never by OR.",
    "c": "WHERE column1 IN ('value1', 'value2')"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM pending_or_cancelled ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tstatus\n2\t1\tPending\n4\t3\tCancelled\n6\t4\tPending"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM pending_or_cancelled ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tstatus\n2\t1\tPending\n4\t3\tCancelled\n6\t4\tPending\n10\t5\tPending"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM pending_or_cancelled ORDER BY order_id;",
     "expected": ""
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM pending_or_cancelled ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tstatus\n2\t1\tPending\n4\t3\tCancelled\n6\t4\tPending"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM pending_or_cancelled ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tstatus\n2\t1\tPending\n4\t3\tCancelled\n6\t4\tPending\n11\t4\tCancelled"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM pending_or_cancelled ORDER BY order_id;",
     "expected": "order_id\tcustomer_id\tstatus\n2\t1\tPending\n4\t3\tCancelled\n6\t4\tPending\n14\t7\tPending"
    }
   ]
  },
  {
   "n": "V4",
   "setup": "shop",
   "stage": "Views",
   "title": "A view that counts",
   "syl": true,
   "q": "Create a view orders_per_customer that shows customer_id and the number of orders of that customer as total_orders.",
   "start": "CREATE VIEW orders_per_customer AS\nSELECT customer_id, COUNT(*) AS total_orders\nFROM Orders\n____;",
   "hint": "GROUP BY customer_id",
   "sol": "CREATE VIEW orders_per_customer AS\nSELECT customer_id, COUNT(*) AS total_orders\nFROM Orders\nGROUP BY customer_id;",
   "type": "object",
   "learn": {
    "t": "A view can hold a GROUP BY query. Remember the rule: every column in SELECT that is not inside COUNT, SUM, AVG, MIN or MAX must be in GROUP BY.",
    "c": "CREATE VIEW view_name AS\nSELECT column1, COUNT(*) AS new_name\nFROM table_name\nGROUP BY column1;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM orders_per_customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal_orders\n1\t2\n2\t2\n3\t2\n4\t1"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM orders_per_customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal_orders\n1\t2\n2\t2\n3\t2\n4\t2\n5\t2"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM orders_per_customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal_orders\n1\t2\n2\t2\n3\t2\n4\t1"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM orders_per_customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal_orders\n1\t2\n3\t2\n4\t1"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM orders_per_customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal_orders\n1\t2\n2\t2\n3\t2\n4\t2"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM orders_per_customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal_orders\n1\t2\n2\t2\n3\t2\n4\t1\n7\t2\n8\t1"
    }
   ]
  },
  {
   "n": "K3",
   "setup": "shop",
   "stage": "Views",
   "title": "Sum with a filter",
   "syl": true,
   "q": "Create a view delivered_total that shows each customer_id and the total amount of that customer's 'Delivered' orders, as a column named total_delivered.",
   "start": "",
   "hint": "WHERE comes before GROUP BY: first keep the delivered rows, then group them by customer_id and SUM(amount).",
   "sol": "CREATE VIEW delivered_total AS\nSELECT customer_id, SUM(amount) AS total_delivered\nFROM Orders\nWHERE status = 'Delivered'\nGROUP BY customer_id;",
   "type": "object",
   "learn": {
    "t": "SUM adds up a column per group. When a query has both, WHERE comes before GROUP BY: first drop the unwanted rows, then group what is left.",
    "c": "SELECT column1, SUM(column2) AS new_name\nFROM table_name\nWHERE column3 = 'text'\nGROUP BY column1;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM delivered_total ORDER BY customer_id;",
     "expected": "customer_id\ttotal_delivered\n1\t1200.00\n2\t2800.00\n3\t1500.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM delivered_total ORDER BY customer_id;",
     "expected": "customer_id\ttotal_delivered\n1\t1200.00\n2\t2800.00\n3\t1500.00\n4\t499.99\n5\t2000.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM delivered_total ORDER BY customer_id;",
     "expected": "customer_id\ttotal_delivered\n1\t2000.00\n2\t2800.00\n3\t1950.00\n4\t600.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM delivered_total ORDER BY customer_id;",
     "expected": "customer_id\ttotal_delivered\n1\t1200.00\n3\t1500.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM delivered_total ORDER BY customer_id;",
     "expected": "customer_id\ttotal_delivered\n1\t1200.00\n2\t1799.99\n3\t1499.99"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM delivered_total ORDER BY customer_id;",
     "expected": "customer_id\ttotal_delivered\n1\t1200.00\n2\t2800.00\n3\t1500.00\n7\t99.50\n8\t3200.00"
    }
   ]
  },
  {
   "n": "V5",
   "setup": "shop",
   "stage": "Views",
   "title": "A view over a join",
   "syl": true,
   "q": "Create a view order_details that shows order_id, customer_name and amount by joining Customer and Orders.",
   "start": "",
   "hint": "Use the join from the warm-up inside CREATE VIEW ... AS.",
   "sol": "CREATE VIEW order_details AS\nSELECT o.order_id, c.customer_name, o.amount\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id;",
   "type": "object",
   "learn": {
    "t": "A view can be built on a JOIN of two tables.",
    "c": "CREATE VIEW view_name AS\nSELECT a.column1, b.column2\nFROM table_a a\nJOIN table_b b ON a.key_column = b.key_column;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM order_details ORDER BY order_id;",
     "expected": "order_id\tcustomer_name\tamount\n1\tAnil Kumar\t1200.00\n2\tAnil Kumar\t800.00\n3\tBina Shah\t2500.00\n4\tCharu Jain\t450.00\n5\tCharu Jain\t1500.00\n6\tDev Patel\t600.00\n7\tBina Shah\t300.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM order_details ORDER BY order_id;",
     "expected": "order_id\tcustomer_name\tamount\n1\tAnil Kumar\t1200.00\n2\tAnil Kumar\t800.00\n3\tBina Shah\t2500.00\n4\tCharu Jain\t450.00\n5\tCharu Jain\t1500.00\n6\tDev Patel\t600.00\n7\tBina Shah\t300.00\n8\tEsha Rao\t2000.00\n9\tDev Patel\t499.99\n10\tEsha Rao\t500.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM order_details ORDER BY order_id;",
     "expected": "order_id\tcustomer_name\tamount\n1\tAnil Kumar\t1200.00\n2\tAnil Kumar\t800.00\n3\tBina Shah\t2500.00\n4\tCharu Jain\t450.00\n5\tCharu Jain\t1500.00\n6\tDev Patel\t600.00\n7\tBina Shah\t300.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM order_details ORDER BY order_id;",
     "expected": "order_id\tcustomer_name\tamount\n1\tAnil Kumar\t1200.00\n2\tAnil Kumar\t800.00\n4\tCharu Jain\t450.00\n5\tCharu Jain\t1500.00\n6\tDev Patel\t600.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM order_details ORDER BY order_id;",
     "expected": "order_id\tcustomer_name\tamount\n1\tAnil Kumar\t1200.00\n2\tAnil Kumar\t800.00\n3\tBina Shah\t1499.99\n4\tCharu Jain\t450.00\n5\tCharu Jain\t1499.99\n6\tDev Patel\t600.00\n7\tBina Shah\t300.00\n11\tDev Patel\t1500.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM order_details ORDER BY order_id;",
     "expected": "order_id\tcustomer_name\tamount\n1\tAnil Kumar\t1200.00\n2\tAnil Kumar\t800.00\n3\tBina Shah\t2500.00\n4\tCharu Jain\t450.00\n5\tCharu Jain\t1500.00\n6\tDev Patel\t600.00\n7\tBina Shah\t300.00\n12\tGopal Das\t99.50\n13\tHina Roy\t3200.00\n14\tGopal Das\t150.25"
    }
   ]
  },
  {
   "n": "V6",
   "setup": "shop",
   "stage": "Views",
   "title": "Replace a view",
   "syl": true,
   "q": "A view can be redefined without dropping it. The code first creates a view big_orders (order_id and amount of orders of 1000 or more). Add a CREATE OR REPLACE VIEW statement so that big_orders shows only orders of 2000 or more.",
   "start": "CREATE VIEW big_orders AS\nSELECT order_id, amount FROM Orders WHERE amount >= 1000;\n\nCREATE OR REPLACE VIEW big_orders AS\n____;",
   "hint": "Write the same SELECT with amount >= 2000.",
   "sol": "CREATE VIEW big_orders AS\nSELECT order_id, amount FROM Orders WHERE amount >= 1000;\n\nCREATE OR REPLACE VIEW big_orders AS\nSELECT order_id, amount FROM Orders WHERE amount >= 2000;",
   "type": "object",
   "learn": {
    "t": "CREATE OR REPLACE VIEW gives an existing view a new definition without dropping it first.",
    "c": "CREATE OR REPLACE VIEW view_name AS\nSELECT ...;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM big_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n3\t2500.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM big_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n3\t2500.00\n8\t2000.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM big_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n3\t2500.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM big_orders ORDER BY order_id;",
     "expected": ""
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM big_orders ORDER BY order_id;",
     "expected": ""
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM big_orders ORDER BY order_id;",
     "expected": "order_id\tamount\n3\t2500.00\n13\t3200.00"
    }
   ]
  },
  {
   "n": "V7",
   "setup": "shop",
   "stage": "Views",
   "title": "Exam level: sales per city",
   "syl": true,
   "q": "The sales head wants the delivered sales of each city. Create a view city_sales that shows city and the total amount of the 'Delivered' orders of customers from that city as total_sales (cities without delivered orders are not needed).",
   "start": "",
   "hint": "Join Customer and Orders, keep status = 'Delivered', GROUP BY city, SUM(amount).",
   "sol": "CREATE VIEW city_sales AS\nSELECT c.city, SUM(o.amount) AS total_sales\nFROM Customer c\nJOIN Orders o ON c.customer_id = o.customer_id\nWHERE o.status = 'Delivered'\nGROUP BY c.city;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT * FROM city_sales ORDER BY city;",
     "expected": "city\ttotal_sales\nDelhi\t2700.00\nMumbai\t2800.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT * FROM city_sales ORDER BY city;",
     "expected": "city\ttotal_sales\nDelhi\t2700.00\nMumbai\t4800.00\nSurat\t499.99"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT * FROM city_sales ORDER BY city;",
     "expected": "city\ttotal_sales\nDelhi\t3950.00\nMumbai\t2800.00\nSurat\t600.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT * FROM city_sales ORDER BY city;",
     "expected": "city\ttotal_sales\nDelhi\t2700.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT * FROM city_sales ORDER BY city;",
     "expected": "city\ttotal_sales\nDelhi\t2699.99\nMumbai\t1799.99"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT * FROM city_sales ORDER BY city;",
     "expected": "city\ttotal_sales\nDelhi\t2799.50\nMumbai\t2800.00\nSurat\t3200.00"
    }
   ]
  },
  {
   "n": "I1",
   "setup": "product",
   "stage": "Indexes",
   "title": "Create an index",
   "syl": true,
   "q": "Create an index idx_pname on the product_name column of Product.",
   "start": "CREATE INDEX ____ ON Product(____);",
   "hint": "CREATE INDEX index_name ON table(column);",
   "sol": "CREATE INDEX idx_pname ON Product(product_name);",
   "type": "each",
   "learn": {
    "t": "An index helps MySQL find rows by a column quickly. You give the index a name and say which table and column it is on.",
    "c": "CREATE INDEX index_name ON table_name(column_name);"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    }
   ]
  },
  {
   "n": "IB",
   "setup": "product",
   "stage": "Indexes",
   "title": "An index on two columns",
   "syl": true,
   "q": "Create a composite index idx_cat_price on the columns (category, price) of Product.",
   "start": "CREATE INDEX idx_cat_price ON Product(____, ____);",
   "hint": "List the two columns in the order given: category, price.",
   "sol": "CREATE INDEX idx_cat_price ON Product(category, price);",
   "type": "each",
   "learn": {
    "t": "An index can cover several columns. This is a composite index: list the columns in brackets, separated by commas.",
    "c": "CREATE INDEX index_name ON table_name(column1, column2);"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_cat_price\tcategory\nidx_cat_price\tprice\nPRIMARY\tproduct_id"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_cat_price\tcategory\nidx_cat_price\tprice\nPRIMARY\tproduct_id"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_cat_price\tcategory\nidx_cat_price\tprice\nPRIMARY\tproduct_id"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_cat_price\tcategory\nidx_cat_price\tprice\nPRIMARY\tproduct_id"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_cat_price\tcategory\nidx_cat_price\tprice\nPRIMARY\tproduct_id"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_cat_price\tcategory\nidx_cat_price\tprice\nPRIMARY\tproduct_id"
    }
   ]
  },
  {
   "n": "IC",
   "setup": "product",
   "stage": "Indexes",
   "title": "A unique index",
   "syl": true,
   "q": "Create a unique index idx_uname on the product_name column of Product, so that no two products can have the same name.",
   "start": "CREATE ____ INDEX idx_uname ON Product(product_name);",
   "hint": "The missing word is UNIQUE.",
   "sol": "CREATE UNIQUE INDEX idx_uname ON Product(product_name);",
   "type": "each",
   "learn": {
    "t": "Adding the word UNIQUE makes the index also refuse duplicate values in that column.",
    "c": "CREATE UNIQUE INDEX index_name ON table_name(column_name);"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    }
   ]
  },
  {
   "n": "ID",
   "setup": "product",
   "stage": "Indexes",
   "title": "Remove an index",
   "syl": true,
   "q": "The code creates two indexes on Product. Add a statement that removes the index idx_stock again.",
   "start": "CREATE INDEX idx_pname ON Product(product_name);\nCREATE INDEX idx_stock ON Product(stock);\n\nDROP INDEX ____ ON ____;",
   "hint": "DROP INDEX idx_stock ON Product;",
   "sol": "CREATE INDEX idx_pname ON Product(product_name);\nCREATE INDEX idx_stock ON Product(stock);\n\nDROP INDEX idx_stock ON Product;",
   "type": "each",
   "learn": {
    "t": "DROP INDEX removes an index. In MySQL you must also say which table it belongs to.",
    "c": "DROP INDEX index_name ON table_name;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "SELECT index_name AS idx, column_name AS col FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\nidx_pname\tproduct_name\nPRIMARY\tproduct_id"
    }
   ]
  },
  {
   "n": "I2",
   "setup": "product",
   "stage": "Indexes",
   "title": "Composite and unique indexes",
   "syl": true,
   "q": "Create a composite index idx_cat_price on (category, price) of Product, and a unique index idx_uname on product_name.",
   "start": "",
   "hint": "CREATE INDEX name ON Product(category, price); and CREATE UNIQUE INDEX name ON Product(product_name);",
   "sol": "CREATE INDEX idx_cat_price ON Product(category, price);\nCREATE UNIQUE INDEX idx_uname ON Product(product_name);",
   "type": "each",
   "cases": [
    {
     "mut": "",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_cat_price\tcategory\t1\nidx_cat_price\tprice\t1\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_cat_price\tcategory\t1\nidx_cat_price\tprice\t1\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_cat_price\tcategory\t1\nidx_cat_price\tprice\t1\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_cat_price\tcategory\t1\nidx_cat_price\tprice\t1\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_cat_price\tcategory\t1\nidx_cat_price\tprice\t1\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "SELECT index_name AS idx, column_name AS col, non_unique AS dup_allowed FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = 'Product' ORDER BY index_name, seq_in_index;",
     "expected": "idx\tcol\tdup_allowed\nidx_cat_price\tcategory\t1\nidx_cat_price\tprice\t1\nidx_uname\tproduct_name\t0\nPRIMARY\tproduct_id\t0"
    }
   ]
  },
  {
   "n": "B1",
   "setup": "product",
   "stage": "Stored procedures: block and variables",
   "title": "Your first procedure",
   "syl": true,
   "q": "Create a stored procedure hello (no parameters) that displays the text 'Hello' as a column named message. The frame is given; fill the gap.",
   "start": "DELIMITER //\nCREATE PROCEDURE hello()\nBEGIN\n  SELECT ____ AS message;\nEND //\nDELIMITER ;",
   "hint": "'Hello' in single quotes. DELIMITER // lets the semicolons inside the procedure pass through.",
   "sol": "DELIMITER //\nCREATE PROCEDURE hello()\nBEGIN\n  SELECT 'Hello' AS message;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A stored procedure is a named block of SQL kept in the database. DELIMITER // lets the semicolons inside the block pass through; the block itself ends with //. You run a procedure with CALL.",
    "c": "DELIMITER //\nCREATE PROCEDURE procedure_name()\nBEGIN\n  statement;\nEND //\nDELIMITER ;\n\nCALL procedure_name();"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL hello();",
     "expected": "message\nHello"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL hello();",
     "expected": "message\nHello"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL hello();",
     "expected": "message\nHello"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL hello();",
     "expected": "message\nHello"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL hello();",
     "expected": "message\nHello"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL hello();",
     "expected": "message\nHello"
    }
   ]
  },
  {
   "n": "B2",
   "setup": "product",
   "stage": "Stored procedures: block and variables",
   "title": "A query inside a procedure",
   "syl": true,
   "q": "Create a stored procedure show_count that displays the number of products as total.",
   "start": "DELIMITER //\nCREATE PROCEDURE show_count()\nBEGIN\n  ____\nEND //\nDELIMITER ;",
   "hint": "SELECT COUNT(*) AS total FROM Product;",
   "sol": "DELIMITER //\nCREATE PROCEDURE show_count()\nBEGIN\n  SELECT COUNT(*) AS total FROM Product;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "Any query can go between BEGIN and END. Each statement inside ends with a semicolon.",
    "c": "BEGIN\n  SELECT COUNT(*) AS total FROM table_name;\nEND //"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL show_count();",
     "expected": "total\n6"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL show_count();",
     "expected": "total\n8"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL show_count();",
     "expected": "total\n6"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL show_count();",
     "expected": "total\n4"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL show_count();",
     "expected": "total\n7"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL show_count();",
     "expected": "total\n4"
    }
   ]
  },
  {
   "n": "B3",
   "setup": "product",
   "stage": "Stored procedures: block and variables",
   "title": "Declare a variable",
   "syl": true,
   "q": "Create a stored procedure double_five that declares an INT variable v_n with the value 5 and displays v_n * 2 as result.",
   "start": "DELIMITER //\nCREATE PROCEDURE double_five()\nBEGIN\n  DECLARE ____ INT DEFAULT ____;\n  SELECT v_n * 2 AS result;\nEND //\nDELIMITER ;",
   "hint": "DECLARE name type DEFAULT value;",
   "sol": "DELIMITER //\nCREATE PROCEDURE double_five()\nBEGIN\n  DECLARE v_n INT DEFAULT 5;\n  SELECT v_n * 2 AS result;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "DECLARE creates a variable that lives inside the procedure. All DECLARE lines must come first, straight after BEGIN.",
    "c": "DECLARE variable_name INT DEFAULT 0;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL double_five();",
     "expected": "result\n10"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL double_five();",
     "expected": "result\n10"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL double_five();",
     "expected": "result\n10"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL double_five();",
     "expected": "result\n10"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL double_five();",
     "expected": "result\n10"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL double_five();",
     "expected": "result\n10"
    }
   ]
  },
  {
   "n": "B4",
   "setup": "product",
   "stage": "Stored procedures: block and variables",
   "title": "SELECT ... INTO",
   "syl": true,
   "q": "Create a stored procedure max_price that declares a DECIMAL(8,2) variable v_max, stores the highest price in it with SELECT ... INTO, and displays it as max_price.",
   "start": "DELIMITER //\nCREATE PROCEDURE max_price()\nBEGIN\n  DECLARE v_max DECIMAL(8,2);\n  SELECT MAX(price) INTO ____ FROM Product;\n  SELECT ____ AS max_price;\nEND //\nDELIMITER ;",
   "hint": "Both gaps are the variable v_max.",
   "sol": "DELIMITER //\nCREATE PROCEDURE max_price()\nBEGIN\n  DECLARE v_max DECIMAL(8,2);\n  SELECT MAX(price) INTO v_max FROM Product;\n  SELECT v_max AS max_price;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "SELECT ... INTO stores the result of a query in a variable instead of displaying it. The query must give exactly one row.",
    "c": "SELECT MAX(column1) INTO variable_name FROM table_name;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL max_price();",
     "expected": "max_price\n1299.00"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL max_price();",
     "expected": "max_price\n1299.00"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL max_price();",
     "expected": "max_price\n1299.00"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL max_price();",
     "expected": "max_price\n1299.00"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL max_price();",
     "expected": "max_price\n1299.00"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL max_price();",
     "expected": "max_price\n899.00"
    }
   ]
  },
  {
   "n": "B5",
   "setup": "product",
   "stage": "Stored procedures: block and variables",
   "title": "Two variables, blank page",
   "syl": true,
   "q": "Create a stored procedure cheapest that declares a VARCHAR(50) variable v_name and a DECIMAL(8,2) variable v_price, reads the product_name and price of the product with product_id 2 into them, and displays them as product_name and price.",
   "start": "",
   "hint": "SELECT product_name, price INTO v_name, v_price FROM Product WHERE product_id = 2;",
   "sol": "DELIMITER //\nCREATE PROCEDURE cheapest()\nBEGIN\n  DECLARE v_name VARCHAR(50);\n  DECLARE v_price DECIMAL(8,2);\n  SELECT product_name, price INTO v_name, v_price FROM Product WHERE product_id = 2;\n  SELECT v_name AS product_name, v_price AS price;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "One SELECT can fill two variables at once: two columns, then INTO and two variables in the same order.",
    "c": "SELECT column1, column2 INTO variable1, variable2\nFROM table_name\nWHERE key_column = 2;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL cheapest();",
     "expected": "product_name\tprice\nPen Pack\t30.00"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL cheapest();",
     "expected": "product_name\tprice\nPen Pack\t30.00"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL cheapest();",
     "expected": "product_name\tprice\nPen Pack\t30.00"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL cheapest();",
     "expected": "product_name\tprice\nNULL\tNULL"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL cheapest();",
     "expected": "product_name\tprice\nPen Pack\t30.00"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL cheapest();",
     "expected": "product_name\tprice\nPen Pack\t31.75"
    }
   ]
  },
  {
   "n": "B6",
   "setup": "product",
   "stage": "Stored procedures: block and variables",
   "title": "Exam level: stock value",
   "syl": true,
   "q": "The owner wants to know what the stock is worth. Create a stored procedure stock_value that declares an INT variable v_items and a DECIMAL(12,2) variable v_value, stores in them the number of products and the total of price multiplied by stock (use SELECT ... INTO), and displays them as items and stock_value.",
   "start": "",
   "hint": "SELECT COUNT(*), SUM(price * stock) INTO v_items, v_value FROM Product;",
   "sol": "DELIMITER //\nCREATE PROCEDURE stock_value()\nBEGIN\n  DECLARE v_items INT;\n  DECLARE v_value DECIMAL(12,2);\n  SELECT COUNT(*), SUM(price * stock) INTO v_items, v_value FROM Product;\n  SELECT v_items AS items, v_value AS stock_value;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL stock_value();",
     "expected": "items\tstock_value\n6\t59725.00"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL stock_value();",
     "expected": "items\tstock_value\n8\t69942.50"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL stock_value();",
     "expected": "items\tstock_value\n6\t61225.00"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL stock_value();",
     "expected": "items\tstock_value\n4\t47725.00"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL stock_value();",
     "expected": "items\tstock_value\n7\t122075.00"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL stock_value();",
     "expected": "items\tstock_value\n4\t41085.00"
    }
   ]
  },
  {
   "n": "F1",
   "setup": "result",
   "stage": "Control flow",
   "title": "IF ... ELSE",
   "syl": true,
   "q": "Create a stored procedure level_of_three that reads the marks of student 3 into a variable and displays 'High' as level when the marks are 50 or more, otherwise 'Low'.",
   "start": "DELIMITER //\nCREATE PROCEDURE level_of_three()\nBEGIN\n  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF ____ THEN\n    SELECT 'High' AS level;\n  ELSE\n    SELECT ____ AS level;\n  END IF;\nEND //\nDELIMITER ;",
   "hint": "The condition is v_marks >= 50.",
   "sol": "DELIMITER //\nCREATE PROCEDURE level_of_three()\nBEGIN\n  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 50 THEN\n    SELECT 'High' AS level;\n  ELSE\n    SELECT 'Low' AS level;\n  END IF;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "IF runs one block when a condition is true and the ELSE block otherwise. It ends with END IF and a semicolon.",
    "c": "IF condition THEN\n  statement;\nELSE\n  statement;\nEND IF;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL level_of_three();",
     "expected": "level\nLow"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL level_of_three();",
     "expected": "level\nLow"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL level_of_three();",
     "expected": "level\nLow"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL level_of_three();",
     "expected": "level\nHigh"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL level_of_three();",
     "expected": "level\nLow"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL level_of_three();",
     "expected": "level\nHigh"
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
   ],
   "stage": "Control flow",
   "tp": true
  },
  {
   "n": "F2",
   "setup": "result",
   "stage": "Control flow",
   "title": "IF ... ELSEIF ... ELSE",
   "syl": true,
   "q": "Create a stored procedure rate_three that reads the marks of student 3 and displays as rating: 'Good' for 70 or more, 'Average' for 40 to 69, otherwise 'Poor'.",
   "start": "DELIMITER //\nCREATE PROCEDURE rate_three()\nBEGIN\n  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 70 THEN\n    SELECT 'Good' AS rating;\n  ____\n  ELSE\n    SELECT 'Poor' AS rating;\n  END IF;\nEND //\nDELIMITER ;",
   "hint": "ELSEIF v_marks >= 40 THEN SELECT 'Average' AS rating;",
   "sol": "DELIMITER //\nCREATE PROCEDURE rate_three()\nBEGIN\n  DECLARE v_marks INT;\n  SELECT marks INTO v_marks FROM Result WHERE student_id = 3;\n  IF v_marks >= 70 THEN\n    SELECT 'Good' AS rating;\n  ELSEIF v_marks >= 40 THEN\n    SELECT 'Average' AS rating;\n  ELSE\n    SELECT 'Poor' AS rating;\n  END IF;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "ELSEIF (one word) adds a second condition that is checked only when the first one was false.",
    "c": "IF condition1 THEN\n  statement;\nELSEIF condition2 THEN\n  statement;\nELSE\n  statement;\nEND IF;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL rate_three();",
     "expected": "rating\nPoor"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL rate_three();",
     "expected": "rating\nAverage"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL rate_three();",
     "expected": "rating\nPoor"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL rate_three();",
     "expected": "rating\nGood"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL rate_three();",
     "expected": "rating\nPoor"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL rate_three();",
     "expected": "rating\nAverage"
    }
   ]
  },
  {
   "n": "F3",
   "setup": "result",
   "stage": "Control flow",
   "title": "CASE in a SELECT",
   "syl": true,
   "q": "Using a CASE expression, display student_name and a column category ('Distinction' when the marks are 75 or more, otherwise 'Regular') for all students, sorted by student_id.",
   "start": "SELECT student_name,\n       CASE WHEN ____ THEN 'Distinction' ELSE ____ END AS category\nFROM Result\nORDER BY student_id;",
   "hint": "marks >= 75, and 'Regular'.",
   "sol": "SELECT student_name,\n       CASE WHEN marks >= 75 THEN 'Distinction' ELSE 'Regular' END AS category\nFROM Result\nORDER BY student_id;",
   "type": "query",
   "learn": {
    "t": "CASE works inside a SELECT and picks a value for each row. It ends with END, and AS names the new column.",
    "c": "SELECT column1,\n       CASE WHEN condition THEN 'value1' ELSE 'value2' END AS new_name\nFROM table_name;"
   },
   "cases": [
    {
     "mut": "",
     "check": "",
     "expected": "student_name\tcategory\nAman Gupta\tDistinction\nBhavna Rao\tRegular\nChirag Jain\tRegular\nDivya Nair\tDistinction\nEsha Kapoor\tRegular\nFarhan Ali\tRegular"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "",
     "expected": "student_name\tcategory\nAman Gupta\tDistinction\nBhavna Rao\tDistinction\nChirag Jain\tRegular\nDivya Nair\tDistinction\nEsha Kapoor\tRegular\nFarhan Ali\tRegular"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "",
     "expected": "student_name\tcategory\nAman Gupta\tDistinction\nBhavna Rao\tDistinction\nChirag Jain\tRegular\nDivya Nair\tDistinction\nEsha Kapoor\tRegular\nFarhan Ali\tRegular"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "",
     "expected": "student_name\tcategory\nAman Gupta\tDistinction\nBhavna Rao\tRegular\nChirag Jain\tDistinction\nDivya Nair\tDistinction\nEsha Kapoor\tRegular\nFarhan Ali\tRegular"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "",
     "expected": "student_name\tcategory\nAman Gupta\tDistinction\nBhavna Rao\tRegular\nChirag Jain\tRegular\nDivya Nair\tDistinction\nEsha Kapoor\tRegular\nFarhan Ali\tRegular\nGauri Shah\tRegular\nHarsh Vora\tRegular"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "",
     "expected": "student_name\tcategory\nBhavna Rao\tRegular\nChirag Jain\tRegular\nEsha Kapoor\tRegular\nFarhan Ali\tRegular"
    }
   ]
  },
  {
   "n": "F4",
   "setup": "result",
   "stage": "Control flow",
   "title": "WHILE loop",
   "syl": true,
   "q": "Create a stored procedure sum_five that uses a WHILE loop to add the numbers 1 to 5 and displays the sum as total.",
   "start": "DELIMITER //\nCREATE PROCEDURE sum_five()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  WHILE ____ DO\n    SET s = s + i;\n    SET i = ____;\n  END WHILE;\n  SELECT s AS total;\nEND //\nDELIMITER ;",
   "hint": "Loop while i <= 5, and move on with i + 1.",
   "sol": "DELIMITER //\nCREATE PROCEDURE sum_five()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  WHILE i <= 5 DO\n    SET s = s + i;\n    SET i = i + 1;\n  END WHILE;\n  SELECT s AS total;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "WHILE repeats its block as long as the condition is true. SET changes a variable, so the counter must be increased inside the loop or it never ends.",
    "c": "WHILE i <= 5 DO\n  SET total = total + i;\n  SET i = i + 1;\nEND WHILE;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL sum_five();",
     "expected": "total\n15"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL sum_five();",
     "expected": "total\n15"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL sum_five();",
     "expected": "total\n15"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL sum_five();",
     "expected": "total\n15"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL sum_five();",
     "expected": "total\n15"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL sum_five();",
     "expected": "total\n15"
    }
   ]
  },
  {
   "n": "F5",
   "setup": "result",
   "stage": "Control flow",
   "title": "Build text in a loop",
   "syl": true,
   "q": "Create a stored procedure one_two_three that uses a WHILE loop to build the text 1,2,3 (commas, no spaces) in a variable and displays it as numbers.",
   "start": "DELIMITER //\nCREATE PROCEDURE one_two_three()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 3 DO\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(____, ____);\n    SET i = i + 1;\n  END WHILE;\n  SELECT v_text AS numbers;\nEND //\nDELIMITER ;",
   "hint": "Join the text so far with the number: CONCAT(v_text, i). The comma goes before every number except the first.",
   "sol": "DELIMITER //\nCREATE PROCEDURE one_two_three()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 3 DO\n    IF i > 1 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i);\n    SET i = i + 1;\n  END WHILE;\n  SELECT v_text AS numbers;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "CONCAT joins pieces of text (and numbers) into one text.",
    "c": "SET text_variable = CONCAT(text_variable, ',');\nSET text_variable = CONCAT(text_variable, i);"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL one_two_three();",
     "expected": "numbers\n1,2,3"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL one_two_three();",
     "expected": "numbers\n1,2,3"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL one_two_three();",
     "expected": "numbers\n1,2,3"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL one_two_three();",
     "expected": "numbers\n1,2,3"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL one_two_three();",
     "expected": "numbers\n1,2,3"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL one_two_three();",
     "expected": "numbers\n1,2,3"
    }
   ]
  },
  {
   "n": "F6",
   "setup": "result",
   "stage": "Control flow",
   "title": "REPEAT ... UNTIL",
   "syl": true,
   "q": "Create a stored procedure three_tens that uses a REPEAT ... UNTIL loop to add 10 three times and displays the result as total.",
   "start": "DELIMITER //\nCREATE PROCEDURE three_tens()\nBEGIN\n  DECLARE n INT DEFAULT 0;\n  DECLARE s INT DEFAULT 0;\n  REPEAT\n    SET s = s + 10;\n    SET n = n + 1;\n  UNTIL ____ END REPEAT;\n  SELECT s AS total;\nEND //\nDELIMITER ;",
   "hint": "Stop when n >= 3. There is no semicolon after the UNTIL condition.",
   "sol": "DELIMITER //\nCREATE PROCEDURE three_tens()\nBEGIN\n  DECLARE n INT DEFAULT 0;\n  DECLARE s INT DEFAULT 0;\n  REPEAT\n    SET s = s + 10;\n    SET n = n + 1;\n  UNTIL n >= 3 END REPEAT;\n  SELECT s AS total;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "REPEAT runs its block first and checks the condition afterwards, so the block always runs at least once. It stops when the UNTIL condition becomes true. There is no semicolon after that condition.",
    "c": "REPEAT\n  statement;\nUNTIL condition END REPEAT;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL three_tens();",
     "expected": "total\n30"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL three_tens();",
     "expected": "total\n30"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL three_tens();",
     "expected": "total\n30"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL three_tens();",
     "expected": "total\n30"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL three_tens();",
     "expected": "total\n30"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL three_tens();",
     "expected": "total\n30"
    }
   ]
  },
  {
   "n": "F7",
   "setup": "result",
   "stage": "Control flow",
   "title": "LOOP with LEAVE",
   "syl": true,
   "q": "Create a stored procedure sum_four that uses a labelled LOOP with LEAVE to add the numbers 1 to 4 and displays the sum as total.",
   "start": "DELIMITER //\nCREATE PROCEDURE sum_four()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  my_loop: LOOP\n    IF i > 4 THEN\n      ____;\n    END IF;\n    SET s = s + i;\n    SET i = i + 1;\n  END LOOP my_loop;\n  SELECT s AS total;\nEND //\nDELIMITER ;",
   "hint": "LEAVE my_loop",
   "sol": "DELIMITER //\nCREATE PROCEDURE sum_four()\nBEGIN\n  DECLARE i INT DEFAULT 1;\n  DECLARE s INT DEFAULT 0;\n  my_loop: LOOP\n    IF i > 4 THEN\n      LEAVE my_loop;\n    END IF;\n    SET s = s + i;\n    SET i = i + 1;\n  END LOOP my_loop;\n  SELECT s AS total;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "LOOP has no condition of its own. You give it a label and jump out with LEAVE when you are finished.",
    "c": "my_loop: LOOP\n  IF condition THEN\n    LEAVE my_loop;\n  END IF;\n  statement;\nEND LOOP my_loop;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL sum_four();",
     "expected": "total\n10"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL sum_four();",
     "expected": "total\n10"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL sum_four();",
     "expected": "total\n10"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL sum_four();",
     "expected": "total\n10"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL sum_four();",
     "expected": "total\n10"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL sum_four();",
     "expected": "total\n10"
    }
   ]
  },
  {
   "n": "F8",
   "setup": "product",
   "stage": "Control flow",
   "title": "Exam level: stock status",
   "syl": true,
   "q": "The store wants a quick stock check for the product with product_id 4. Create a stored procedure stock_status that reads its stock into a variable and uses IF ... ELSEIF ... ELSE to decide the status: 'Out' for 0, 'Low' for 1 to 19, otherwise 'OK'. Display the stock as stock and the status as status.",
   "start": "",
   "hint": "Declare v_stock INT and v_status VARCHAR(5); SELECT stock INTO v_stock ...; then IF v_stock = 0 ... ELSEIF v_stock < 20 ... ELSE ...",
   "sol": "DELIMITER //\nCREATE PROCEDURE stock_status()\nBEGIN\n  DECLARE v_stock INT;\n  DECLARE v_status VARCHAR(5);\n  SELECT stock INTO v_stock FROM Product WHERE product_id = 4;\n  IF v_stock = 0 THEN\n    SET v_status = 'Out';\n  ELSEIF v_stock < 20 THEN\n    SET v_status = 'Low';\n  ELSE\n    SET v_status = 'OK';\n  END IF;\n  SELECT v_stock AS stock, v_status AS status;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL stock_status();",
     "expected": "stock\tstatus\n15\tLow"
    },
    {
     "mut": "UPDATE Product SET stock = 0 WHERE product_id = 4;",
     "check": "CALL stock_status();",
     "expected": "stock\tstatus\n0\tOut"
    },
    {
     "mut": "UPDATE Product SET stock = 19 WHERE product_id = 4;",
     "check": "CALL stock_status();",
     "expected": "stock\tstatus\n19\tLow"
    },
    {
     "mut": "UPDATE Product SET stock = 20 WHERE product_id = 4;",
     "check": "CALL stock_status();",
     "expected": "stock\tstatus\n20\tOK"
    },
    {
     "mut": "UPDATE Product SET stock = 1 WHERE product_id = 4;",
     "check": "CALL stock_status();",
     "expected": "stock\tstatus\n1\tLow"
    },
    {
     "mut": "UPDATE Product SET stock = 500 WHERE product_id = 4;",
     "check": "CALL stock_status();",
     "expected": "stock\tstatus\n500\tOK"
    }
   ]
  },
  {
   "n": "F9",
   "setup": "result",
   "stage": "Control flow",
   "title": "Exam level: even numbers",
   "syl": true,
   "q": "A teacher wants the even numbers up to 10. Create a stored procedure even_numbers that uses a WHILE loop to build the text 2,4,6,8,10 (separated by commas, no spaces) and displays it as evens.",
   "start": "",
   "hint": "Start i at 2 and add 2 each time. Put a comma before every number except the first.",
   "sol": "DELIMITER //\nCREATE PROCEDURE even_numbers()\nBEGIN\n  DECLARE i INT DEFAULT 2;\n  DECLARE v_text VARCHAR(50) DEFAULT '';\n  WHILE i <= 10 DO\n    IF i > 2 THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, i);\n    SET i = i + 2;\n  END WHILE;\n  SELECT v_text AS evens;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL even_numbers();",
     "expected": "evens\n2,4,6,8,10"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "CALL even_numbers();",
     "expected": "evens\n2,4,6,8,10"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "CALL even_numbers();",
     "expected": "evens\n2,4,6,8,10"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "CALL even_numbers();",
     "expected": "evens\n2,4,6,8,10"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "CALL even_numbers();",
     "expected": "evens\n2,4,6,8,10"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "CALL even_numbers();",
     "expected": "evens\n2,4,6,8,10"
    }
   ]
  },
  {
   "n": "P1",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "An IN parameter",
   "syl": true,
   "q": "Create a stored procedure emp_name_of with an IN parameter p_id (INT) that displays the emp_name of that employee.",
   "start": "DELIMITER //\nCREATE PROCEDURE emp_name_of(IN p_id INT)\nBEGIN\n  SELECT emp_name FROM Employee WHERE emp_id = ____;\nEND //\nDELIMITER ;",
   "hint": "Compare the column with the parameter p_id.",
   "sol": "DELIMITER //\nCREATE PROCEDURE emp_name_of(IN p_id INT)\nBEGIN\n  SELECT emp_name FROM Employee WHERE emp_id = p_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A procedure can take input. An IN parameter is written in the brackets with its type, and used inside like a variable. The value is given in the CALL.",
    "c": "CREATE PROCEDURE procedure_name(IN p_id INT)\nBEGIN\n  SELECT ... WHERE key_column = p_id;\nEND //\n\nCALL procedure_name(3);"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL emp_name_of(1);",
     "expected": "emp_name\nRahul Verma"
    },
    {
     "mut": "",
     "check": "CALL emp_name_of(2);",
     "expected": "emp_name\nSneha Kapoor"
    },
    {
     "mut": "",
     "check": "CALL emp_name_of(3);",
     "expected": "emp_name\nAmit Joshi"
    },
    {
     "mut": "",
     "check": "CALL emp_name_of(4);",
     "expected": "emp_name\nPooja Menon"
    },
    {
     "mut": "",
     "check": "CALL emp_name_of(5);",
     "expected": "emp_name\nVikas Rana"
    },
    {
     "mut": "",
     "check": "CALL emp_name_of(6);",
     "expected": "emp_name\nKavita Sethi"
    }
   ]
  },
  {
   "n": "P2",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "Two IN parameters",
   "syl": true,
   "q": "Create a stored procedure paid_above with IN parameters p_dept (VARCHAR(20)) and p_min (DECIMAL(10,2)) that displays emp_id and emp_name of the employees of that department whose salary is more than p_min, sorted by emp_id.",
   "start": "DELIMITER //\nCREATE PROCEDURE paid_above(IN p_dept VARCHAR(20), IN p_min DECIMAL(10,2))\nBEGIN\n  SELECT emp_id, emp_name\n  FROM Employee\n  WHERE dept = ____ AND salary > ____\n  ORDER BY emp_id;\nEND //\nDELIMITER ;",
   "hint": "Use the two parameters: p_dept and p_min.",
   "sol": "DELIMITER //\nCREATE PROCEDURE paid_above(IN p_dept VARCHAR(20), IN p_min DECIMAL(10,2))\nBEGIN\n  SELECT emp_id, emp_name\n  FROM Employee\n  WHERE dept = p_dept AND salary > p_min\n  ORDER BY emp_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "Several parameters are separated by commas, each with its own type.",
    "c": "CREATE PROCEDURE procedure_name(IN p_text VARCHAR(20), IN p_number DECIMAL(10,2))"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL paid_above('IT', 40000);",
     "expected": "emp_id\temp_name\n1\tRahul Verma\n3\tAmit Joshi"
    },
    {
     "mut": "",
     "check": "CALL paid_above('IT', 0);",
     "expected": "emp_id\temp_name\n1\tRahul Verma\n3\tAmit Joshi\n5\tVikas Rana"
    },
    {
     "mut": "",
     "check": "CALL paid_above('HR', 37000);",
     "expected": "emp_id\temp_name\n2\tSneha Kapoor"
    },
    {
     "mut": "",
     "check": "CALL paid_above('Finance', 41000);",
     "expected": ""
    },
    {
     "mut": "",
     "check": "CALL paid_above('IT', 52000);",
     "expected": ""
    },
    {
     "mut": "",
     "check": "CALL paid_above('Sales', 1);",
     "expected": ""
    }
   ]
  },
  {
   "n": "P3",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "An OUT parameter",
   "syl": true,
   "q": "Create a stored procedure salary_of with an IN parameter p_id (INT) and an OUT parameter p_salary (DECIMAL(10,2)) that returns the salary of that employee in p_salary.",
   "start": "DELIMITER //\nCREATE PROCEDURE salary_of(IN p_id INT, OUT p_salary DECIMAL(10,2))\nBEGIN\n  SELECT salary INTO ____ FROM Employee WHERE emp_id = p_id;\nEND //\nDELIMITER ;",
   "hint": "Store the result INTO the OUT parameter p_salary.",
   "sol": "DELIMITER //\nCREATE PROCEDURE salary_of(IN p_id INT, OUT p_salary DECIMAL(10,2))\nBEGIN\n  SELECT salary INTO p_salary FROM Employee WHERE emp_id = p_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "An OUT parameter sends a value back to the caller. Inside, fill it with SELECT ... INTO. The caller passes a variable that starts with @ and reads it afterwards.",
    "c": "CREATE PROCEDURE procedure_name(IN p_id INT, OUT p_result INT)\nBEGIN\n  SELECT column1 INTO p_result FROM table_name WHERE key_column = p_id;\nEND //\n\nCALL procedure_name(3, @x);\nSELECT @x;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL salary_of(1, @s);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n45000.00"
    },
    {
     "mut": "",
     "check": "CALL salary_of(2, @s);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n38000.00"
    },
    {
     "mut": "",
     "check": "CALL salary_of(3, @s);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n52000.00"
    },
    {
     "mut": "",
     "check": "CALL salary_of(4, @s);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n41000.00"
    },
    {
     "mut": "",
     "check": "CALL salary_of(5, @s);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n30000.00"
    },
    {
     "mut": "",
     "check": "CALL salary_of(6, @s);\nSELECT @s AS p_salary;",
     "expected": "p_salary\n36000.00"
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
   ],
   "stage": "Procedures with parameters",
   "tp": true
  },
  {
   "n": "P4",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "An INOUT parameter",
   "syl": true,
   "q": "Create a stored procedure double_it with an INOUT parameter p_n (INT) that doubles the value it is given.",
   "start": "DELIMITER //\nCREATE PROCEDURE double_it(INOUT p_n INT)\nBEGIN\n  SET p_n = ____;\nEND //\nDELIMITER ;",
   "hint": "p_n * 2",
   "sol": "DELIMITER //\nCREATE PROCEDURE double_it(INOUT p_n INT)\nBEGIN\n  SET p_n = p_n * 2;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "An INOUT parameter does both: it brings a value in, and the changed value goes back out.",
    "c": "CREATE PROCEDURE procedure_name(INOUT p_n INT)\nBEGIN\n  SET p_n = p_n + 1;\nEND //\n\nSET @n = 4;\nCALL procedure_name(@n);\nSELECT @n;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SET @n = 4;\nCALL double_it(@n);\nSELECT @n AS p_n;",
     "expected": "p_n\n8"
    },
    {
     "mut": "",
     "check": "SET @n = 0;\nCALL double_it(@n);\nSELECT @n AS p_n;",
     "expected": "p_n\n0"
    },
    {
     "mut": "",
     "check": "SET @n = -3;\nCALL double_it(@n);\nSELECT @n AS p_n;",
     "expected": "p_n\n-6"
    },
    {
     "mut": "",
     "check": "SET @n = 25;\nCALL double_it(@n);\nSELECT @n AS p_n;",
     "expected": "p_n\n50"
    },
    {
     "mut": "",
     "check": "SET @n = 1;\nCALL double_it(@n);\nSELECT @n AS p_n;",
     "expected": "p_n\n2"
    },
    {
     "mut": "",
     "check": "SET @n = 1000;\nCALL double_it(@n);\nSELECT @n AS p_n;",
     "expected": "p_n\n2000"
    }
   ]
  },
  {
   "n": "P5",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "Change data from a procedure",
   "syl": true,
   "q": "Create a stored procedure move_emp with IN parameters p_id (INT) and p_dept (VARCHAR(20)) that changes the department of that employee to p_dept.",
   "start": "",
   "hint": "One UPDATE: SET dept = p_dept WHERE emp_id = p_id.",
   "sol": "DELIMITER //\nCREATE PROCEDURE move_emp(IN p_id INT, IN p_dept VARCHAR(20))\nBEGIN\n  UPDATE Employee SET dept = p_dept WHERE emp_id = p_id;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A procedure can change data. UPDATE sets a new value in the rows that match the WHERE.",
    "c": "UPDATE table_name SET column1 = p_value WHERE key_column = p_id;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL move_emp(1, 'HR');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tdept\n1\tHR\n2\tHR\n3\tIT\n4\tFinance\n5\tIT\n6\tHR"
    },
    {
     "mut": "",
     "check": "CALL move_emp(2, 'IT');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tdept\n1\tIT\n2\tIT\n3\tIT\n4\tFinance\n5\tIT\n6\tHR"
    },
    {
     "mut": "",
     "check": "CALL move_emp(3, 'Sales');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tdept\n1\tIT\n2\tHR\n3\tSales\n4\tFinance\n5\tIT\n6\tHR"
    },
    {
     "mut": "",
     "check": "CALL move_emp(6, 'Finance');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tdept\n1\tIT\n2\tHR\n3\tIT\n4\tFinance\n5\tIT\n6\tFinance"
    },
    {
     "mut": "",
     "check": "CALL move_emp(4, 'IT');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tdept\n1\tIT\n2\tHR\n3\tIT\n4\tIT\n5\tIT\n6\tHR"
    },
    {
     "mut": "",
     "check": "CALL move_emp(99, 'HR');\nSELECT emp_id, dept FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tdept\n1\tIT\n2\tHR\n3\tIT\n4\tFinance\n5\tIT\n6\tHR"
    }
   ]
  },
  {
   "n": "P6",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "Exam level: department pay",
   "syl": true,
   "q": "The finance team wants the pay bill of a department. Create a stored procedure dept_pay with an IN parameter p_dept (VARCHAR(20)) and two OUT parameters p_count (INT) and p_total (DECIMAL(12,2)) that returns the number of employees of that department and the total of their salaries.",
   "start": "",
   "hint": "SELECT COUNT(*), SUM(salary) INTO p_count, p_total FROM Employee WHERE dept = p_dept;",
   "sol": "DELIMITER //\nCREATE PROCEDURE dept_pay(IN p_dept VARCHAR(20), OUT p_count INT, OUT p_total DECIMAL(12,2))\nBEGIN\n  SELECT COUNT(*), SUM(salary) INTO p_count, p_total FROM Employee WHERE dept = p_dept;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL dept_pay('IT', @c, @t);\nSELECT @c AS p_count, @t AS p_total;",
     "expected": "p_count\tp_total\n3\t127000.00"
    },
    {
     "mut": "",
     "check": "CALL dept_pay('HR', @c, @t);\nSELECT @c AS p_count, @t AS p_total;",
     "expected": "p_count\tp_total\n2\t74000.00"
    },
    {
     "mut": "",
     "check": "CALL dept_pay('Finance', @c, @t);\nSELECT @c AS p_count, @t AS p_total;",
     "expected": "p_count\tp_total\n1\t41000.00"
    },
    {
     "mut": "INSERT INTO Employee VALUES (7, 'Nisha Paul', 'Sales', 27500.50);",
     "check": "CALL dept_pay('Sales', @c, @t);\nSELECT @c AS p_count, @t AS p_total;",
     "expected": "p_count\tp_total\n1\t27500.50"
    },
    {
     "mut": "INSERT INTO Employee VALUES (8, 'Omar Ali', 'IT', 33000.00);\nUPDATE Employee SET salary = salary + 500;",
     "check": "CALL dept_pay('IT', @c, @t);\nSELECT @c AS p_count, @t AS p_total;",
     "expected": "p_count\tp_total\n4\t162000.00"
    },
    {
     "mut": "DELETE FROM Employee WHERE emp_id IN (1, 2);",
     "check": "CALL dept_pay('HR', @c, @t);\nSELECT @c AS p_count, @t AS p_total;",
     "expected": "p_count\tp_total\n1\t36000.00"
    }
   ]
  },
  {
   "n": "P7",
   "setup": "employee",
   "stage": "Procedures with parameters",
   "title": "Exam level: department raise",
   "syl": true,
   "q": "A department gets a raise. Create a stored procedure raise_dept with IN parameters p_dept (VARCHAR(20)) and p_percent (DECIMAL(5,2)) that increases the salary of every employee of that department by the given percent.",
   "start": "",
   "hint": "UPDATE Employee SET salary = salary + salary * p_percent / 100 WHERE dept = p_dept;",
   "sol": "DELIMITER //\nCREATE PROCEDURE raise_dept(IN p_dept VARCHAR(20), IN p_percent DECIMAL(5,2))\nBEGIN\n  UPDATE Employee\n  SET salary = salary + salary * p_percent / 100\n  WHERE dept = p_dept;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL raise_dept('IT', 10.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t49500.00\n2\t38000.00\n3\t57200.00\n4\t41000.00\n5\t33000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_dept('HR', 5.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t39900.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t37800.00"
    },
    {
     "mut": "",
     "check": "CALL raise_dept('Finance', 2.50);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t42025.00\n5\t30000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_dept('IT', 0.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_dept('Sales', 10.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t38000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t36000.00"
    },
    {
     "mut": "",
     "check": "CALL raise_dept('HR', 100.00);\nSELECT emp_id, salary FROM Employee ORDER BY emp_id;",
     "expected": "emp_id\tsalary\n1\t45000.00\n2\t76000.00\n3\t52000.00\n4\t41000.00\n5\t30000.00\n6\t72000.00"
    }
   ]
  },
  {
   "n": "N1",
   "setup": "shop",
   "stage": "Functions",
   "title": "Your first function",
   "syl": true,
   "q": "Create a function double_amt with a parameter p_amount (DECIMAL(8,2)) that returns twice the amount as DECIMAL(10,2). Declare it DETERMINISTIC.",
   "start": "DELIMITER //\nCREATE FUNCTION double_amt(p_amount DECIMAL(8,2)) RETURNS DECIMAL(10,2)\nDETERMINISTIC\nBEGIN\n  RETURN ____;\nEND //\nDELIMITER ;",
   "hint": "p_amount * 2. A function gives back one value with RETURN.",
   "sol": "DELIMITER //\nCREATE FUNCTION double_amt(p_amount DECIMAL(8,2)) RETURNS DECIMAL(10,2)\nDETERMINISTIC\nBEGIN\n  RETURN p_amount * 2;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A function gives back exactly one value. RETURNS (with s) in the first line says the type, RETURN in the body gives the value. DETERMINISTIC means the same input always gives the same result. A function is used inside a SELECT, never with CALL.",
    "c": "DELIMITER //\nCREATE FUNCTION function_name(p_x INT) RETURNS INT\nDETERMINISTIC\nBEGIN\n  RETURN p_x * 2;\nEND //\nDELIMITER ;\n\nSELECT function_name(5);"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;",
     "expected": "order_id\tdoubled\n1\t2400.00\n2\t1600.00\n3\t5000.00\n4\t900.00\n5\t3000.00\n6\t1200.00\n7\t600.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;",
     "expected": "order_id\tdoubled\n1\t2400.00\n2\t1600.00\n3\t5000.00\n4\t900.00\n5\t3000.00\n6\t1200.00\n7\t600.00\n8\t4000.00\n9\t999.98\n10\t1000.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;",
     "expected": "order_id\tdoubled\n1\t2400.00\n2\t1600.00\n3\t5000.00\n4\t900.00\n5\t3000.00\n6\t1200.00\n7\t600.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;",
     "expected": "order_id\tdoubled\n1\t2400.00\n2\t1600.00\n4\t900.00\n5\t3000.00\n6\t1200.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;",
     "expected": "order_id\tdoubled\n1\t2400.00\n2\t1600.00\n3\t2999.98\n4\t900.00\n5\t2999.98\n6\t1200.00\n7\t600.00\n11\t3000.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT order_id, double_amt(amount) AS doubled FROM Orders ORDER BY order_id;",
     "expected": "order_id\tdoubled\n1\t2400.00\n2\t1600.00\n3\t5000.00\n4\t900.00\n5\t3000.00\n6\t1200.00\n7\t600.00\n12\t199.00\n13\t6400.00\n14\t300.50"
    }
   ]
  },
  {
   "n": "N2",
   "setup": "shop",
   "stage": "Functions",
   "title": "A function with IF",
   "syl": true,
   "q": "Create a function is_big with a parameter p_amount (DECIMAL(8,2)) that returns a VARCHAR(3): 'Yes' when the amount is 1000 or more, otherwise 'No'. Declare it DETERMINISTIC.",
   "start": "DELIMITER //\nCREATE FUNCTION is_big(p_amount DECIMAL(8,2)) RETURNS VARCHAR(3)\nDETERMINISTIC\nBEGIN\n  IF ____ THEN\n    RETURN 'Yes';\n  END IF;\n  RETURN ____;\nEND //\nDELIMITER ;",
   "hint": "p_amount >= 1000, and 'No'.",
   "sol": "DELIMITER //\nCREATE FUNCTION is_big(p_amount DECIMAL(8,2)) RETURNS VARCHAR(3)\nDETERMINISTIC\nBEGIN\n  IF p_amount >= 1000 THEN\n    RETURN 'Yes';\n  END IF;\n  RETURN 'No';\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A function can use IF. Every path through the function must end at a RETURN.",
    "c": "IF condition THEN\n  RETURN 'value1';\nEND IF;\nRETURN 'value2';"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;",
     "expected": "order_id\tbig\n1\tYes\n2\tNo\n3\tYes\n4\tNo\n5\tYes\n6\tNo\n7\tNo"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;",
     "expected": "order_id\tbig\n1\tYes\n2\tNo\n3\tYes\n4\tNo\n5\tYes\n6\tNo\n7\tNo\n8\tYes\n9\tNo\n10\tNo"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;",
     "expected": "order_id\tbig\n1\tYes\n2\tNo\n3\tYes\n4\tNo\n5\tYes\n6\tNo\n7\tNo"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;",
     "expected": "order_id\tbig\n1\tYes\n2\tNo\n4\tNo\n5\tYes\n6\tNo"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;",
     "expected": "order_id\tbig\n1\tYes\n2\tNo\n3\tYes\n4\tNo\n5\tYes\n6\tNo\n7\tNo\n11\tYes"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT order_id, is_big(amount) AS big FROM Orders ORDER BY order_id;",
     "expected": "order_id\tbig\n1\tYes\n2\tNo\n3\tYes\n4\tNo\n5\tYes\n6\tNo\n7\tNo\n12\tNo\n13\tYes\n14\tNo"
    }
   ]
  },
  {
   "n": "N3",
   "setup": "shop",
   "stage": "Functions",
   "title": "A function that reads a table",
   "syl": true,
   "q": "Create a function city_count with a parameter p_city (VARCHAR(30)) that returns the number of customers in that city as INT. Declare it READS SQL DATA.",
   "start": "DELIMITER //\nCREATE FUNCTION city_count(p_city VARCHAR(30)) RETURNS INT\nREADS SQL DATA\nBEGIN\n  DECLARE v_count INT;\n  SELECT COUNT(*) INTO ____ FROM Customer WHERE city = p_city;\n  RETURN ____;\nEND //\nDELIMITER ;",
   "hint": "Both gaps are v_count.",
   "sol": "DELIMITER //\nCREATE FUNCTION city_count(p_city VARCHAR(30)) RETURNS INT\nREADS SQL DATA\nBEGIN\n  DECLARE v_count INT;\n  SELECT COUNT(*) INTO v_count FROM Customer WHERE city = p_city;\n  RETURN v_count;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A function that reads a table is declared READS SQL DATA. Inside, store the query result in a variable with SELECT ... INTO, then RETURN the variable.",
    "c": "CREATE FUNCTION function_name(p_x VARCHAR(30)) RETURNS INT\nREADS SQL DATA\nBEGIN\n  DECLARE v INT;\n  SELECT COUNT(*) INTO v FROM table_name WHERE column1 = p_x;\n  RETURN v;\nEND //"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
     "expected": "delhi\tmumbai\tpune\n2\t2\t0"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
     "expected": "delhi\tmumbai\tpune\n2\t2\t0"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
     "expected": "delhi\tmumbai\tpune\n2\t2\t0"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
     "expected": "delhi\tmumbai\tpune\n2\t2\t1"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
     "expected": "delhi\tmumbai\tpune\n2\t2\t0"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT city_count('Delhi') AS delhi, city_count('Mumbai') AS mumbai, city_count('Pune') AS pune;",
     "expected": "delhi\tmumbai\tpune\n3\t2\t0"
    }
   ]
  },
  {
   "n": "N4",
   "setup": "shop",
   "stage": "Functions",
   "title": "A text function, blank page",
   "syl": true,
   "q": "Create a function greet with a parameter p_name (VARCHAR(50)) that returns a VARCHAR(60): the word Hello, a space, and the name, for example Hello Anil Kumar. Declare it DETERMINISTIC.",
   "start": "",
   "hint": "RETURN CONCAT('Hello ', p_name);",
   "sol": "DELIMITER //\nCREATE FUNCTION greet(p_name VARCHAR(50)) RETURNS VARCHAR(60)\nDETERMINISTIC\nBEGIN\n  RETURN CONCAT('Hello ', p_name);\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;",
     "expected": "greeting\nHello Anil Kumar\nHello Bina Shah\nHello Charu Jain\nHello Dev Patel\nHello Esha Rao"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;",
     "expected": "greeting\nHello Anil Kumar\nHello Bina Shah\nHello Charu Jain\nHello Dev Patel\nHello Esha Rao"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;",
     "expected": "greeting\nHello Anil Kumar\nHello Bina Shah\nHello Charu Jain\nHello Dev Patel\nHello Esha Rao"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;",
     "expected": "greeting\nHello Anil Kumar\nHello Bina Shah\nHello Charu Jain\nHello Dev Patel\nHello Esha Rao\nHello Farah Khan"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;",
     "expected": "greeting\nHello Anil Kumar\nHello Bina Shah\nHello Charu Jain\nHello Dev Patel\nHello Esha Rao"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT greet(customer_name) AS greeting FROM Customer ORDER BY customer_id;",
     "expected": "greeting\nHello Anil Kumar\nHello Bina Shah\nHello Charu Jain\nHello Dev Patel\nHello Esha Rao\nHello Gopal Das\nHello Hina Roy"
    }
   ]
  },
  {
   "n": "N5",
   "setup": "result",
   "stage": "Functions",
   "title": "Exam level: grade function",
   "syl": true,
   "q": "The exam cell wants grades next to names. Create a function grade_of with a parameter p_marks (INT) that returns a CHAR(1): 'A' for 75 or more, 'B' for 40 to 74, otherwise 'F'. Declare it DETERMINISTIC.",
   "start": "",
   "hint": "IF ... THEN RETURN ...; ELSEIF ... THEN RETURN ...; END IF; then a final RETURN.",
   "sol": "DELIMITER //\nCREATE FUNCTION grade_of(p_marks INT) RETURNS CHAR(1)\nDETERMINISTIC\nBEGIN\n  IF p_marks >= 75 THEN\n    RETURN 'A';\n  ELSEIF p_marks >= 40 THEN\n    RETURN 'B';\n  END IF;\n  RETURN 'F';\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;",
     "expected": "student_name\tgrade\nAman Gupta\tA\nBhavna Rao\tB\nChirag Jain\tF\nDivya Nair\tA\nEsha Kapoor\tB\nFarhan Ali\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 40 WHERE student_id = 3;\nUPDATE Result SET marks = 90 WHERE student_id = 2;",
     "check": "SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;",
     "expected": "student_name\tgrade\nAman Gupta\tA\nBhavna Rao\tA\nChirag Jain\tB\nDivya Nair\tA\nEsha Kapoor\tB\nFarhan Ali\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 39 WHERE student_id = 3;\nUPDATE Result SET marks = 75 WHERE student_id = 2;",
     "check": "SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;",
     "expected": "student_name\tgrade\nAman Gupta\tA\nBhavna Rao\tA\nChirag Jain\tF\nDivya Nair\tA\nEsha Kapoor\tB\nFarhan Ali\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 100 WHERE student_id = 3;\nUPDATE Result SET marks = 59 WHERE student_id = 2;",
     "check": "SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;",
     "expected": "student_name\tgrade\nAman Gupta\tA\nBhavna Rao\tB\nChirag Jain\tA\nDivya Nair\tA\nEsha Kapoor\tB\nFarhan Ali\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 0 WHERE student_id = 3;\nUPDATE Result SET marks = 60 WHERE student_id = 2;\nINSERT INTO Result VALUES (7, 'Gauri Shah', 39), (8, 'Harsh Vora', 40);",
     "check": "SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;",
     "expected": "student_name\tgrade\nAman Gupta\tA\nBhavna Rao\tB\nChirag Jain\tF\nDivya Nair\tA\nEsha Kapoor\tB\nFarhan Ali\tB\nGauri Shah\tF\nHarsh Vora\tB"
    },
    {
     "mut": "UPDATE Result SET marks = 55 WHERE student_id = 3;\nUPDATE Result SET marks = 12 WHERE student_id = 2;\nDELETE FROM Result WHERE student_id IN (1, 4);",
     "check": "SELECT student_name, grade_of(marks) AS grade FROM Result ORDER BY student_id;",
     "expected": "student_name\tgrade\nBhavna Rao\tF\nChirag Jain\tB\nEsha Kapoor\tB\nFarhan Ali\tB"
    }
   ]
  },
  {
   "n": "N6",
   "setup": "shop",
   "stage": "Functions",
   "title": "Exam level: customer total",
   "syl": true,
   "q": "The support team wants to know how much a customer has spent. Create a function customer_total with a parameter p_customer_id (INT) that returns the total amount of all orders of that customer as DECIMAL(10,2), and 0 when the customer has no orders. Declare it READS SQL DATA.",
   "start": "",
   "hint": "SUM gives NULL when there are no rows: use COALESCE(SUM(amount), 0).",
   "sol": "DELIMITER //\nCREATE FUNCTION customer_total(p_customer_id INT) RETURNS DECIMAL(10,2)\nREADS SQL DATA\nBEGIN\n  DECLARE v_total DECIMAL(10,2);\n  SELECT COALESCE(SUM(amount), 0) INTO v_total FROM Orders WHERE customer_id = p_customer_id;\n  RETURN v_total;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal\n1\t2000.00\n2\t2800.00\n3\t1950.00\n4\t600.00\n5\t0.00"
    },
    {
     "mut": "INSERT INTO Orders VALUES (8, 5, 2000.00, 'Delivered'), (9, 4, 499.99, 'Delivered'), (10, 5, 500.00, 'Pending');",
     "check": "SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal\n1\t2000.00\n2\t2800.00\n3\t1950.00\n4\t1099.99\n5\t2500.00"
    },
    {
     "mut": "UPDATE Orders SET status = 'Delivered';",
     "check": "SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal\n1\t2000.00\n2\t2800.00\n3\t1950.00\n4\t600.00\n5\t0.00"
    },
    {
     "mut": "DELETE FROM Orders WHERE customer_id = 2;\nINSERT INTO Customer VALUES (6, 'Farah Khan', 'Pune');",
     "check": "SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal\n1\t2000.00\n2\t0.00\n3\t1950.00\n4\t600.00\n5\t0.00\n6\t0.00"
    },
    {
     "mut": "UPDATE Orders SET amount = 1499.99 WHERE order_id IN (3, 5);\nINSERT INTO Orders VALUES (11, 4, 1500.00, 'Cancelled');",
     "check": "SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal\n1\t2000.00\n2\t1799.99\n3\t1949.99\n4\t2100.00\n5\t0.00"
    },
    {
     "mut": "INSERT INTO Customer VALUES (7, 'Gopal Das', 'Delhi'), (8, 'Hina Roy', 'Surat');\nINSERT INTO Orders VALUES (12, 7, 99.50, 'Delivered'), (13, 8, 3200.00, 'Delivered'), (14, 7, 150.25, 'Pending');",
     "check": "SELECT customer_id, customer_total(customer_id) AS total FROM Customer ORDER BY customer_id;",
     "expected": "customer_id\ttotal\n1\t2000.00\n2\t2800.00\n3\t1950.00\n4\t600.00\n5\t0.00\n7\t249.75\n8\t3200.00"
    }
   ]
  },
  {
   "n": "E1",
   "setup": "bank",
   "stage": "Error handling",
   "title": "CONTINUE handler",
   "syl": true,
   "q": "Create a stored procedure dup_demo. It declares a CONTINUE HANDLER for the duplicate-key error 1062 that displays 'Duplicate' as message. It then tries to insert (102, 'Copy', 10.00) into Account, and finally displays 'End' as message.",
   "start": "DELIMITER //\nCREATE PROCEDURE dup_demo()\nBEGIN\n  DECLARE ____ HANDLER FOR 1062\n    SELECT 'Duplicate' AS message;\n\n  INSERT INTO Account VALUES (102, 'Copy', 10.00);\n  SELECT 'End' AS message;\nEND //\nDELIMITER ;",
   "hint": "CONTINUE: after the handler runs, the procedure carries on with the next statement.",
   "sol": "DELIMITER //\nCREATE PROCEDURE dup_demo()\nBEGIN\n  DECLARE CONTINUE HANDLER FOR 1062\n    SELECT 'Duplicate' AS message;\n\n  INSERT INTO Account VALUES (102, 'Copy', 10.00);\n  SELECT 'End' AS message;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A handler says what to do when an error happens. CONTINUE means: run the handler statement, then carry on with the next line. Error 1062 is \"duplicate key\". The handler is declared after the variables and before the other statements.",
    "c": "DECLARE CONTINUE HANDLER FOR 1062\n  SELECT 'message text' AS message;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL dup_demo();",
     "expected": "message\nDuplicate\nmessage\nEnd"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL dup_demo();",
     "expected": "message\nDuplicate\nmessage\nEnd"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL dup_demo();",
     "expected": "message\nDuplicate\nmessage\nEnd"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL dup_demo();",
     "expected": "message\nEnd"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL dup_demo();",
     "expected": "message\nDuplicate\nmessage\nEnd"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL dup_demo();",
     "expected": "message\nDuplicate\nmessage\nEnd"
    }
   ]
  },
  {
   "n": "E2",
   "setup": "bank",
   "stage": "Error handling",
   "title": "EXIT handler",
   "syl": true,
   "q": "Create a stored procedure safe_delete. It declares an EXIT HANDLER FOR SQLEXCEPTION that displays 'Cannot delete' as message. It then deletes account 101 from Account and, only if that works, displays 'Deleted' as message. (Account 101 has a transaction, so the delete fails.)",
   "start": "DELIMITER //\nCREATE PROCEDURE safe_delete()\nBEGIN\n  DECLARE ____ HANDLER FOR ____\n    SELECT 'Cannot delete' AS message;\n\n  DELETE FROM Account WHERE account_id = 101;\n  SELECT 'Deleted' AS message;\nEND //\nDELIMITER ;",
   "hint": "EXIT and SQLEXCEPTION. EXIT leaves the procedure after the handler runs.",
   "sol": "DELIMITER //\nCREATE PROCEDURE safe_delete()\nBEGIN\n  DECLARE EXIT HANDLER FOR SQLEXCEPTION\n    SELECT 'Cannot delete' AS message;\n\n  DELETE FROM Account WHERE account_id = 101;\n  SELECT 'Deleted' AS message;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "An EXIT handler runs its statement and then leaves the procedure, so the lines after the failed statement are skipped. SQLEXCEPTION stands for any error.",
    "c": "DECLARE EXIT HANDLER FOR SQLEXCEPTION\n  SELECT 'message text' AS message;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL safe_delete();",
     "expected": "message\nCannot delete"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL safe_delete();",
     "expected": "message\nCannot delete"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL safe_delete();",
     "expected": "message\nCannot delete"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL safe_delete();",
     "expected": "message\nDeleted"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL safe_delete();",
     "expected": "message\nCannot delete"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL safe_delete();",
     "expected": "message\nCannot delete"
    }
   ]
  },
  {
   "n": "E3",
   "setup": "product",
   "stage": "Error handling",
   "title": "Exam level: safe insert",
   "syl": true,
   "q": "A clerk enters product 1 a second time. Create a stored procedure add_product_safe that declares a CONTINUE HANDLER for the duplicate-key error 1062 which displays 'Product already exists' (column message). The procedure must try to insert (1, 'Diary', 'Stationery', 80.00, 50) into Product and then display the number of products as total_products.",
   "start": "",
   "hint": "Handler first, then the INSERT, then SELECT COUNT(*) AS total_products FROM Product;",
   "sol": "DELIMITER //\nCREATE PROCEDURE add_product_safe()\nBEGIN\n  DECLARE CONTINUE HANDLER FOR 1062\n    SELECT 'Product already exists' AS message;\n\n  INSERT INTO Product VALUES (1, 'Diary', 'Stationery', 80.00, 50);\n  SELECT COUNT(*) AS total_products FROM Product;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL add_product_safe();",
     "expected": "message\nProduct already exists\ntotal_products\n6"
    },
    {
     "mut": "INSERT INTO Product VALUES (7, 'Marker', 'Stationery', 20.00, 300), (8, 'Stapler', 'Stationery', 120.50, 35);",
     "check": "CALL add_product_safe();",
     "expected": "message\nProduct already exists\ntotal_products\n8"
    },
    {
     "mut": "UPDATE Product SET price = 999.00, product_name = 'Trolley Bag' WHERE product_id = 4;",
     "check": "CALL add_product_safe();",
     "expected": "message\nProduct already exists\ntotal_products\n6"
    },
    {
     "mut": "DELETE FROM Product WHERE category = 'Stationery';",
     "check": "CALL add_product_safe();",
     "expected": "total_products\n5"
    },
    {
     "mut": "UPDATE Product SET stock = stock * 2;\nINSERT INTO Product VALUES (9, 'Eraser', 'Stationery', 5.25, 500);",
     "check": "CALL add_product_safe();",
     "expected": "message\nProduct already exists\ntotal_products\n7"
    },
    {
     "mut": "DELETE FROM Product WHERE product_id IN (1, 6);\nUPDATE Product SET price = 31.75 WHERE product_id = 2;",
     "check": "CALL add_product_safe();",
     "expected": "total_products\n5"
    }
   ]
  },
  {
   "n": "C1",
   "setup": "bank",
   "stage": "Cursors",
   "title": "A cursor loop",
   "syl": true,
   "q": "Create a stored procedure count_accounts that uses a cursor over the account_id of all accounts, counts the rows one by one in the loop, and displays the count as total. The whole cursor frame is given; fill the two gaps.",
   "start": "DELIMITER //\nCREATE PROCEDURE count_accounts()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_id INT;\n  DECLARE v_count INT DEFAULT 0;\n  DECLARE cur CURSOR FOR SELECT account_id FROM Account;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO ____;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    SET v_count = ____;\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_count AS total;\nEND //\nDELIMITER ;",
   "hint": "FETCH cur INTO v_id; and v_count + 1.",
   "sol": "DELIMITER //\nCREATE PROCEDURE count_accounts()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_id INT;\n  DECLARE v_count INT DEFAULT 0;\n  DECLARE cur CURSOR FOR SELECT account_id FROM Account;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_id;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    SET v_count = v_count + 1;\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_count AS total;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "A cursor reads the rows of a query one at a time. Four steps: DECLARE it, OPEN it, FETCH rows in a loop, CLOSE it. A NOT FOUND handler sets a flag when the rows run out. Order of declarations: variables, then the cursor, then the handler.",
    "c": "DECLARE done INT DEFAULT 0;\nDECLARE v_x INT;\nDECLARE cur CURSOR FOR SELECT column1 FROM table_name;\nDECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\nOPEN cur;\nread_loop: LOOP\n  FETCH cur INTO v_x;\n  IF done = 1 THEN LEAVE read_loop; END IF;\n  -- use v_x here\nEND LOOP;\nCLOSE cur;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL count_accounts();",
     "expected": "total\n4"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL count_accounts();",
     "expected": "total\n6"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL count_accounts();",
     "expected": "total\n4"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL count_accounts();",
     "expected": "total\n2"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL count_accounts();",
     "expected": "total\n4"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL count_accounts();",
     "expected": "total\n5"
    }
   ]
  },
  {
   "n": "C2",
   "setup": "bank",
   "stage": "Cursors",
   "title": "Add up with a cursor",
   "syl": true,
   "q": "Create a stored procedure low_total that uses a cursor over the balance of the accounts whose balance is below 5000, adds the balances in a DECIMAL(12,2) variable, and displays the sum as low_total.",
   "start": "DELIMITER //\nCREATE PROCEDURE low_total()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_balance DECIMAL(10,2);\n  DECLARE v_total DECIMAL(12,2) DEFAULT 0;\n  DECLARE cur CURSOR FOR SELECT balance FROM Account WHERE ____;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_balance;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    ____\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_total AS low_total;\nEND //\nDELIMITER ;",
   "hint": "balance < 5000, and SET v_total = v_total + v_balance;",
   "sol": "DELIMITER //\nCREATE PROCEDURE low_total()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_balance DECIMAL(10,2);\n  DECLARE v_total DECIMAL(12,2) DEFAULT 0;\n  DECLARE cur CURSOR FOR SELECT balance FROM Account WHERE balance < 5000;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_balance;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    SET v_total = v_total + v_balance;\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_total AS low_total;\nEND //\nDELIMITER ;",
   "type": "object",
   "learn": {
    "t": "The query of a cursor can have a WHERE, so the loop only sees the rows you want.",
    "c": "DECLARE cur CURSOR FOR SELECT column1 FROM table_name WHERE column1 < 5000;"
   },
   "cases": [
    {
     "mut": "",
     "check": "CALL low_total();",
     "expected": "low_total\n7700.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL low_total();",
     "expected": "low_total\n12699.99"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL low_total();",
     "expected": "low_total\n7800.50"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL low_total();",
     "expected": "low_total\n0.00"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL low_total();",
     "expected": "low_total\n0.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL low_total();",
     "expected": "low_total\n7950.00"
    }
   ]
  },
  {
   "n": "C3",
   "setup": "bank",
   "stage": "Cursors",
   "title": "Exam level: list with a cursor",
   "syl": true,
   "q": "The bank wants its account numbers in one line. Create a stored procedure id_list that declares a cursor over the account_id of all accounts ordered by account_id, reads the ids one by one in a loop (use a CONTINUE HANDLER FOR NOT FOUND) and displays all ids in one text, separated by commas (no spaces), as ids.",
   "start": "",
   "hint": "Order of declarations: variables, cursor, handler. Then OPEN, loop with FETCH, CLOSE. Add a comma before every id except the first.",
   "sol": "DELIMITER //\nCREATE PROCEDURE id_list()\nBEGIN\n  DECLARE done INT DEFAULT 0;\n  DECLARE v_id INT;\n  DECLARE v_text VARCHAR(500) DEFAULT '';\n  DECLARE cur CURSOR FOR SELECT account_id FROM Account ORDER BY account_id;\n  DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;\n\n  OPEN cur;\n  read_loop: LOOP\n    FETCH cur INTO v_id;\n    IF done = 1 THEN\n      LEAVE read_loop;\n    END IF;\n    IF v_text <> '' THEN\n      SET v_text = CONCAT(v_text, ',');\n    END IF;\n    SET v_text = CONCAT(v_text, v_id);\n  END LOOP;\n  CLOSE cur;\n\n  SELECT v_text AS ids;\nEND //\nDELIMITER ;",
   "type": "object",
   "cases": [
    {
     "mut": "",
     "check": "CALL id_list();",
     "expected": "ids\n101,102,103,104"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "CALL id_list();",
     "expected": "ids\n101,102,103,104,105,106"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "CALL id_list();",
     "expected": "ids\n101,102,103,104"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "CALL id_list();",
     "expected": "ids\n101,103"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "CALL id_list();",
     "expected": "ids\n101,102,103,104"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "CALL id_list();",
     "expected": "ids\n100,101,102,103,104"
    }
   ]
  },
  {
   "n": "T1",
   "setup": "result",
   "stage": "Triggers",
   "title": "Your first trigger",
   "syl": true,
   "q": "Create a trigger no_negative that runs BEFORE INSERT on Result and changes negative marks to 0.",
   "start": "DELIMITER //\nCREATE TRIGGER no_negative\nBEFORE INSERT ON Result\nFOR EACH ROW\nBEGIN\n  IF NEW.marks < 0 THEN\n    SET ____ = 0;\n  END IF;\nEND //\nDELIMITER ;",
   "hint": "NEW.marks is the value about to be stored.",
   "sol": "DELIMITER //\nCREATE TRIGGER no_negative\nBEFORE INSERT ON Result\nFOR EACH ROW\nBEGIN\n  IF NEW.marks < 0 THEN\n    SET NEW.marks = 0;\n  END IF;\nEND //\nDELIMITER ;",
   "type": "each",
   "learn": {
    "t": "A trigger runs by itself when a table is changed. BEFORE INSERT runs just before a new row is stored. NEW.column is the value about to be stored, and in a BEFORE trigger you can change it with SET.",
    "c": "DELIMITER //\nCREATE TRIGGER trigger_name\nBEFORE INSERT ON table_name\nFOR EACH ROW\nBEGIN\n  IF NEW.column1 < 0 THEN\n    SET NEW.column1 = 0;\n  END IF;\nEND //\nDELIMITER ;"
   },
   "cases": [
    {
     "mut": "",
     "check": "INSERT INTO Result VALUES (20, 'New Student', -5);\nSELECT student_id, marks FROM Result WHERE student_id = 20;",
     "expected": "student_id\tmarks\n20\t0"
    },
    {
     "mut": "",
     "check": "INSERT INTO Result VALUES (20, 'New Student', 30);\nSELECT student_id, marks FROM Result WHERE student_id = 20;",
     "expected": "student_id\tmarks\n20\t30"
    },
    {
     "mut": "",
     "check": "INSERT INTO Result VALUES (20, 'New Student', 0);\nSELECT student_id, marks FROM Result WHERE student_id = 20;",
     "expected": "student_id\tmarks\n20\t0"
    },
    {
     "mut": "",
     "check": "INSERT INTO Result VALUES (20, 'New Student', -100);\nSELECT student_id, marks FROM Result WHERE student_id = 20;",
     "expected": "student_id\tmarks\n20\t0"
    },
    {
     "mut": "",
     "check": "INSERT INTO Result VALUES (20, 'New Student', 99);\nSELECT student_id, marks FROM Result WHERE student_id = 20;",
     "expected": "student_id\tmarks\n20\t99"
    },
    {
     "mut": "",
     "check": "INSERT INTO Result VALUES (20, 'New Student', -1);\nSELECT student_id, marks FROM Result WHERE student_id = 20;",
     "expected": "student_id\tmarks\n20\t0"
    }
   ]
  },
  {
   "n": "T2",
   "setup": "bank",
   "stage": "Triggers",
   "title": "Change the incoming row",
   "syl": true,
   "q": "Create a trigger upper_name that runs BEFORE INSERT on Account and stores holder_name in capital letters.",
   "start": "DELIMITER //\nCREATE TRIGGER upper_name\nBEFORE INSERT ON Account\nFOR EACH ROW\nBEGIN\n  SET NEW.holder_name = ____;\nEND //\nDELIMITER ;",
   "hint": "UPPER(NEW.holder_name)",
   "sol": "DELIMITER //\nCREATE TRIGGER upper_name\nBEFORE INSERT ON Account\nFOR EACH ROW\nBEGIN\n  SET NEW.holder_name = UPPER(NEW.holder_name);\nEND //\nDELIMITER ;",
   "type": "each",
   "learn": {
    "t": "SET NEW.column = ... can use a function of the incoming value. UPPER turns text into capital letters.",
    "c": "SET NEW.column1 = UPPER(NEW.column1);"
   },
   "cases": [
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (300, 'ravi kumar', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;",
     "expected": "account_id\tholder_name\n300\tRAVI KUMAR"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (300, 'Meera', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;",
     "expected": "account_id\tholder_name\n300\tMEERA"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (300, 'JOHN', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;",
     "expected": "account_id\tholder_name\n300\tJOHN"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (300, 'a b c', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;",
     "expected": "account_id\tholder_name\n300\tA B C"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (300, 'Zoya Khan', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;",
     "expected": "account_id\tholder_name\n300\tZOYA KHAN"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (300, 'x', 100.00);\nSELECT account_id, holder_name FROM Account WHERE account_id = 300;",
     "expected": "account_id\tholder_name\n300\tX"
    }
   ]
  },
  {
   "n": "T3",
   "setup": "bank",
   "stage": "Triggers",
   "title": "Exam level: log low balances",
   "syl": true,
   "q": "New accounts with little money must be noted. Create a trigger log_low that runs AFTER INSERT on Account. When the balance of the new account is below 5000, it inserts the new account_id and holder_name into Low_Balance_Log.",
   "start": "",
   "hint": "AFTER INSERT ON Account FOR EACH ROW; inside, IF NEW.balance < 5000 THEN INSERT INTO Low_Balance_Log VALUES (NEW.account_id, NEW.holder_name); END IF;",
   "sol": "DELIMITER //\nCREATE TRIGGER log_low\nAFTER INSERT ON Account\nFOR EACH ROW\nBEGIN\n  IF NEW.balance < 5000 THEN\n    INSERT INTO Low_Balance_Log VALUES (NEW.account_id, NEW.holder_name);\n  END IF;\nEND //\nDELIMITER ;",
   "type": "each",
   "learn": {
    "t": "An AFTER INSERT trigger runs once the new row is stored. It is used to write a note in another table. NEW.column still holds the values of the new row.",
    "c": "CREATE TRIGGER trigger_name\nAFTER INSERT ON table_name\nFOR EACH ROW\nBEGIN\n  INSERT INTO log_table VALUES (NEW.column1, NEW.column2);\nEND //"
   },
   "cases": [
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (200, 'New A', 100.00);\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n200\tNew A"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (200, 'New B', 9000.00);\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": ""
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (200, 'New C', 4999.99);\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n200\tNew C"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (200, 'New D', 5000.00);\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": ""
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (200, 'New E', 0.00), (201, 'New F', 7000.00), (202, 'New G', 10.00);\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": "account_id\tholder_name\n200\tNew E\n202\tNew G"
    },
    {
     "mut": "",
     "check": "INSERT INTO Account VALUES (200, 'New H', 5000.01);\nSELECT * FROM Low_Balance_Log ORDER BY account_id;",
     "expected": ""
    }
   ]
  },
  {
   "n": "T4",
   "setup": "bank",
   "stage": "Triggers",
   "title": "Exam level: guard an update",
   "syl": true,
   "q": "A balance must never go below zero. Create a trigger no_minus that runs BEFORE UPDATE on Account. If the new balance is below 0, it sets the new balance to 0.",
   "start": "",
   "hint": "BEFORE UPDATE ON Account FOR EACH ROW; IF NEW.balance < 0 THEN SET NEW.balance = 0; END IF;",
   "sol": "DELIMITER //\nCREATE TRIGGER no_minus\nBEFORE UPDATE ON Account\nFOR EACH ROW\nBEGIN\n  IF NEW.balance < 0 THEN\n    SET NEW.balance = 0;\n  END IF;\nEND //\nDELIMITER ;",
   "type": "each",
   "learn": {
    "t": "An UPDATE trigger has both versions of the row: OLD.column is the value before the change, NEW.column the value after it.",
    "c": "CREATE TRIGGER trigger_name\nBEFORE UPDATE ON table_name\nFOR EACH ROW\nBEGIN\n  IF NEW.column1 < 0 THEN\n    SET NEW.column1 = 0;\n  END IF;\nEND //"
   },
   "cases": [
    {
     "mut": "",
     "check": "UPDATE Account SET balance = balance - 5000 WHERE account_id = 102;\nSELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t12000.00\n102\t0.00\n103\t8000.00\n104\t4200.00"
    },
    {
     "mut": "",
     "check": "UPDATE Account SET balance = balance - 100 WHERE account_id = 101;\nSELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t11900.00\n102\t3500.00\n103\t8000.00\n104\t4200.00"
    },
    {
     "mut": "",
     "check": "UPDATE Account SET balance = balance - 3500 WHERE account_id = 102;\nSELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t12000.00\n102\t0.00\n103\t8000.00\n104\t4200.00"
    },
    {
     "mut": "",
     "check": "UPDATE Account SET balance = balance - 20000 WHERE account_id = 103;\nSELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t12000.00\n102\t3500.00\n103\t0.00\n104\t4200.00"
    },
    {
     "mut": "",
     "check": "UPDATE Account SET balance = balance - 4200.01 WHERE account_id = 104;\nSELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t12000.00\n102\t3500.00\n103\t8000.00\n104\t0.00"
    },
    {
     "mut": "",
     "check": "UPDATE Account SET balance = balance - 1 WHERE account_id = 104;\nSELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t12000.00\n102\t3500.00\n103\t8000.00\n104\t4199.00"
    }
   ]
  },
  {
   "n": "X1",
   "setup": "bank",
   "stage": "Transactions",
   "title": "COMMIT",
   "syl": true,
   "q": "As one transaction, move 500 from account 101 to account 103 and make it permanent.",
   "start": "START TRANSACTION;\n\nUPDATE Account SET balance = balance - 500 WHERE account_id = 101;\nUPDATE Account SET balance = ____ WHERE account_id = ____;\n\n____;",
   "hint": "Add 500 to account 103, then COMMIT.",
   "sol": "START TRANSACTION;\n\nUPDATE Account SET balance = balance - 500 WHERE account_id = 101;\nUPDATE Account SET balance = balance + 500 WHERE account_id = 103;\n\nCOMMIT;",
   "type": "each",
   "learn": {
    "t": "A transaction groups statements so that all of them happen or none. START TRANSACTION begins it and COMMIT makes the changes permanent.",
    "c": "START TRANSACTION;\n\nUPDATE ...;\nUPDATE ...;\n\nCOMMIT;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t11500.00\n102\t3500.00\n103\t8500.00\n104\t4200.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t11500.00\n102\t3500.00\n103\t8500.00\n104\t4200.00\n105\t4999.99\n106\t5000.00"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t-399.50\n102\t3500.00\n103\t8500.00\n104\t4200.00"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t11500.00\n103\t8500.00"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t21500.00\n102\t13500.00\n103\t18500.00\n104\t14200.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n100\t250.00\n101\t11500.00\n102\t3500.00\n103\t8500.00\n104\t4200.00"
    }
   ]
  },
  {
   "n": "X2",
   "setup": "bank",
   "stage": "Transactions",
   "title": "ROLLBACK",
   "syl": true,
   "q": "Start a transaction, delete every row of Txn, and then undo the delete with ROLLBACK so that no row is lost.",
   "start": "START TRANSACTION;\n\nDELETE FROM Txn;\n\n____;",
   "hint": "ROLLBACK undoes everything since START TRANSACTION.",
   "sol": "START TRANSACTION;\n\nDELETE FROM Txn;\n\nROLLBACK;",
   "type": "each",
   "learn": {
    "t": "ROLLBACK undoes everything done since START TRANSACTION.",
    "c": "START TRANSACTION;\n\nDELETE ...;\n\nROLLBACK;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "txn_rows\n2"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "SELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "txn_rows\n2"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "SELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "txn_rows\n2"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "SELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "txn_rows\n0"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "SELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "txn_rows\n2"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "SELECT COUNT(*) AS txn_rows FROM Txn;",
     "expected": "txn_rows\n2"
    }
   ]
  },
  {
   "n": "X3",
   "setup": "bank",
   "stage": "Transactions",
   "title": "Exam level: SAVEPOINT",
   "syl": true,
   "q": "In one transaction: add 1000 to account 101, create a savepoint sp1, add 1000 to account 103, roll back to sp1, and commit. Only account 101 should change.",
   "start": "",
   "hint": "START TRANSACTION; UPDATE ...; SAVEPOINT sp1; UPDATE ...; ROLLBACK TO sp1; COMMIT;",
   "sol": "START TRANSACTION;\n\nUPDATE Account SET balance = balance + 1000 WHERE account_id = 101;\nSAVEPOINT sp1;\n\nUPDATE Account SET balance = balance + 1000 WHERE account_id = 103;\nROLLBACK TO sp1;\n\nCOMMIT;",
   "type": "each",
   "learn": {
    "t": "SAVEPOINT marks a point inside a transaction. ROLLBACK TO that name undoes only what came after it, and the transaction stays open.",
    "c": "START TRANSACTION;\nUPDATE ...;\nSAVEPOINT point_name;\nUPDATE ...;\nROLLBACK TO point_name;\nCOMMIT;"
   },
   "cases": [
    {
     "mut": "",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t13000.00\n102\t3500.00\n103\t8000.00\n104\t4200.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (105, 'Esha Verma', 4999.99), (106, 'Farid Khan', 5000.00);",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t13000.00\n102\t3500.00\n103\t8000.00\n104\t4200.00\n105\t4999.99\n106\t5000.00"
    },
    {
     "mut": "UPDATE Account SET balance = 100.50 WHERE account_id = 101;",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t1100.50\n102\t3500.00\n103\t8000.00\n104\t4200.00"
    },
    {
     "mut": "DELETE FROM Txn;\nDELETE FROM Account WHERE account_id IN (102, 104);",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t13000.00\n103\t8000.00"
    },
    {
     "mut": "UPDATE Account SET balance = balance + 10000;",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n101\t23000.00\n102\t13500.00\n103\t18000.00\n104\t14200.00"
    },
    {
     "mut": "INSERT INTO Account VALUES (100, 'Zubin Mistry', 250.00);\nUPDATE Account SET holder_name = 'Chetan R. Rao' WHERE account_id = 103;",
     "check": "SELECT account_id, balance FROM Account ORDER BY account_id;",
     "expected": "account_id\tbalance\n100\t250.00\n101\t13000.00\n102\t3500.00\n103\t8000.00\n104\t4200.00"
    }
   ]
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: the practice questions from your photos"
  },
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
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
   ],
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
  },
  {
   "n": 7,
   "setup": "clubs",
   "topic": "DCL: GRANT and REVOKE",
   "syl": false,
   "q": "The fest office clerk will use a new MySQL account. Create the user 'fest_user'@'localhost' with the password 'Fest@123' (use CREATE USER IF NOT EXISTS) and grant this user the SELECT and INSERT privileges on the table Event_Registration.",
   "sol": "CREATE USER IF NOT EXISTS 'fest_user'@'localhost' IDENTIFIED BY 'Fest@123';\n\nGRANT SELECT, INSERT ON Event_Registration TO 'fest_user'@'localhost';",
   "norun": true,
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
  },
  {
   "n": 8,
   "setup": "clubs",
   "topic": "DCL: GRANT and REVOKE",
   "syl": false,
   "q": "The account 'fest_user'@'localhost' already has the SELECT, INSERT and UPDATE privileges on Event_Registration (this is done in the setup). The college now decides that the clerk may only read the data. Use REVOKE to remove the INSERT and UPDATE privileges on Event_Registration from this user.",
   "sol": "REVOKE INSERT, UPDATE ON Event_Registration FROM 'fest_user'@'localhost';",
   "norun": true,
   "tp": true,
   "extra": true,
   "stage": "Extra: practice questions outside the ST2 syllabus"
  }
 ]
};
