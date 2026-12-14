export function isInstitutionalEmail(email) {
  if (!email) return false;
  const trimmed = email.trim().toLowerCase();
  return /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/.test(trimmed);
}