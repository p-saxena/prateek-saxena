import { selector } from '../util/selectors.js'
import { enterInputViaKeypad } from '../util/helper'

class IncomeFormScreen {
  get newIncomeFormTitle() {
    return $(selector({
      android: 'android=new UiSelector().text("New income")',
    }))
  }

  get chooseCategoryButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/keyboard_action_button")',
    }))
  }

  get salaryCategoryOption() {
    return $(selector({
      android: 'android=new UiSelector().text("Salary")',
    }))
  }

  async addIncome(amount) {
    await enterInputViaKeypad(amount)
    const location = await this.chooseCategoryButton.getLocation()
    const size = await this.chooseCategoryButton.getSize()

    const centerX = location.x + size.width / 2
    const centerY = location.y + size.height / 2

    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: centerX, y: centerY },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration: 100 },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ])

    await driver.releaseActions()

    await this.salaryCategoryOption.click()
  }
}

export default IncomeFormScreen
