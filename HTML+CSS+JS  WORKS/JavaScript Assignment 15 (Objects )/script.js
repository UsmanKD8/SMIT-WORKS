// ==========================================
// Question 1: Total Price of Items
// ==========================================
var itemsArray = [
  { name: "juice", price: "50", quantity: "3" },
  { name: "cookie", price: "30", quantity: "9" },
  { name: "shirt", price: "880", quantity: "1" },
  { name: "pen", price: "100", quantity: "2" }
];

var q1OutputText = "Itemized Breakdown:\n";
var grandTotal = 0;

itemsArray.forEach(function (item, index) {
  var unitPrice = Number(item.price);
  var qty = Number(item.quantity);
  var subtotal = unitPrice * qty;
  grandTotal += subtotal;

  q1OutputText += `${index + 1}. ${item.name.toUpperCase()} -> Price: Rs ${unitPrice}, Qty: ${qty} | Subtotal: Rs ${subtotal}\n`;
});

q1OutputText += `\n--------------------------------------\nGRAND TOTAL: Rs ${grandTotal}`;
document.getElementById("q1Output").textContent = q1OutputText;


// ==========================================
// Question 2: Object Property Existence Check
// ==========================================
var userObj = {
  name: "Farhan Ali",
  email: "farhan@example.com",
  password: "securePassword123",
  age: 24,
  gender: "Male",
  city: "Karachi",
  country: "Pakistan"
};

var q2OutputText = "Target Object: " + JSON.stringify(userObj, null, 2) + "\n\n";

// Checking properties using 'in' operator & hasOwnProperty
q2OutputText += `Is 'age' in userObj?       : ${"age" in userObj}\n`;
q2OutputText += `Is 'country' in userObj?   : ${"country" in userObj}\n`;
q2OutputText += `Is 'firstName' in userObj? : ${"firstName" in userObj}\n`;
q2OutputText += `Is 'lastName' in userObj?  : ${"lastName" in userObj}\n`;

document.getElementById("q2Output").textContent = q2OutputText;


// ==========================================
// Question 3: Constructor Function Demo
// ==========================================
function Student(id, name, course, batch) {
  this.id = id;
  this.name = name;
  this.course = course;
  this.batch = batch;
  this.getDetails = function () {
    return `ID: ${this.id} | Name: ${this.name} | Course: ${this.course} | Batch: ${this.batch}`;
  };
}

// Creating multiple records
var student1 = new Student(101, "Ali Khan", "Web & Mobile App Dev", "Batch 11");
var student2 = new Student(102, "Sarah Ahmed", "Artificial Intelligence", "Batch 12");
var student3 = new Student(103, "Usman Siddiqui", "Cloud Native Computing", "Batch 10");

var q3OutputText = "Generated Student Records:\n";
q3OutputText += student1.getDetails() + "\n";
q3OutputText += student2.getDetails() + "\n";
q3OutputText += student3.getDetails();

document.getElementById("q3Output").textContent = q3OutputText;


// ==========================================
// Question 4: Population Survey Constructor & LocalStorage
// ==========================================
function PersonRecord(name, gender, address, education, profession) {
  this.name = name;
  this.gender = gender;
  this.address = address;
  this.education = education;
  this.profession = profession;
  this.timestamp = new Date().toLocaleTimeString();
}

// Load from LocalStorage
var populationRecords = JSON.parse(localStorage.getItem("area_population_records")) || [];

var form = document.getElementById("populationForm");
var tableBody = document.getElementById("recordsTableBody");
var recordCountSpan = document.getElementById("recordCount");
var clearBtn = document.getElementById("clearAllRecords");

function renderRecordsTable() {
  tableBody.innerHTML = "";
  recordCountSpan.textContent = populationRecords.length;

  if (populationRecords.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#94a3b8;">No records saved yet. Fill out the form above.</td></tr>`;
    return;
  }

  populationRecords.forEach(function (rec, index) {
    var row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${rec.name}</strong></td>
      <td>${rec.gender}</td>
      <td>${rec.address}</td>
      <td>${rec.education}</td>
      <td>${rec.profession}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Form Submission Event
form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("personName").value.trim();
  var genderRadio = document.querySelector('input[name="gender"]:checked');
  var address = document.getElementById("personAddress").value.trim();
  var education = document.getElementById("personEducation").value;
  var profession = document.getElementById("personProfession").value;

  if (!genderRadio) {
    alert("Please select a gender.");
    return;
  }

  // Create new record instance using constructor function
  var newCitizen = new PersonRecord(name, genderRadio.value, address, education, profession);

  populationRecords.push(newCitizen);
  localStorage.setItem("area_population_records", JSON.stringify(populationRecords));

  form.reset();
  renderRecordsTable();
});

// Clear Storage
clearBtn.addEventListener("click", function () {
  if (confirm("Are you sure you want to delete all saved survey records?")) {
    populationRecords = [];
    localStorage.removeItem("area_population_records");
    renderRecordsTable();
  }
});

// Initial Table Render
renderRecordsTable();