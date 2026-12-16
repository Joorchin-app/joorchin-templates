export function persianErrorMessage(error, fallback) {
  const message = typeof error?.message === "string" ? error.message.trim() : "";
  return message && /[\u0600-\u06ff]/.test(message) ? message : fallback;
}
