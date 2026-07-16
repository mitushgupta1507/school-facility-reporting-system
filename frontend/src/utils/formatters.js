export const formatCurrency = (
  amount = 0,
  currency = "INR"
) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (number = 0) => {
  return new Intl.NumberFormat("en-IN").format(number);
};

export const formatPercentage = (
  value = 0,
  digits = 0
) => {
  return `${Number(value).toFixed(digits)}%`;
};

export const formatDate = (date) => {
  if (!date) return "-";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

export const formatTime = (date) => {
  if (!date) return "-";

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
};

export const formatDateTime = (date) => {
  if (!date) return "-";

  return `${formatDate(date)} • ${formatTime(date)}`;
};

export const formatStatus = (status = "") => {
  return status
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const formatPriority = (priority = "") => {
  return priority
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const formatFileSize = (bytes = 0) => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;

  const sizes = [
    "Bytes",
    "KB",
    "MB",
    "GB",
    "TB",
  ];

  const i = Math.floor(
    Math.log(bytes) / Math.log(k)
  );

  return `${parseFloat(
    (bytes / Math.pow(k, i)).toFixed(2)
  )} ${sizes[i]}`;
};

export const formatPhone = (phone = "") => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length !== 10) {
    return phone;
  }

  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
};

export const formatName = (name = "") => {
  return name
    .trim()
    .split(" ")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    )
    .join(" ");
};

export default {
  formatCurrency,
  formatNumber,
  formatPercentage,
  formatDate,
  formatTime,
  formatDateTime,
  formatStatus,
  formatPriority,
  formatFileSize,
  formatPhone,
  formatName,
};