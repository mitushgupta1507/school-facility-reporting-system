export const validateEmail = (email = "") => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email.trim());
};

export const validatePassword = (password = "") => {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password)
  );
};

export const validatePhone = (phone = "") => {
  return /^[6-9]\d{9}$/.test(phone);
};

export const validateName = (name = "") => {
  return name.trim().length >= 3;
};

export const validateSchoolId = (id = "") => {
  return id.trim().length >= 4;
};

export const validateRequired = (value) => {
  if (value === null || value === undefined) return false;

  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  return true;
};

export const validateIssueTitle = (title = "") => {
  return title.trim().length >= 5;
};

export const validateDescription = (
  description = ""
) => {
  return description.trim().length >= 20;
};

export const validateImages = (
  images = [],
  maxImages = 5
) => {
  return images.length <= maxImages;
};

export const validateForm = (data) => {
  const errors = {};

  if (!validateName(data.name || "")) {
    errors.name =
      "Please enter a valid full name.";
  }

  if (!validateEmail(data.email || "")) {
    errors.email =
      "Please enter a valid email address.";
  }

  if (
    data.password !== undefined &&
    !validatePassword(data.password)
  ) {
    errors.password =
      "Password must contain at least 8 characters, one uppercase letter, one lowercase letter and one number.";
  }

  if (
    data.phone &&
    !validatePhone(data.phone)
  ) {
    errors.phone =
      "Please enter a valid phone number.";
  }

  if (
    data.schoolId &&
    !validateSchoolId(data.schoolId)
  ) {
    errors.schoolId =
      "Invalid School ID.";
  }

  if (
    data.title &&
    !validateIssueTitle(data.title)
  ) {
    errors.title =
      "Issue title should contain at least 5 characters.";
  }

  if (
    data.description &&
    !validateDescription(data.description)
  ) {
    errors.description =
      "Description should contain at least 20 characters.";
  }

  if (
    data.images &&
    !validateImages(data.images)
  ) {
    errors.images =
      "Maximum 5 images are allowed.";
  }

  return {
    isValid:
      Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
  validateSchoolId,
  validateRequired,
  validateIssueTitle,
  validateDescription,
  validateImages,
  validateForm,
};