## Introduction
This README file documents the approach and structure I followed for the exploratory testing session of the [Monefy](https://monefy.me/) mobile application.

## Relevant Risks for Monefy Application
For a personal finance tracking app like Monefy, which handles sensitive financial data and is designed for mobile, there are several types of risks to watch out for.
Here’s a categorized overview of the key risks we need to anticipate and test for:
1. Functionality risks: Risks related to incorrect behaviour of the core features.
2. Usability risks: Risks that affect how easily and smoothly users can use the app.
3. Reliability risks: Risks that cause crashes or data loss.
4. Performance risks: Risks that impact the app’s responsiveness and speed.
5. Security risks: Risks of data breach or unauthorized access.
6. Compliance and Privacy risks: Risks related to legal and data privacy standards.
7. Mobile specific risks: Risks due to device/os features or limitations.

## Relevant exploratory testing charters
Since this is a 2 hours time boxed exploratory testing session, I’ve selected only a few test charters that focus on the most likely or high impact risks.
The charters designed to mitigate performance risks were not executed because they need a lot of time for setting up test data. However, they are of high priority and should be prioritized for production release of the application.
Below is an overview of the selected charters and the risks they mitigate.

Platform: iOS

## Functionality

| #  | Charter                                                                                                                                        |
|----|------------------------------------------------------------------------------------------------------------------------------------------------|
| 1  | Explore adding/updating/deleting of income and expenses with different account types to discover incorrect assignments or filtering behaviour. |
| 2  | Explore recurring transactions with various time intervals to discover scheduling issues.                                                      |
| 3  | Explore adding custom categories with available icons to discover issues in customization.                                                     |
| 4  | Explore the budget feature with different category limits to discover incorrect budget enforcement.                                            |
| 5  | Explore export to CSV with a range of transactions to discover data formatting issues.                                                         |
| 6  | Explore backup/restore functionality with different devices to discover data loss issues.                                                      |

## Usability

| # | Charter                                                                                            |
|---|----------------------------------------------------------------------------------------------------|
| 1 | Explore error messages with incorrect input to discover if they are clear to the end user.         |
| 2 | Explore transaction editing/delete flow with back and forth actions to discover navigation issues. |
| 3 | Explore dark mode with different devices to discover contrast and visibility issues.               |
| 4 | Explore app navigation with one-handed use to discover UI ergonomics issues.                       |

## Performance

| #  | Charter                                                                                                               |
|----|-----------------------------------------------------------------------------------------------------------------------|
| 1  | Explore transaction list loading and scrolling behaviour with large datasets to discover lag or sluggish behaviour.   |
| 2  | Explore csv report generation with thousands of entries to discover computation delays or app crash issues.           |
| 3  | Explore backup restore with large data volume to discover bottlenecks during the process.                             |
| 4  | Explore cloud sync under poor network conditions to discover issues related to timeout or data not syncing correctly. |
| 5  | Explore app behavior after long idle session and reactivation to discover any loading issues.                         |

## Reliability

| #  | Charter                                                                                                                    |
|----|----------------------------------------------------------------------------------------------------------------------------|
| 1  | Explore adding transactions during intermittent network changes (airplane mode toggling) to discover loss of transactions. |
| 2  | Explore transaction saving after app crash and relaunch to discover data loss issues.                                      |
| 3  | Explore app usage during incoming calls or notifications to discover how app handles interruptions.                        |
| 4  | Explore app response when restoring backup from different device to discover inconsistencies or missing data.              |

## Security

| #  | Charter                                                                                        |
|----|------------------------------------------------------------------------------------------------|
| 1  | Explore app launch with PIN security to discover issues related to by passing security.        |
| 2  | Explore app response to brute force attempts on PIN entry to discover if user gets locked out. |
| 3  | Explore logs/crash reports to discover if any sensitive data is logged in plain text.          |

## Functional Risk Charters
Here is an overview of the findings associated with the charters related to Functional risks.
1. Explore adding/updating/deleting of income and expenses with different account types to discover incorrect assignments or filtering behaviour.

   **Reason for priority:** Core use case

   **Issues Discovered:** None

   **Observations and Findings:**
   - Balance was successfully added to multiple accounts: cash and payment card.
   - Expenses with various values and categories were immediately added as well. Balance from the appropriate account got deducted as a result.
   - Deleting transactions correctly and immediately removed them from the balance amount and updated the chart on home screen.
   - Tapping on the balance amount shows all the income and expenses associated with the account.
   - The home screen shows a chart showing the correct percentage distribution of the expenses from the related account.
   - Filtering by account showed the correct list of relevant entries with correct date and category grouping.
   - No visual lag noticed during any add/update/delete operations.
   - The Undo option worked reliably for recently added transactions.
   - everything worked in offline mode as well


2. Explore recurring transactions with various time intervals to discover scheduling issues.

    **Reason for priority:** Important use case for users who want to automate their tracking of income and expenses. Errors in this area would not only lead to inaccurate balances but also significantly impact user trust.

    **Issues Discovered:** None

    **Observations and Findings:**
    - Recurring entries showed up correctly.
    - Future recurring transactions with the correct amount and date of execution are shown but greyed out in the transactions list.
    - Recurring expenses scheduled for future dates are already accounted for in the current balance for the selected time period.
    - UI clearly distinguishes between one time and recurring entries.


3.  Explore adding custom categories with available icons to discover issues in customization.

    **Reason for priority:** To make sure duplicate category names don't negatively impact usability, user experience, or cause mis-classification of transactions.

    **Issues Discovered:** None

    **Observations and Findings:**
    - Custom categories for income and expenses were added successfully using the available list of icons in the preference menu. 
    - Custom category icons rendered clearly and consistently across different screens, such as  the home view and the transactions list. 
    - Created category with duplicate name (different icon) and added expense to both. But balance is still calculated correctly and expenses are grouped separately in the transaction list to avoid confusion to the user.
    - Deleting the custom category shows an alert to the user that it will also clear the associated record and it did.


4.  Explore the budget feature with different category limits to discover incorrect budget enforcement.

    **Reason for priority:** Getting accurate insights into overspending is an important factor in users opting for such budgeting/financial tracker app. So it is essential to make sure it works as expected.

    **Issues Discovered:** None

    **Observations and Findings:**
    - The monthly budget amount was set up very easily from the preference menu. 
    - The doughnut chart on home screen is updated to show the expenses as percentage of the set budget amount instead of total income.
    - The balance amount shown is also calculated by subtracting expenses from the set budget amount instead of total income. 
    - Clear visual indication on the doughnut chart and balance amount when expenses exceed the budget amount. 
    - Changing the budget amount is reflected correctly on doughnut chart and balance amount 
    - Switching between months, weeks and days from the filter menu recalculates the budget limit accordingly.


5.  Explore export to CSV with a range of transactions to discover data formatting issues.

    **Reason for priority:** Essential for users who want to back up, analyze, or share their financial data with anyone. It's a high impact feature so it must be reliable.

    **Issues Discovered:** None

    **Observations and Findings:**
    - CSV export successfully generated file with a complete list of transactions containing income and expenses. 
    - All expected fields (e.g., date, account, category, amount, currency, description) were present and correctly populated and formatted with the correct decimal 
    - Exported files opened correctly in both Excel and Google Sheets without formatting issues.


6. Explore backup/restore functionality with different devices to discover data loss issues

   **Reason for priority:** The backup and restore feature is critical for ensuring data security when users switch devices or reinstall the app. Any issues here could result in permanent loss of personal financial records, leading to user frustration and loss of trust. It's a high impact feature so it must be reliable.

   **Issues Discovered:** None

   **Observations and Findings:**
    - Backup files were successfully created on the local device after triggering the manual backup option. 
    - The restore process on a second device (after linking the same drive account) successfully imported all previous transactions, categories, and settings. 
    - No data loss or corruption was observed during the transition between devices.


## Usability Risk Charters
Here is an overview of the findings associated with the charters related to Usability risks.
1. Explore error messages with incorrect input to discover if they are clear to the end user.

   **Reason for priority:** Clear and helpful error messages are essential for good user experience.

   **Issues Discovered:** None

   **Observations and Findings:**
   - Errors were visually distinct, relevant fields highlighted in red, and shown promptly when required fields (e.g., amount, category) were left empty.
   - Invalid inputs in the amount field such as zero, negative values are blocked and the user made aware of it by highlighting the field in red. 
   - The input validation occurred with no noticeable delay. 
   - Validation behaviour remains consistent in other fields. E.g. when name field is left blank when adding new category or account.


2. Explore transaction editing/delete flow with back and forth actions to discover navigation issues 

   **Reason for priority:** Editing or deleting past transactions is a common user action so it needs to be a seamless experience for users.

   **Issues Discovered:** None

   **Observations and Findings:**
    - Editing a transaction (amount, category, account) worked as expected, with changes reflected immediately in balance and charts. 
    - Deleting transactions removed them promptly from the transaction list and adjusted the balance correctly. 
    - Undo for recent transactions worked without error and delay. 
    - UI transitions were smooth, with no unusual behaviour during navigation.

3. Explore dark mode with different devices to discover contrast and visibility issues

   **Reason for priority:** Dark mode is a widely used feature, especially for users who operate mobile devices at night or in low-light environments.

   **Issues Discovered:** None

   **Observations and Findings:**
    - Dark mode was applied consistently across all screens.
    - Text, icons, and UI elements maintained good contrast levels, ensuring readability. 
    - No broken layouts were observed due to the dark mode theme. 
    - Charts, and colored icons of categories remained clearly visible. 
    - I had to restart the app to switch the dark/light mode but there was no data loss.

4. Explore app navigation with one-handed use to discover UI ergonomics issues

   **Reason for priority:** Testing for one-handed ergonomics ensures the app is easy and comfortable to use.

   **Issues Discovered:** None

   **Observations and Findings:**
     - Core navigation elements were reachable with one hand on my device without overreaching for them.
     - Scrolling through the transaction list or selecting categories did not require awkward hand movements. 
     - No accidental taps or missed touches were observed during single-hand use.

    
## Performance Risk Charters
Since this is a short, time boxed exploratory testing session, I didn’t run the performance related charters because they require more time to prepare test data. 
However, these tests are still a high priority and must be prioritized before production release.


## Reliability Risk Charters
Here is an overview of the findings associated with the charters related to reliability risks.
1. Explore adding transactions during intermittent network changes (airplane mode toggling) to discover loss of transactions.

    **Reason for priority:** Mobile users often encounter unstable or changing network conditions, or going offline temporarily. 
    It’s important to ensure that transactions added during such periods are not lost or duplicated, and that they sync correctly once the network is restored.

    **Issues Discovered:** None

    **Observations and Findings:**
     - Transactions added while being offline (airplane mode enabled) were saved locally without any error.
     - After reconnecting to the network and triggering a manual sync, all offline transactions were successfully synced to the linked drive account.
     - No conflicts were observed during or after the reconnection.
     - Toggling airplane mode on and off multiple times did not interrupt the transaction entry flow.
     - The app did not prompt or warn the user about being offline while adding transactions, which kept the user experience smooth.

2. Explore app response when restoring backup from different device to discover inconsistencies or missing data.

   **Reason for priority:** Users often switch devices or reinstall apps, and rely on the backup/restore feature to retain their data.
     If the restore process leads to missing transactions, it can significantly affect user trust and app credibility.

   **Issues Discovered:** None

   **Observations and Findings:**
      - Backup created on one device was successfully restored on the another device using the same linked drive account. 
      - All transaction data, custom categories, account balances, and budget configurations were restored accurately.
      - There were no crashes, or issues after restore.


## Security Risk Charters
Here is an overview of the findings associated with the charters related to security risks.
1. Explore app launch with PIN security to discover issues related to bypassing security.

    **Reason for priority:** Verifying that the PIN lock is applied consistently and cannot be bypassed is essential to maintain user trust and data privacy

    **Issues Discovered:** None

    **Observations and Findings:** 
      - When enabled, the app required the PIN immediately upon screen lock or sending app to background
      - Even after numerous incorrect attempts, the app did not lock me out
      - After successful authentication, users are taken directly to the home screen with no delays or visible transition issues.


2. Explore logs/crash reports to discover if any sensitive data is logged in plain text
   Since this is a short exploratory testing session, I didn’t run this charter because checking logs takes more time. 
   To do it properly, I would need to connect the iPhone via usb to a Mac, open the Console app and select my device from the list, and filter logs by the app name while using the app.


## Summary
Based on the results of this exploratory testing session, the Monefy iOS app shows strong functional stability, great usability, and reliable core workflows. 
While performance and security aspects still need separate focused validation, the app is well tested in critical areas and is very intuitive to use.
