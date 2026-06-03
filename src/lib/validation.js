export const validation = {
  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Password validation
  isValidPassword: (password) => {
    return password && password.length >= 8;
  },

  // Check if field is required but empty
  isRequired: (value) => {
    if (typeof value === 'string') {
      return value.trim().length > 0;
    }
    return value !== null && value !== undefined && value !== '';
  },

  // Number validation
  isValidNumber: (value, min = 0) => {
    const num = Number(value);
    return !isNaN(num) && num >= min;
  },

  // URL validation
  isValidUrl: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  // Validate form data
  validateForm: (formData, rules) => {
    const errors = {};

    Object.keys(rules).forEach((field) => {
      const fieldRules = rules[field];
      const value = formData[field];

      if (fieldRules.required && !validation.isRequired(value)) {
        errors[field] = `${field} is required`;
      }

      if (
        fieldRules.email &&
        value &&
        !validation.isValidEmail(value)
      ) {
        errors[field] = 'Please enter a valid email address';
      }

      if (
        fieldRules.minLength &&
        value &&
        value.length < fieldRules.minLength
      ) {
        errors[field] = `Minimum ${fieldRules.minLength} characters required`;
      }

      if (
        fieldRules.maxLength &&
        value &&
        value.length > fieldRules.maxLength
      ) {
        errors[field] = `Maximum ${fieldRules.maxLength} characters allowed`;
      }

      if (fieldRules.min !== undefined && value && !validation.isValidNumber(value, fieldRules.min)) {
        errors[field] = `Must be at least ${fieldRules.min}`;
      }

      if (fieldRules.max !== undefined && value && Number(value) > fieldRules.max) {
        errors[field] = `Cannot exceed ${fieldRules.max}`;
      }

      if (fieldRules.custom && !fieldRules.custom(value)) {
        errors[field] = fieldRules.customMessage || 'This field is invalid';
      }
    });

    return errors;
  },

  // Sanitize form data
  sanitizeForm: (formData) => {
    const sanitized = {};
    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      if (typeof value === 'string') {
        sanitized[key] = value.trim();
      } else {
        sanitized[key] = value;
      }
    });
    return sanitized;
  },

  // Format price
  formatPrice: (price) => {
    return Number(price).toFixed(2);
  },

  // Format date
  formatDate: (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },
};
