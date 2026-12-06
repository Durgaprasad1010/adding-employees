let employees = [];
let nextId = 1;

const form = document.getElementById("employeeForm");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const message = document.getElementById("message");
const emptyMessage = document.getElementById("emptyMessage");
const employeeList = document.getElementById("employeeList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  // Validation
  if (!name || !profession || !age || Number(age) <= 0) {
    message.style.display = "block";
    message.textContent =
      "Error : Please Make sure All the fields are filled before adding in an employee !";
    message.style.color = "red";
    message.style.fontSize = "24px";
    return;
  }

  // To create and append employee object
  const newEmployee = {
    id: nextId++,
    name: name,
    profession: profession,
    age: Number(age),
  };
  employees.push(newEmployee);

  // Show success message
  message.style.display = "block";
  message.textContent = "Success : Employee Added!";
  message.style.color = "#43FF78";
  message.style.fontSize = "24px";

  // To clear inputs
  form.reset();

  renderEmployees();
});

function renderEmployees() {
  if (employees.length === 0) {
    message.style.display = "none";
    emptyMessage.style.display = "block";
    employeeList.innerHTML = "";
    return;
  }

  emptyMessage.style.display = "none";

  // Map array to HTML elements
  employeeList.innerHTML = employees
    .map(
      (emp, index) => `
      <div class="employee-row">
        <div class="employee-card">
          <span>${index + 1}.</span>
          <span>Name : ${emp.name}</span>
          <span>Profession: ${emp.profession}</span>
          <span>Age:${emp.age}</span>
        </div>
        <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete User</button>
      </div>
    `,
    )
    .join("");
}

function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  message.style.display = "none";
  renderEmployees();
}
