// Base URL of your Spring Boot backend
const API_URL = "http://localhost:8080/api/employees";

// Stores all employees for filtering
let allEmployees = [];


// ============================================================
// LOAD ALL EMPLOYEES
// ============================================================

async function loadAllEmployees() {
    try {
        showLoading();
        const response = await fetch(API_URL);
        const employees = await response.json();
        allEmployees = employees;
        displayEmployees(employees);
        updateCount(employees.length);
        resetFilterButtons();
    } catch (error) {
        showMessage("Cannot connect to server. Make sure Spring Boot is running!", "error");
        showNoData("Cannot connect to backend server.");
    }
}

function displayEmployees(employees) {
    const tbody = document.getElementById("employeeTableBody");

    if (employees.length === 0) {
        showNoData("No employees found.");
        return;
    }

    let rows = "";
    employees.forEach(function(emp, index) {

        let badgeClass = "badge-active";
        if (emp.status === "Inactive") badgeClass = "badge-inactive";
        if (emp.status === "On Leave") badgeClass = "badge-onleave";

        const salary = emp.salary ? "₹" + emp.salary.toLocaleString("en-IN") : "-";
        const hireDate = emp.hireDate ? formatDate(emp.hireDate) : "-";

        rows += `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${emp.firstName} ${emp.lastName}</strong></td>
                <td>${emp.email}</td>
                <td>${emp.phone}</td>
                <td>${emp.department}</td>
                <td>${emp.jobTitle}</td>
                <td>${salary}</td>
                <td>${hireDate}</td>
                <td><span class="badge ${badgeClass}">${emp.status}</span></td>
                <td>
                    <div class="action-btns">
                        <button class="btn-view" onclick="viewEmployee(${emp.id})">View</button>
                        <button class="btn-edit" onclick="openEditModal(${emp.id})">Edit</button>
                        <button class="btn-delete" onclick="deleteEmployee(${emp.id})">Delete</button>
                    </div>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = rows;
}

function showLoading() {
    document.getElementById("employeeTableBody").innerHTML =
        '<tr><td colspan="10" class="loading-row">Loading...</td></tr>';
}

function showNoData(msg) {
    document.getElementById("employeeTableBody").innerHTML =
        `<tr><td colspan="10" class="loading-row">${msg}</td></tr>`;
}

function updateCount(count) {
    document.getElementById("totalCount").textContent =
        `Total: ${count} employee${count !== 1 ? "s" : ""}`;
}


// ============================================================
// SEARCH AND FILTER
// ============================================================

async function searchEmployees() {
    const keyword = document.getElementById("searchInput").value.trim();
    if (!keyword) {
        loadAllEmployees();
        return;
    }
    try {
        const response = await fetch(`${API_URL}/search?keyword=${encodeURIComponent(keyword)}`);
        const employees = await response.json();
        displayEmployees(employees);
        updateCount(employees.length);
    } catch (error) {
        showMessage("Search failed. Check your server.", "error");
    }
}

function filterByDept(dept) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    document.getElementById("filter-" + dept).classList.add("active");

    if (dept === "all") {
        displayEmployees(allEmployees);
        updateCount(allEmployees.length);
    } else {
        const filtered = allEmployees.filter(emp => emp.department === dept);
        displayEmployees(filtered);
        updateCount(filtered.length);
    }
}

function resetFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    const allBtn = document.getElementById("filter-all");
    if (allBtn) allBtn.classList.add("active");
}

// Press Enter to search
document.addEventListener("DOMContentLoaded", function() {
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") searchEmployees();
        });
    }
});


// ============================================================
// ADD EMPLOYEE
// ============================================================

function openAddModal() {
    clearForm();
    document.getElementById("modalTitle").textContent = "Add New Employee";
    document.getElementById("saveBtn").textContent = "Save Employee";
    document.getElementById("employeeId").value = "";
    document.getElementById("employeeModal").classList.remove("hidden");
    document.getElementById("overlay").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("employeeModal").classList.add("hidden");
    document.getElementById("overlay").classList.add("hidden");
    clearForm();
}


// ============================================================
// SAVE EMPLOYEE (Add or Update)
// ============================================================

async function saveEmployee() {
    if (!validateForm()) return;

    const employeeData = {
        firstName:  document.getElementById("firstName").value.trim(),
        lastName:   document.getElementById("lastName").value.trim(),
        email:      document.getElementById("email").value.trim(),
        phone:      document.getElementById("phone").value.trim(),
        department: document.getElementById("department").value,
        jobTitle:   document.getElementById("jobTitle").value.trim(),
        salary:     parseFloat(document.getElementById("salary").value),
        hireDate:   document.getElementById("hireDate").value || null,
        status:     document.getElementById("status").value
    };

    const employeeId = document.getElementById("employeeId").value;
    const isEditing = employeeId !== "";
    const method = isEditing ? "PUT" : "POST";
    const url    = isEditing ? `${API_URL}/${employeeId}` : API_URL;

    try {
        document.getElementById("saveBtn").textContent = "Saving...";

        const response = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(employeeData)
        });

        const result = await response.json();

        if (response.ok) {
            showMessage(`Employee ${isEditing ? "updated" : "added"} successfully!`, "success");
            closeModal();
            loadAllEmployees();
        } else {
            showMessage("Error: " + (result.message || "Something went wrong"), "error");
        }

    } catch (error) {
        showMessage("Network error. Is your backend running?", "error");
    } finally {
        document.getElementById("saveBtn").textContent = "Save Employee";
    }
}


// ============================================================
// EDIT EMPLOYEE
// ============================================================

async function openEditModal(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const emp = await response.json();

        document.getElementById("employeeId").value = emp.id;
        document.getElementById("firstName").value  = emp.firstName;
        document.getElementById("lastName").value   = emp.lastName;
        document.getElementById("email").value      = emp.email;
        document.getElementById("phone").value      = emp.phone;
        document.getElementById("department").value = emp.department;
        document.getElementById("jobTitle").value   = emp.jobTitle;
        document.getElementById("salary").value     = emp.salary;
        document.getElementById("hireDate").value   = emp.hireDate || "";
        document.getElementById("status").value     = emp.status;

        document.getElementById("modalTitle").textContent = "Edit Employee";
        document.getElementById("saveBtn").textContent = "Update Employee";
        document.getElementById("employeeModal").classList.remove("hidden");
        document.getElementById("overlay").classList.remove("hidden");

    } catch (error) {
        showMessage("Could not load employee details.", "error");
    }
}


// ============================================================
// DELETE EMPLOYEE
// ============================================================

async function deleteEmployee(id) {
    const confirmed = confirm("Are you sure you want to delete this employee?");
    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (response.ok) {
            showMessage("Employee deleted successfully.", "success");
            loadAllEmployees();
        } else {
            showMessage("Error: " + (result.message || "Could not delete"), "error");
        }

    } catch (error) {
        showMessage("Network error. Is your backend running?", "error");
    }
}


// ============================================================
// VIEW EMPLOYEE DETAILS
// ============================================================

async function viewEmployee(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const emp = await response.json();

        const salary = emp.salary ? "₹" + emp.salary.toLocaleString("en-IN") : "-";
        const hireDate = emp.hireDate ? formatDate(emp.hireDate) : "-";

        let badgeClass = "badge-active";
        if (emp.status === "Inactive") badgeClass = "badge-inactive";
        if (emp.status === "On Leave") badgeClass = "badge-onleave";

        document.getElementById("viewContent").innerHTML = `
            <div class="detail-grid">
                <div class="detail-item">
                    <div class="detail-label">Full Name</div>
                    <div class="detail-value">${emp.firstName} ${emp.lastName}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Email</div>
                    <div class="detail-value">${emp.email}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Phone</div>
                    <div class="detail-value">${emp.phone}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Department</div>
                    <div class="detail-value">${emp.department}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Job Title</div>
                    <div class="detail-value">${emp.jobTitle}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Salary</div>
                    <div class="detail-value">${salary}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Hire Date</div>
                    <div class="detail-value">${hireDate}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Status</div>
                    <div class="detail-value">
                        <span class="badge ${badgeClass}">${emp.status}</span>
                    </div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Employee ID</div>
                    <div class="detail-value">#${emp.id}</div>
                </div>
            </div>
        `;

        document.getElementById("viewModal").classList.remove("hidden");
        document.getElementById("overlay").classList.remove("hidden");

    } catch (error) {
        showMessage("Could not load employee details.", "error");
    }
}

function closeViewModal() {
    document.getElementById("viewModal").classList.add("hidden");
    document.getElementById("overlay").classList.add("hidden");
}


// ============================================================
// FORM VALIDATION
// ============================================================

function validateForm() {
    let isValid = true;
    clearErrors();

    const firstName  = document.getElementById("firstName").value.trim();
    const lastName   = document.getElementById("lastName").value.trim();
    const email      = document.getElementById("email").value.trim();
    const phone      = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value;
    const jobTitle   = document.getElementById("jobTitle").value.trim();
    const salary     = document.getElementById("salary").value;

    if (!firstName) {
        document.getElementById("firstNameError").textContent = "First name is required";
        isValid = false;
    }
    if (!lastName) {
        document.getElementById("lastNameError").textContent = "Last name is required";
        isValid = false;
    }
    if (!email) {
        document.getElementById("emailError").textContent = "Email is required";
        isValid = false;
    } else if (!isValidEmail(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        isValid = false;
    }
    if (!phone) {
        document.getElementById("phoneError").textContent = "Phone is required";
        isValid = false;
    }
    if (!department) {
        document.getElementById("departmentError").textContent = "Select a department";
        isValid = false;
    }
    if (!jobTitle) {
        document.getElementById("jobTitleError").textContent = "Job title is required";
        isValid = false;
    }
    if (!salary || salary <= 0) {
        document.getElementById("salaryError").textContent = "Enter a valid salary";
        isValid = false;
    }

    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clearErrors() {
    const ids = ["firstNameError","lastNameError","emailError",
                 "phoneError","departmentError","jobTitleError","salaryError"];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
    });
}

function clearForm() {
    ["employeeId","firstName","lastName","email","phone","jobTitle","salary","hireDate"]
        .forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = "";
        });
    document.getElementById("department").value = "";
    document.getElementById("status").value = "Active";
    clearErrors();
}


// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function showMessage(text, type) {
    const msg = document.getElementById("message");
    msg.textContent = text;
    msg.className = "message " + type;
    msg.classList.remove("hidden");
    setTimeout(() => msg.classList.add("hidden"), 4000);
}

function formatDate(dateStr) {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric"
    });
}


// ============================================================
// START — Load employees when page opens
// ============================================================
loadAllEmployees();