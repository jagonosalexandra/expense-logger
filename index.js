const category = document.getElementById('category')
const amount = document.getElementById('amount')
const description = document.getElementById('description')

const expenses = []

function addExpense() {
    const newExpense = {
        category: category.value,
        amount: amount.value,
        description: description.value,
    }

    expenses.push(newExpense)
    console.log(expenses)
}
