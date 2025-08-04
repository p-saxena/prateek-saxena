// Dynamically chosen selectors based on OS
export const selector = (platformSelectors) => {
  if (driver.isAndroid) return platformSelectors.android
  if (driver.isIOS) return platformSelectors.ios
  throw new Error('Unsupported platform')
}
