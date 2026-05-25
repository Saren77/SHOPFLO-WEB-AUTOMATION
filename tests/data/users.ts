export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
} as const;

export const ERRORS = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  unauthorizedInventory:
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
} as const;

export const PRODUCTS = {
  backpack: { name: 'Sauce Labs Backpack', price: '$29.99' },
  onesie: { name: 'Sauce Labs Onesie', price: '$7.99' },
} as const;

export const CHECKOUT_INFO = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '560001',
} as const;
