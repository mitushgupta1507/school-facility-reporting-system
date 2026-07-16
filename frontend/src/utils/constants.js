export const APP_NAME = "School Facility Reporting Portal";

export const APP_DESCRIPTION =
  "A modern platform for reporting, tracking and managing school infrastructure issues.";

export const USER_ROLES = {
  ADMIN: "admin",
  TEACHER: "teacher",
  PARENT: "parent",
};

export const ISSUE_STATUS = {
  PENDING: "Pending",
  ASSIGNED: "Assigned",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
};

export const ISSUE_PRIORITY = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

export const ISSUE_CATEGORIES = [
  "Electrical",
  "Furniture",
  "Plumbing",
  "Cleaning",
  "Painting",
  "Infrastructure",
  "Water Supply",
  "Classroom",
  "Washroom",
  "Playground",
  "Security",
  "Other",
];

export const DASHBOARD_STATS = [
  {
    title: "Total Issues",
    value: 1248,
    color: "from-indigo-600 to-blue-600",
  },
  {
    title: "Pending",
    value: 86,
    color: "from-amber-500 to-orange-500",
  },
  {
    title: "Resolved",
    value: 1097,
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Workers",
    value: 42,
    color: "from-cyan-500 to-blue-600",
  },
];

export const PRIORITY_OPTIONS = [
  {
    value: "Low",
    label: "Low Priority",
  },
  {
    value: "Medium",
    label: "Medium Priority",
  },
  {
    value: "High",
    label: "High Priority",
  },
];

export const STATUS_OPTIONS = [
  {
    value: "Pending",
    label: "Pending",
  },
  {
    value: "Assigned",
    label: "Assigned",
  },
  {
    value: "In Progress",
    label: "In Progress",
  },
  {
    value: "Resolved",
    label: "Resolved",
  },
];

export const CATEGORY_OPTIONS = ISSUE_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));