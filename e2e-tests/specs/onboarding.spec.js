import OnboardingScreen from '../screens/onboarding.screen.js'
import HomeScreen from '../screens/home.screen.js'

describe('Onboarding screen: ', () => {
  it('should show user the first Screen of onboarding screen ',async ()=> {
    const onboardingScreen = new OnboardingScreen()
    await expect(onboardingScreen.onboardingHeaderTextFirstScreen).toBeDisplayed()
    await expect(onboardingScreen.onboardingHeaderTextFirstScreen).toHaveText('Say hi to your new finance tracker')
  })
  it('should let user navigate to the second Screen of onboarding screen ',async ()=> {
    const onboardingScreen = new OnboardingScreen()
    await onboardingScreen.clickGetStartedButton()
    await expect(onboardingScreen.onboardingHeaderTextSecondScreen).toBeDisplayed()
    await expect(onboardingScreen.onboardingHeaderTextSecondScreen).toHaveText('Control your spend and start saving')
  })
  it('should let user navigate to the third Screen of onboarding screen ',async ()=> {
    const onboardingScreen = new OnboardingScreen()
    await onboardingScreen.clickAmazingButton()
    await expect(onboardingScreen.onboardingHeaderTextThirdScreen).toBeDisplayed()
    await expect(onboardingScreen.onboardingHeaderTextThirdScreen).toHaveText('Together we’ll reach your financial goals')
  })
  it('should let user navigate to the offer Screen ',async ()=> {
    const onboardingScreen = new OnboardingScreen()
    await onboardingScreen.clickIamReadyButton()
    await expect(onboardingScreen.offerHeaderText).toBeDisplayed()
    await expect(onboardingScreen.offerHeaderText).toHaveText('Claim your one-time welcome offer')
  })
  it('should let user navigate to the home screen ',async ()=> {
    const onboardingScreen = new OnboardingScreen()
    const homeScreen = new HomeScreen()
    await onboardingScreen.clickCloseOfferButton()
    await expect(homeScreen.expenseButton).toBeDisplayed()
    await expect(homeScreen.incomeButton).toBeDisplayed()
  })
})
