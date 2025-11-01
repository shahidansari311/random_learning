const expbutton = document.querySelector(".add-expense");
const expenselist = document.querySelector(".expense-list");
const totalexp = document.querySelector(".total-expense h3");

let expenses = [];
let total = 0;

function renderexpense() {
    let html = "";
    expenses.forEach(expense => {
        html += `
                <div class="expense-item">
                    <div class="expense-desc">${expense.desc}</div>
                    <div class="expense-amount">$${expense.amount}</div>
                    <button class="delete-exp">&times</button>
                </div>
            `;
    });

    expenselist.innerHTML = html;
    totalexp.innerText = `Total Expense:$${total}`;
}

function addexpense() {
    const desc = prompt("Enter expense description");
    const amount = parseFloat(prompt("Enter expense amount"));

    if (desc && amount) {
        const expense = {
            desc: desc,
            amount: amount
        };
        expenses.push(expense);
        total += amount;
        renderexpense();
    }

}

expbutton.addEventListener("click", addexpense);

function deleteexp(index) {
    total -= expenses[index].amount;
    expenses.splice(index, 1)
    renderexpense();
}

expenselist.addEventListener('click', (event) => {
    if (event.target.classList.contains("delete-exp")) {
        const index = Array.from(event.target.parentNode.parentNode.children).indexOf(event.target.parentNode);
        deleteexp(index);
    }
});