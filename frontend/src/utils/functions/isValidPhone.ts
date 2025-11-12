/**
 * Checks if the phone number is a valid Brazilian cellphone in the format: (DD) 9XXXX-XXXX
 * Example: (12) 91234-5678
 */
export function isValidPhone(phone: string): boolean {
  // Remove all non-numeric characters
  const numbers = phone.replace(/\D/g, '');

  // Must have 11 digits (area code + 9-digit number)
  if (numbers.length !== 11) return false;

  // Area code (DDD) must be between 11 and 99
  const ddd = parseInt(numbers.substring(0, 2));
  if (ddd < 11 || ddd > 99) return false;

  // The first digit of the phone number must be 9 (cellphone)
  if (numbers[2] !== '9') return false;

  return true;
}
