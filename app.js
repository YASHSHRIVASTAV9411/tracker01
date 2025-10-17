const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const clearAllBtn = document.getElementById('clear-all-btn');



const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

//Add transaction
function addTransaction(e){
    e.preventDefault();

    if(text.value.trim() === '' || amount.value.trim() === ''){
        alert('Please add a text and amount');
    }else{
        const transaction = {
            id: Math.floor(Math.random() * 100000000),
            text: text.value,
            amount: +amount.value
        
    }
    transactions.push(transaction);
    addTransactionDom(transaction);
    updateLocalStorage();
    updateValues();
    text.value = '';
    amount.value = '';
}
}

function addTransactionDom(transaction){
    const sign = transaction.amount < 0 ? '-' : '+';
    const item = document.createElement('li');

    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    item.innerHTML = `
    ${transaction.text} <span>${sign}₹${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="removeTransiction(${transaction.id})">x</button>
    `;
    list.appendChild(item);


}

//Remove transaction by ID
function removeTransiction(id){
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init();
}

//This function calculates the total balance from all transaction amounts and keeps it formatted to two decimal places.
function updateValues(){

    //total amounts array from each transaction
    const amounts = transactions.map(transaction => transaction.amount);
    //calculating total amount(sum of amounts)
    const total = amounts.reduce((acc,item) => (acc += item),0).toFixed(2);
    //calculating income  
    const income = amounts
                    .filter(item => item > 0)
                    .reduce((acc,item) => (acc += item),0)
                    .toFixed(2);
                    //calculating expense
    const expense = (amounts
                    .filter(item => item < 0)
                    .reduce((acc,item) => (acc += item),0) * -1)
                    .toFixed(2);


                    balance.innerText = `₹${total}`;
                    money_plus.innerText = `₹${income}`;
                    money_minus.innerText = `₹${expense}`;
    }

    //update local storage
function updateLocalStorage(){
    localStorage.setItem('transactions',JSON.stringify(transactions));
}



//init app

function init(){
    list.innerHTML = '';
    transactions.forEach(addTransactionDom);
    updateValues();
}
init();
//event listeners
form.addEventListener('submit',addTransaction);

if (clearAllBtn) {
    clearAllBtn.addEventListener('click', function() {
        transactions = [];
        updateLocalStorage();
        init();
    });
}