const dashboard = document.getElementById("dashboard");
const toggle = document.getElementById("dark-mode-toggle");
const greeting = document.getElementById("greeting");
const clock = document.getElementById("clock");
const refreshBtn = document.getElementById("refresh-btn");

// Fake API data
const generateFakeData = () => [
  { platform: "Twitter", username: "@john_doe", followers: getRandom(9000, 15000), today: getRandom(-50, 100) },
  { platform: "Facebook", username: "John Doe", followers: getRandom(5000, 10000), today: getRandom(-20, 80) },
  { platform: "Instagram", username: "@john_doe", followers: getRandom(11000, 18000), today: getRandom(-30, 100) },
  { platform: "YouTube", username: "John Doe", followers: getRandom(18000, 25000), today: getRandom(-100, 300) }
];

let currentData = generateFakeData();

// Render dashboard cards
function renderDashboard(data) {
  dashboard.innerHTML = "";
  data.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <span>${item.platform}</span>
        <span>${item.username}</span>
      </div>
      <div class="card-body">
        <p class="followers" data-target="${item.followers}">0</p>
        <p class="${item.today >= 0 ? 'positive' : 'negative'}">${item.today >= 0 ? '+' : ''}${item.today} Today</p>
      </div>
    `;
    dashboard.appendChild(card);
  });
  animateCounters();
  updateChart(data);
}

// Animate number counters
function animateCounters() {
  const counters = document.querySelectorAll(".followers");
  counters.forEach(counter => {
    const update = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;
      const increment = Math.ceil(target / 50);
      if (current < target) {
        counter.innerText = current + increment;
        setTimeout(update, 25);
      } else {
        counter.innerText = target;
      }
    };
    update();
  });
}

// Refresh dashboard
refreshBtn.addEventListener("click", () => {
  currentData = generateFakeData();
  renderDashboard(currentData);
});

// Dark mode
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
  toggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Theme persistence
window.addEventListener("load", () => {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    toggle.textContent = "☀️";
  }
});

// Greeting and clock
function updateTime() {
  const now = new Date();
  const hour = now.getHours();
  const mins = now.getMinutes().toString().padStart(2, '0');
  clock.textContent = `${hour}:${mins}`;
  let greet = "Good morning";
  if (hour >= 12 && hour < 17) greet = "Good afternoon";
  else if (hour >= 17) greet = "Good evening";
  greeting.textContent = `${greet}, John 👋`;
}
setInterval(updateTime, 1000);
updateTime();

// Chart.js
let chart;
function updateChart(data) {
  const ctx = document.getElementById("engagementChart").getContext("2d");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.map(d => d.platform),
      datasets: [{
        label: "Followers",
        data: data.map(d => d.followers),
        backgroundColor: ['#1da1f2', '#1877f2', '#e1306c', '#ff0000']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: "Followers Per Platform" }
      }
    }
  });
}

// Helpers
function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Initial render
renderDashboard(currentData);
