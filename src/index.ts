const addButton = getElement('addButton', HTMLButtonElement)
const displayExpenses = getElement('displayExpenses', HTMLDivElement)
const filterExpenses = getElement('filterExpenses', HTMLSelectElement)

function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
    const el = document.getElementById(id)
    if (!(el instanceof type)) {
        throw new Error(
            `Element with '${id}' not found or is not a ${type.name}`
        )
    }
    return el
}

interface Expense {
    category: string
    amount: number
    description: string
}

const expenses: Expense[] = []

renderExpenses()

addButton.onclick = () => {
    const category = getElement('category', HTMLSelectElement)
    const amount = getElement('amount', HTMLInputElement)
    const description = getElement('description', HTMLInputElement)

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
