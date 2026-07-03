# Shopping Management System

A backend **Shopping Management System** built using **Node.js** and **MySQL**. This project demonstrates database connectivity and basic SQL operations through the `mysql2` package, including retrieving and managing customer and product information.

---

## Overview

The application connects to a MySQL database and performs common database operations on shopping-related data. It serves as a beginner-friendly example of integrating Node.js with MySQL for backend development.

---

## Features

* Connects to a MySQL database using `mysql2`
* Creates a shopping database
* Retrieves customer records
* Retrieves product records
* Deletes product records based on conditions
* Deletes customer records based on conditions
* Executes SQL queries from Node.js
* Displays query results in the terminal

---

## Tech Stack

* **Backend:** Node.js
* **Language:** JavaScript (ES6)
* **Database:** MySQL
* **Driver:** mysql2

---

## 📂 Project Structure

```
Shopping
│
├── dbshop.js          # Main application file
├── .gitignore
├── README.md
└── outputs.pdf        # Sample output (optional)
```

---

## Prerequisites

Before running the project, ensure you have:

* Node.js installed
* MySQL Server installed and running
* npm (comes with Node.js)

---


##  Database Configuration

Update your MySQL credentials in `dbshop.js`.

```javascript
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "YOUR_PASSWORD",
    database: "shopping1"
});
```

---

##  Running the Project

```bash
node dbshop.js
```

---

##  Database Operations

The project demonstrates the following SQL operations:

* Create Database
* Select Product Records
* Select Customer Records
* Delete Product Records
* Delete Customer Records

---


##  Concepts Covered

* MySQL Database Connection
* SQL Queries
* CRUD Operations
* JavaScript Callbacks
* Database Management
* Backend Development with Node.js

---

##  Future Enhancements

* Insert new customers and products
* Update existing records
* Search and filter products
* Menu-driven command-line interface
* REST API using Express.js
* Frontend integration

---

##  Author

**Tejasvini R Hombal**

---

## 📄 License

This project is created for educational and learning purposes.
