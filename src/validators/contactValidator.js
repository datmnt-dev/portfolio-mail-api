const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

const normalizeString = (value) =>
  typeof value === "string" ? value.trim().replace(/\r\n/g, "\n") : "";

const createValidationError = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const assertLength = (field, value, min, max) => {
  if (value.length < min || value.length > max) {
    throw createValidationError(
      `${field} must be between ${min} and ${max} characters.`
    );
  }
};

export const validateContactPayload = (body = {}) => {
  const name = normalizeString(body.name);
  const email = normalizeString(body.email).toLowerCase();
  const subject = normalizeString(body.subject);
  const message = normalizeString(body.message);
  const website = normalizeString(body.website);

  if (website) {
    throw createValidationError("Invalid contact request.");
  }

  assertLength("Name", name, 2, 80);

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    throw createValidationError("Email address is invalid.");
  }

  if (subject && subject.length > 120) {
    throw createValidationError("Subject must be 120 characters or less.");
  }

  assertLength("Message", message, 10, 2000);

  return {
    name,
    email,
    subject,
    message,
  };
};
