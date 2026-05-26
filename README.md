# 🏢 Employee Management System

A Full Stack Employee Management System built with **Java Spring Boot**, **MySQL**, and **Vanilla JavaScript**.

## 🖥️ Live Preview
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1c33b13f-3959-40a7-9501-89b0406e6da6" />

## ✨ Features

- ✅ Add, Edit, Delete Employees
- ✅ View Employee Details
- ✅ Search Employees by Name, Email, Department
- ✅ Filter by Department
- ✅ Status Management (Active, Inactive, On Leave)
- ✅ Responsive UI

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Java 21, Spring Boot 3.5 |
| Database | MySQL 8.0 |
| ORM | Hibernate / Spring Data JPA |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Build Tool | Maven |

## 📁 Project Structure

```text
employee-management-system/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── ems/
│   │   │           ├── config/
│   │   │           │   └── CorsConfig.java
│   │   │           ├── controller/
│   │   │           │   └── EmployeeController.java
│   │   │           ├── model/
│   │   │           │   └── Employee.java
│   │   │           ├── repository/
│   │   │           │   └── EmployeeRepository.java
│   │   │           ├── service/
│   │   │           │   └── EmployeeService.java
│   │   │           └── EmployeeManagementSystemApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── pom.xml
```

## ⚙️ How to Run

### Prerequisites
- Java 17 or higher
- MySQL 8.0
- Maven

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/Employee-Management-System.git
```

### 2. Create MySQL Database
```sql
CREATE DATABASE ems_db;
```

### 3. Configure Database
Open `src/main/resources/application.properties` and update:
```properties
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

### 4. Run the Backend
```bash
cd employee-management-system
./mvnw spring-boot:run
```
Backend runs at: `http://localhost:8080`

### 5. Open the Frontend
Open `frontend/index.html` in your browser.

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by ID |
| POST | /api/employees | Add new employee |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |
| GET | /api/employees/search?keyword= | Search employees |

## 👨‍💻 Author

Made by **Manaswini Kalyankar**
