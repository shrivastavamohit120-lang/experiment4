let balance = 0;

function deposit() {
  let amount = Number(document.getElementById("amount").value);

  if (amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  balance += amount;
  updateUI("Deposited ₹" + amount);
}

function withdraw() {
  let amount = Number(document.getElementById("amount").value);

  if (amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  if (amount > balance) {
    alert("Insufficient Balance!");
    return;
  }

  balance -= amount;
  updateUI("Withdrew ₹" + amount);
}

function updateUI(message) {
  document.getElementById("balance").innerText = balance;
  
  let history = document.getElementById("history");
  let li = document.createElement("li");
  li.innerText = message;
  history.prepend(li);

  document.getElementById("amount").value = "";
}