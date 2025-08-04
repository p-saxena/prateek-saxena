import { selector } from '../util/selectors.js'

class OnboardingScreen {
  get onboardingHeaderTextFirstScreen() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/textViewHeader")',
    }))
  }

  get getStartedButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/buttonContinue")',
    }))
  }

  get onboardingHeaderTextSecondScreen() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/textViewHeader")',
    }))
  }

  get amazingButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/buttonContinue")',
    }))
  }

  get onboardingHeaderTextThirdScreen() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/textViewHeader")',
    }))
  }

  get iAmReadyButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/buttonContinue")',
    }))
  }

  get offerHeaderText() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/textViewTitle")',
    }))
  }

  get closeOfferButton() {
    return $(selector({
      android: 'android=new UiSelector().resourceId("com.monefy.app.lite:id/buttonClose")',
    }))
  }

  async clickGetStartedButton() {
    await this.getStartedButton.click()
  }

  async clickAmazingButton() {
    await this.amazingButton.click()
  }

  async clickIamReadyButton() {
    await this.iAmReadyButton.click()
  }

  async clickCloseOfferButton() {
    await this.closeOfferButton.click()
  }

  async skipOnboardingIfPresent() {
    if (await this.getStartedButton.waitForDisplayed()) {
      await this.clickGetStartedButton()
      await this.clickAmazingButton()
      await this.clickIamReadyButton()
      if (await this.closeOfferButton.isDisplayed()) {
        await this.clickCloseOfferButton()
      }
    }
  }
}

export default OnboardingScreen
