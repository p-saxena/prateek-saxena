import OnboardingScreen from '../screens/onboarding.screen.js'
import HomeScreen from '../screens/home.screen.js'
import ExpenseFormScreen from '../screens/expense-form.screen'
import { enterInputViaKeypad } from '../util/helper'

describe('Expense: ', () => {
  before(async () => {
    const onboardingScreen = new OnboardingScreen()
    await onboardingScreen.skipOnboardingIfPresent()
  })
  it('should allow user to add expense directly from category icon on home screen',async ()=> {
    const homeScreen = new HomeScreen()
    const expenseFormScreen = new ExpenseFormScreen()
    const amount = 100
    await homeScreen.clickCategoryIcon()
    await expect(expenseFormScreen.newExpenseFormTitle).toBeDisplayed()
    await enterInputViaKeypad(amount)
    await expenseFormScreen.selectCategoryFromKeypad()
    await expect(homeScreen.balanceAmountButton).toHaveText(`Balance -$${amount}.00`)
  })
})
