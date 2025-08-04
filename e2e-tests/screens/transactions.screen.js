import { selector } from '../util/selectors.js'

class TransactionsScreen {
  get billExpenseTransaction() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/textViewTransactionsCount").instance(1)',
    }))
  }

  get billExpenseTransactionAmount() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/textViewTransactionAmount")',
    }))
  }

  async clickBillExpenseTransaction() {
    await this.billExpenseTransaction.click()
  }

  async clickBillExpenseTransactionAmount() {
    if(!await this.billExpenseTransactionAmount.isDisplayed()) {
      await this.clickBillExpenseTransaction()
      await this.billExpenseTransactionAmount.click()
    } else {
      await this.billExpenseTransactionAmount.click()
    }
  }
}

export default TransactionsScreen
