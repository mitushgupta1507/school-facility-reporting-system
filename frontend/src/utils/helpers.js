export const capitalize = (text = "") => {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const truncateText = (text = "", maxLength = 100) => {
  if (!text) return "";

  return text.length > maxLength
    ? `${text.substring(0, maxLength)}...`
    : text;
};

export const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatTime = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatDateTime = (date) => {
  if (!date) return "";

  return `${formatDate(date)} ${formatTime(date)}`;
};

export const getInitials = (name = "") => {
  return name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
};

export const generateIssueId = () => {
  const random = Math.floor(1000 + Math.random() * 9000);

  return `ISS-${random}`;
};

export const getStatusColor = (status) => {
  switch (status) {
    case "Resolved":
      return "emerald";

    case "Assigned":
      return "blue";

    case "In Progress":
      return "amber";

    case "Pending":
      return "red";

    default:
      return "slate";
  }
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case "High":
      return "red";

    case "Medium":
      return "amber";

    case "Low":
      return "emerald";

    default:
      return "slate";
  }
};

export const debounce = (callback, delay = 500) => {
  let timer;

  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
};

export const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const randomNumber = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;

  if (typeof value === "string") return value.trim() === "";

  if (Array.isArray(value)) return value.length === 0;

  if (typeof value === "object")
    return Object.keys(value).length === 0;

  return false;
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};