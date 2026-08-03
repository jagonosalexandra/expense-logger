const category = document.getElementById('category')
const amount = document.getElementById('amount')
const description = document.getElementById('description')
const displayExpenses = document.getElementById('displayExpenses')
const filterExpenses = document.getElementById('filterExpenses')

const expenses = []

renderExpenses()

function addExpense() {
    if (
        !category.value ||
        !amount.value ||
        amount.value <= 0 ||
        !description.value
    ) {
        alert('Please fill in all fields with valid inputs.')
        return
    }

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

        const list =
            filterExpenses.value === 'all'
                ? expenses
                : expenses.filter(
                      (expense) => expense.category === filterExpenses.value
                  )

        if (list.length === 0) {
            displayExpenses.innerText = 'No expense logged in this category'
            return
        }

        list.forEach((expense) => {
            let li = document.createElement('li')
            li.innerText = `${expense.description} (${expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}) = PHP ${expense.amount.toFixed(2)}`
            ul.appendChild(li)
        })

        const p = document.createElement('p')
        p.id = 'displayTotal'
        const total = list.reduce((total, expense) => total + expense.amount, 0)
        p.innerText = `Total: PHP ${total.toFixed(2)}`
        displayExpenses.appendChild(p)
    }
}
