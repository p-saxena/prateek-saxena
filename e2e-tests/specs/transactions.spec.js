import OnboardingScreen from '../screens/onboarding.screen.js'
import HomeScreen from '../screens/home.screen.js'
import IncomeFormScreen from '../screens/income-form.screen.js'
import ExpenseFormScreen from '../screens/expense-form.screen.js'
import TransactionsScreen from '../screens/transactions.screen.js'
import { restartApp } from '../util/helper'


describe('Create, Read, Update and Delete transactions: ', () => {
  const incomeAmount= 100
  const expenseAmount= 30
  const updatedExpenseAmount= 40

  before(async () => {
    const onboardingScreen = new OnboardingScreen()
    await onboardingScreen.skipOnboardingIfPresent()
  })

  describe('Add income: ', () => {
    it('User should be able to add income to the overall balance',async ()=> {
      const homeScreen = new HomeScreen()
      const incomeFormScreen = new IncomeFormScreen()
      await homeScreen.clickIncomeButton()
      await expect(incomeFormScreen.newIncomeFormTitle).toBeDisplayed()
      await incomeFormScreen.addIncome(incomeAmount)
      await expect(homeScreen.balanceAmountButton).toHaveText(`Balance $${incomeAmount}.00`)
    })
  })

  describe('Add expenses: ', () => {
    it('User should be able to add expenses which is reflected in overall balance',async ()=> {
      const homeScreen = new HomeScreen()
      const expenseFormScreen = new ExpenseFormScreen()
      await restartApp()  // workaround to dismiss the notification text which hides the underlying element.
      await homeScreen.clickExpenseButton()
      await expect(expenseFormScreen.newExpenseFormTitle).toBeDisplayed()
      await expenseFormScreen.addExpense(expenseAmount)
      const expectedBalance = incomeAmount - expenseAmount
      await expect(homeScreen.balanceAmountButton).toHaveText(`Balance $${expectedBalance}.00`)
    })
  })

  describe('Update expenses: ', () => {
    it('User should be able to update expenses which is reflected in overall balance',async ()=> {
      const homeScreen = new HomeScreen()
      const expenseFormScreen = new ExpenseFormScreen()
      const transactionsScreen = new TransactionsScreen()
      await homeScreen.clickBalanceAmountButton()
      await expect(transactionsScreen.billExpenseTransaction).toBeDisplayed()
      await transactionsScreen.clickBillExpenseTransaction()
      await transactionsScreen.clickBillExpenseTransactionAmount()
      await expect(expenseFormScreen.editExpenseFormTitle).toBeDisplayed()
      await expenseFormScreen.editExpense(updatedExpenseAmount)
      const expectedBalance = incomeAmount - updatedExpenseAmount
      await expect(homeScreen.balanceAmountButton).toHaveText(`Balance $${expectedBalance}.00`)
    })
  })

  describe('Delete expenses: ', () => {
    it('User should be able to delete expenses which is reflected in overall balance',async ()=> {
      const homeScreen = new HomeScreen()
      const expenseFormScreen = new ExpenseFormScreen()
      const transactionsScreen = new TransactionsScreen()
      await restartApp()  // workaround to dismiss the notification text which hides the underlying element.
      await homeScreen.clickBalanceAmountButton()
      await expect(transactionsScreen.billExpenseTransaction).toBeDisplayed()
      await transactionsScreen.clickBillExpenseTransaction()
      await transactionsScreen.clickBillExpenseTransactionAmount()
      await expect(expenseFormScreen.editExpenseFormTitle).toBeDisplayed()
      await expenseFormScreen.deleteExpense()
      await expect(homeScreen.balanceAmountButton).toHaveText(`Balance $${incomeAmount}.00`)
    })
  })
})
