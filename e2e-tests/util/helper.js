import { selector } from './selectors'
import OnboardingScreen from '../screens/onboarding.screen.js'

export const enterInputViaKeypad = async (amount) => {
  for (const digit of amount.toString()) {
    const locator = selector({
      android: `android=new UiSelector().resourceId("com.monefy.app.lite:id/buttonKeyboard${digit}")`,
    })
    const button = await $(locator)
    await button.click()
  }
}

export const deleteViaKeypad = async (countOfTap) => {
  const locator = selector({
    android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/buttonKeyboardClear")',
  })
  const clearInput = await $(locator)
  for (let i = 0; i < countOfTap; i++) {
    await clearInput.click()
  }
}

export const restartApp = async () => {
  const onboardingPage = new OnboardingScreen()
  await driver.terminateApp('com.monefy.app.lite')
  await driver.pause(1000)
  await driver.activateApp('com.monefy.app.lite')
  await onboardingPage.clickCloseOfferButton()
}
