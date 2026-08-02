const category = document.getElementById('category')
const amount = document.getElementById('amount')
const description = document.getElementById('description')
const displayExpenses = document.getElementById('displayExpenses')

const expenses = []

renderExpenses()

function addExpense() {
    const newExpense = {
        category: category.value,
        amount: parseFloat(amount.value),
        description: description.value,
    }

    expenses.push(newExpense)

    renderExpenses()
    category.value = ''
    amount.value = ''
    description.value = ''
}

function renderExpenses() {
    displayExpenses.innerHTML = ''

    if (expenses.length === 0) {
        displayExpenses.innerText = 'No expense logged'
    } else {
        const ul = document.createElement('ul')
        displayExpenses.appendChild(ul)

        expenses.forEach((expense) => {
            let li = document.createElement('li')
            li.innerText = `${expense.description} (${expense.category}) = PHP ${expense.amount.toFixed(2)}`
            ul.appendChild(li)
        })

        const p = document.createElement('p')
        p.id = 'displayTotal'
        const total = expenses.reduce(
            (total, expense) => total + expense.amount,
            0
        )
        p.innerText = `Total: PHP ${total.toFixed(2)}`
        displayExpenses.appendChild(p)
    }
}
