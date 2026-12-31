// Check Required Field
export const isRequired = (value) => {
  return value.trim() !== "";
};

// Validate Email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate Password
export const validatePassword = (password) => {
  return password.length >= 6;
};

// Validate Mobile Number
export const validateMobile = (mobile) => {
  const mobileRegex = /^[0-9]{10}$/;
  return mobileRegex.test(mobile);
};

// Check Password Match
export const passwordsMatch = (password, confirmPassword) => {
  return password === confirmPassword;
};

// Validate Date Range
export const validateDateRange = (publishDate, expiryDate) => {
  return new Date(expiryDate) >= new Date(publishDate);
};