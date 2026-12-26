var balance = 10000;

function withdraw() {
  var amount = Number(document.getElementById("amount").value);
  var result = document.getElementById("result");

  if (!Number.isInteger(amount) || amount <= 0) {
    result.textContent = "Please enter a valid whole-dollar amount.";
    return;
  }

  if (amount > balance) {
    result.textContent = "Insufficient balance. Please enter a smaller amount.";
    return;
  }

  var denominations = [100, 50, 20, 10, 5, 1];
  var counts = {};
  var remaining = amount;

  denominations.forEach(function (denomination) {
    counts[denomination] = Math.floor(remaining / denomination);
    remaining -= counts[denomination] * denomination;
  });

  balance -= amount;
  document.getElementById("balanceDisplay").textContent = balance;

  result.innerHTML =
    "The number of 100 dollar bills is: " +
    counts[100] +
    "<br>" +
    "The number of 50 dollar bills is: " +
    counts[50] +
    "<br>" +
    "The number of 20 dollar bills is: " +
    counts[20] +
    "<br>" +
    "The number of 10 dollar bills is: " +
    counts[10] +
    "<br>" +
    "The number of 5 dollar bills is: " +
    counts[5] +
    "<br>" +
    "The number of 1 dollar bills is: " +
    counts[1];
}
