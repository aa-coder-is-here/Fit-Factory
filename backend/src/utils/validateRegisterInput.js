const validateRegisterInput = (body) => {
  const requiredFields = [
    'name', 'primaryGoal', 'secondaryGoal', 'reasonToJoin', 'resultWant',
    'activityLevel', 'gender', 'dob', 'country', 'height', 'weight',
    'weeklyGoal', 'email', 'password', 'username',
  ];
  const missingFields = requiredFields.filter((field) => !body[field]);
  const errors = [];

  if (missingFields.length > 0) {
    errors.push('All fields are required');
  }

  if (body.password && body.password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (body.email && !emailRegex.test(body.email)) {
    errors.push('Invalid email format');
  }

  return {
    isValid: errors.length === 0 && missingFields.length === 0,
    errors,
    missingFields,
  };
};

export default validateRegisterInput; 