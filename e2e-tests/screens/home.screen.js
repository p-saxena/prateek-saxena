import { selector } from '../util/selectors.js'

class HomeScreen {
  get incomeButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/income_button")',
    }))
  }

  get expenseButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/expense_button")',
    }))
  }

  async clickIncomeButton() {
    await this.incomeButton.click()
  }

  async clickExpenseButton() {
    await this.expenseButton.click()
  }

  get balanceAmountButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/balance_amount")',
    }))
  }

  async clickBalanceAmountButton() {
    await driver.pause(2000)
    await this.balanceAmountButton.click()
  }

  get categoryIcon() {
    return $(selector({
      android: 'android=new UiSelector().className("android.widget.ImageView").instance(0)',
    }))
  }

  async clickCategoryIcon() {
    await this.categoryIcon.click()
  }
}

export default HomeScreen
