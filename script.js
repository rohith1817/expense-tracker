const balance = document.getElementById("balance");
const desc = document.getElementById("desc");
const amount = document.getElementById("amount");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("list");

let transactions = [];

addBtn.addEventListener("click", addTransaction);

function addTransaction() {
  const description = desc.value.trim();
  const amt = Number(amount.value.trim());

  if (description === "" || isNaN(amt) || amt === 0) {
    alert("Please enter valid description and amount!");
    return;
  }

  const transaction = {
    id: Date.now(),
    desc: description,
    amount: amt
  };

  transactions.push(transaction);
  updateUI();

  desc.value = "";
  amount.value = "";
}

function updateUI() {
  list.innerHTML = "";
  let total = 0;

  transactions.forEach(txn => {
    total += txn.amount;

    const li = document.createElement("li");
    li.classList.add(txn.amount > 0 ? "income" : "expense");
    li.innerHTML = `
      ${txn.desc} <span>₹${txn.amount}</span>
    `;
    list.appendChild(li);
  });

  balance.innerText = total;
}
