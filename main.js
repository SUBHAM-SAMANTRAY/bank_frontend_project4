let users = {}; // Custom users supported
let currentUser = null;

// SIGNUP: Adds custom user
function signup() {
  let user = document.getElementById("signup-user").value.trim();
  let pin = document.getElementById("signup-pin").value.trim();
  if (!user || !pin) {
    document.getElementById("signup-msg").innerText = "Fill both fields!";
    return;
  }
  if (users[user]) {
    document.getElementById("signup-msg").innerText = "Username already exists!";
    return;
  }
  users[user] = {pin: pin, bal: 1000, hist: []};
  document.getElementById("signup-msg").innerText = "Sign up successful! Now login.";
  document.getElementById("signup-user").value = "";
  document.getElementById("signup-pin").value = "";
}

// LOGIN: Shows dashboard
function login() {
  let user = document.getElementById("login-user").value.trim();
  let pin = document.getElementById("login-pin").value.trim();
  if (!users[user] || users[user].pin !== pin) {
    document.getElementById("login-msg").innerText = "Invalid credentials";
    return;
  }
  currentUser = user;
  document.getElementById("login-section").classList.add("d-none");
  document.getElementById("signup-section").classList.add("d-none");
  document.getElementById("dashboard-section").classList.remove("d-none");
  showDashboard();
}

// LOGOUT: Show login/signup again
function logout() {
  currentUser = null;
  document.getElementById("login-section").classList.remove("d-none");
  document.getElementById("signup-section").classList.remove("d-none");
  document.getElementById("dashboard-section").classList.add("d-none");
}

// SHOW DASHBOARD
function showDashboard() {
  document.getElementById("welcome").innerText = "Welcome, " + currentUser;
  document.getElementById("balance").innerText = "₹" + users[currentUser].bal;
  document.getElementById("amt-deposit").value = "";
  document.getElementById("amt-withdraw").value = "";
  document.getElementById("transfer-user").value = "";
  document.getElementById("amt-transfer").value = "";
  showSection("none");
  refreshHistory();
}

// REFRESH HISTORY
function refreshHistory() {
  let list = document.getElementById("history");
  list.innerHTML = "";
  users[currentUser].hist.slice().reverse().forEach(item => {
    let li = document.createElement("li");
    li.innerText = item;
    li.classList.add("list-group-item");
    list.appendChild(li);
  });
}

// SHOW FORM SECTIONS
function showSection(sec) {
  ['deposit','withdraw','transfer'].forEach(id => {
    document.getElementById(id).classList.toggle('d-none', id!==sec);
  });
  document.getElementById('action-msg').innerText = '';
}

// DEPOSIT
function deposit() {
  let amt = parseInt(document.getElementById("amt-deposit").value);
  if (!amt || amt <= 0) { document.getElementById("action-msg").innerText = "Invalid amount"; return;}
  users[currentUser].bal += amt;
  users[currentUser].hist.push("Deposited ₹" + amt);
  showDashboard();
  document.getElementById("action-msg").innerText = "Deposited ₹" + amt + " successfully!";
}

// WITHDRAW
function withdraw() {
  let amt = parseInt(document.getElementById("amt-withdraw").value);
  if (!amt || amt <= 0 || amt > users[currentUser].bal) {
    document.getElementById("action-msg").innerText = "Invalid or insufficient amount"; return;}
  users[currentUser].bal -= amt;
  users[currentUser].hist.push("Withdrew ₹" + amt);
  showDashboard();
  document.getElementById("action-msg").innerText = "Withdrew ₹" + amt + " successfully!";
}

// TRANSFER
function transfer() {
  let tgt = document.getElementById("transfer-user").value.trim();
  let amt = parseInt(document.getElementById("amt-transfer").value);
  if (!users[tgt] || tgt === currentUser || !amt || amt <= 0 || amt > users[currentUser].bal) {
    document.getElementById("action-msg").innerText = "Invalid transfer."; return;}
  users[currentUser].bal -= amt;
  users[tgt].bal += amt;
  users[currentUser].hist.push("Transferred ₹" + amt + " to " + tgt);
  users[tgt].hist.push("Received ₹" + amt + " from " + currentUser);
  showDashboard();
  document.getElementById("action-msg").innerText = "Transferred ₹" + amt + " to " + tgt + "!";
}
