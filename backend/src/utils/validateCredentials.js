const MIN_PASSWORD = 10;
const MAX_PASSWORD = 128;

// Returns the cleaned email, the password and one message for each invalid field.
export function validateCredentials(body) {
  const { email, password } = body ?? {};
  const errors = {};

  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    errors.email = "Enter a valid email address";
  }

  if (typeof password !== "string" || password.length < MIN_PASSWORD) {
    errors.password = `Password must be at least ${MIN_PASSWORD} characters`;
  } else if (password.length > MAX_PASSWORD) {
    errors.password = `Password must be ${MAX_PASSWORD} characters or less`;
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    data: { email: cleanEmail, password },
  };
}
