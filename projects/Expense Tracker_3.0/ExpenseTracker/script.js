const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const date = document.getElementById("date");

const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));

let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// Function to add a new transaction
function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '' || date.value.trim() === '') {
    alert('Please add text, amount, and date');
  } else {
    let transactionAmount = amount.value.trim();
    const isNegative = transactionAmount.startsWith('-') || !transactionAmount.startsWith('+');
    transactionAmount = transactionAmount.replace(/[+-]/g, '');
    const amountValue = parseFloat(transactionAmount);
    const transaction = {
      id: generateID(),
      text: text.value,
      amount: isNegative ? -amountValue : amountValue,
      date: date.value
    };

    transactions.push(transaction);

    addTransactionDOM(transaction);
    updateValues();
    updateLocalStorage();

    text.value = '';
    amount.value = '';
    date.value = '';
  }
}

// Function to generate a random ID for each transaction
function generateID() {
  return Math.floor(Math.random() * 1000000000);
}

// Function to add transactions to the DOM
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";
  const item = document.createElement("li");
  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  item.innerHTML = `
    <span class="transaction-text">${transaction.text}</span>
    <span class="transaction-date">${transaction.date}</span>
    <span class="transaction-amount">${sign}${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

  list.appendChild(item);
}

// Function to update balance, income, and expenses
function updateValues() {
  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
  const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

  balance.innerText = `₹${total}`;
  money_plus.innerText = `₹${income}`;
  money_minus.innerText = `₹${expense}`;
}

// Function to remove a transaction by ID
function removeTransaction(id) {
  transactions = transactions.filter(transaction => transaction.id !== id);
  updateLocalStorage();
  Init();
}

// Function to update local storage
function updateLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Function to initialize the app
function Init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

// Event listener for form submission
form.addEventListener('submit', addTransaction);

// Initialize the app
Init();

const data = [];

// Function to add amount and date to the array
function addData() {
  const amountValue = amount.value.trim(); // Get and parse the amount input
  const dateValue = date.value.trim(); // Get the date input

  if (isNaN(amountValue) || dateValue === '') {
    alert('Please enter a valid amount and date');
    return;
  }

  const newEntry = {
    date: dateValue,
    amount: amountValue
  };

  data.push(newEntry); // Add the new object to the data array
  localStorage.setItem('graphData', JSON.stringify(data));
  const storedData = localStorage.getItem('graphData');
  console.log('as:', storedData);
  console.log('Updated data array:', data); // Log the updated array for debugging
}

// Example usage:
function storeData() {
  window.location.href = '/D3/indexprt1.html';
}

// Add event listener to a button to trigger the function
document.getElementById("addButton").addEventListener("click", addData);


