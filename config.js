// Family Budget — your settings.
// This is the ONLY file you need to edit. App updates never touch it.

window.BUDGET_CONFIG = {

  // Paste your Apps Script web app URL here. It must end in /exec
  // (Apps Script editor > Deploy > Manage deployments > copy the Web app URL)
  API_URL: 'PASTE_YOUR_EXEC_URL_HERE',

  // Names shown on the Who buttons. Must match the Budgets tab in your sheet.
  PEOPLE: ['Tim', 'Denice'],

  // Categories shown on the Category buttons.
  // Food/Household is a shared pot; Allowance is tracked per person.
  CATEGORIES: ['Food/Household', 'Allowance']
};
