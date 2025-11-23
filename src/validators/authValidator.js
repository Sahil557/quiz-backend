export const validateRegisterPayload = ({ name, email, password, role }) => {
  if (!name || typeof name !== "string" || name.trim() === "") {
    return "Name is required";
  }

  if (!email || typeof email !== "string" || email.trim() === "") {
    return "Email is required";
  }

  // Simple regex for email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Invalid email address";
  }

  if (!password || typeof password !== "string" || password.trim() === "") {
    return "Password is required";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }

  return null; // payload is valid
};

