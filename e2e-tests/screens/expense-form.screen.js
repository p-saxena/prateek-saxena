import { selector } from '../util/selectors.js'
import { deleteViaKeypad, enterInputViaKeypad } from '../util/helper'

class ExpenseFormScreen {
  get newExpenseFormTitle() {
    return $(selector({
      android: 'android=new UiSelector().text("New expense")',
    }))
  }

  get editExpenseFormTitle() {
    return $(selector({
      android: 'android=new UiSelector().text("Edit expense")',
    }))
  }

  get deleteExpenseIcon() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/delete")',
    }))
  }

  get chooseCategoryButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/keyboard_action_button")',
    }))
  }

  get expenseCategoryOption() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/imageView").instance(0)',
    }))
  }

  async addExpense(amount) {
    await enterInputViaKeypad(amount)
    await this.chooseCategoryButton.click()
    await this.expenseCategoryOption.click()
  }

  async editExpense(amount) {
    await deleteViaKeypad(3)
    await this.addExpense(amount)
  }

  async deleteExpense() {
    await this.deleteExpenseIcon.click()
  }

  async selectCategoryFromKeypad() {
    await this.chooseCategoryButton.click()
  }
}

export default ExpenseFormScreen
