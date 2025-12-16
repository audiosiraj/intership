const validator = require('validator');

const validateRegisterInput = (data) => {
  let errors = {};

  // Convert empty fields to empty strings
  data.name = !data.name ? '' : data.name;
  data.email = !data.email ? '' : data.email;
  data.password = !data.password ? '' : data.password;

  // Name checks
  if (validator.isEmpty(data.name)) {
    errors.name = 'Name field is required';
  }

  // Email checks
  if (validator.isEmpty(data.email)) {
    errors.email = 'Email field is required';
  } else if (!validator.isEmail(data.email)) {
    errors.email = 'Email is invalid';
  }

  // Password checks
  if (validator.isEmpty(data.password)) {
    errors.password = 'Password field is required';
  }

  if (!validator.isLength(data.password, { min: 6, max: 30 })) {
    errors.password = 'Password must be at least 6 characters';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

const validateLoginInput = (data) => {
  let errors = {};

  // Convert empty fields to empty strings
  data.email = !data.email ? '' : data.email;
  data.password = !data.password ? '' : data.password;

  // Email checks
  if (validator.isEmpty(data.email)) {
    errors.email = 'Email field is required';
  } else if (!validator.isEmail(data.email)) {
    errors.email = 'Email is invalid';
  }

  // Password checks
  if (validator.isEmpty(data.password)) {
    errors.password = 'Password field is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

const validateTaskInput = (data) => {
  let errors = {};

  // Convert empty fields to empty strings
  data.title = !data.title ? '' : data.title;
  data.description = !data.description ? '' : data.description;

  // Title checks
  if (validator.isEmpty(data.title)) {
    errors.title = 'Title field is required';
  }

  // Description checks
  if (validator.isEmpty(data.description)) {
    errors.description = 'Description field is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

module.exports = {
  validateRegisterInput,
  validateLoginInput,
  validateTaskInput
};