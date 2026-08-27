// ==========================================
// Task 1: Product Object with calculateRating
// ==========================================
var product = {
  id: 1,
  title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  price: 109.95,
  description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  category: "men's clothing",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
  rating: [2, 4, 1, 0, 5, 3],

  calculateRating: function () {
    // Filter out undefined/null items if sparse arrays exist
    var validRatings = this.rating.filter(function (val) {
      return typeof val === "number" && !isNaN(val);
    });

    if (validRatings.length === 0) return 0;

    var sum = validRatings.reduce(function (total, current) {
      return total + current;
    }, 0);

    var average = sum / validRatings.length;
    return Number(average.toFixed(2));
  }
};

// ==========================================
// Task 2: Employee Object with isTodayOff
// ==========================================
var employee1 = {
  id: 101,
  name: "John Doe",
  position: "Software Engineer",
  department: "IT",
  daysOff: ["Monday", "Friday"],

  isTodayOff: function () {
    var weekdays = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
    var todayName = weekdays[new Date().getDay()];

    // Case-insensitive check
    var isOff = this.daysOff.some(function (day) {
      return day.trim().toLowerCase() === todayName.toLowerCase();
    });

    return {
      today: todayName,
      isOff: isOff
    };
  }
};

// ==========================================
// Task 3: Employee Object with isEligibleForIncrement
// ==========================================
var employee2 = {
  id: 102,
  name: "Jane Smith",
  experienceYears: 4,
  performanceRating: 4.5, // Scale of 1 to 5

  isEligibleForIncrement: function () {
    // Criteria: At least 2 years experience AND rating >= 4.0
    var hasExperience = this.experienceYears >= 2;
    var hasGoodRating = this.performanceRating >= 4.0;

    return hasExperience && hasGoodRating;
  }
};

// ==========================================
// DOM Output Display
// ==========================================
document.getElementById("task1Output").textContent =
  "Product: " + product.title + "\n" +
  "Ratings Array: [" + product.rating.join(", ") + "]\n" +
  "Average Rating: " + product.calculateRating() + " ★";

var dayOffResult = employee1.isTodayOff();
document.getElementById("task2Output").textContent =
  "Employee: " + employee1.name + "\n" +
  "Scheduled Days Off: [" + employee1.daysOff.join(", ") + "]\n" +
  "Current Day: " + dayOffResult.today + "\n" +
  "Is Today a Day Off?: " + (dayOffResult.isOff ? "YES (true)" : "NO (false)");

document.getElementById("task3Output").textContent =
  "Employee: " + employee2.name + "\n" +
  "Experience: " + employee2.experienceYears + " Years\n" +
  "Performance Rating: " + employee2.performanceRating + " / 5.0\n" +
  "Eligible for Increment: " + (employee2.isEligibleForIncrement() ? "YES (true)" : "NO (false)");

// Also log outputs to developer console
console.log("Task 1 (Average Rating):", product.calculateRating());
console.log("Task 2 (Is Today Off):", employee1.isTodayOff());
console.log("Task 3 (Is Eligible For Increment):", employee2.isEligibleForIncrement());