export const APP_NAME = "BUFT Anonymous";
export const MIN_INTERESTS = 3;
export const MAX_MESSAGE_LENGTH = 1000;
export const FRIEND_REQUEST_MIN_MESSAGES = 10;
export const SAVED_CHAT_TTL_MS = 24 * 60 * 60 * 1000;

export const INTERESTS = [
  "Music", "Movies", "Fashion", "Gaming", "Football", "Cricket", "Technology", "Art",
  "Photography", "Books", "Food", "Travel", "Relationships", "University life", "Random conversations",
] as const;
export type Interest = (typeof INTERESTS)[number];

export type Pool = "buft";

export const REPORT_CATEGORIES = [
  { id: "spam", label: "Spam or advertising" },
  { id: "harassment", label: "Harassment or bullying" },
  { id: "hate", label: "Hate speech" },
  { id: "sexual", label: "Sexual or inappropriate content" },
  { id: "underage", label: "Suspected underage user" },
  { id: "scam", label: "Scams or impersonation" },
  { id: "other", label: "Other unsafe behaviour" },
] as const;
export type ReportCategory = (typeof REPORT_CATEGORIES)[number]["id"];
