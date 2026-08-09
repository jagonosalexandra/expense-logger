const addButton = document.getElementById('addButton') as HTMLButtonElement
const displayExpenses = document.getElementById(
    'displayExpenses'
) as HTMLDivElement
const filterExpenses = document.getElementById(
    'filterExpenses'
) as HTMLSelectElement

interface Expense {
    category: string
    amount: number
    description: string
}

const expenses: Expense[] = []

renderExpenses()

addButton.onclick = () => {
    const category = document.getElementById('category') as HTMLInputElement
    const amount = document.getElementById('amount') as HTMLInputElement
    const description = document.getElementById(
        'description'
    ) as HTMLInputElement

    if (
        !category.value ||
        !amount.value ||
        Number(amount.value) <= 0 ||
        !description.value
    ) {
        alert('Please fill in all fields with valid inputs.')
        return
    }

    const newExpense: Expense = {
        category: category.value,
        amount: Number(amount.value),
        description: description.value,
    }

    expenses.push(newExpense)

    renderExpenses()
    category.value = ''
    amount.value = ''
    description.value = ''
}

function renderExpenses(): void {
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
        const total = list.reduce((total, expense) => total + expense.amount, 0)
        p.innerText = `Total: PHP ${total.toFixed(2)}`
        displayExpenses.appendChild(p)
    }
}
