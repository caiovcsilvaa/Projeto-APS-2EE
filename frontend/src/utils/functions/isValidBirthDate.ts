/**
 * Validates if a date string is a valid date in DD/MM/YYYY format
 */
export function isValidDate(dateString: string): boolean {
  const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = dateString.match(regex);

  if (!match) return false;

  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);

  // Check if month is valid
  if (month < 1 || month > 12) return false;

  // Check if day is valid for the given month
  const daysInMonth = new Date(year, month, 0).getDate();
  if (day < 1 || day > daysInMonth) return false;

  // Check if year is reasonable (between 1900 and current year)
  const currentYear = new Date().getFullYear();
  if (year < 1900 || year > currentYear) return false;

  return true;
}
