export function isValidCnpj(cnpj: string): boolean {
  // Remove all non-numeric characters
  const numbers = cnpj.replace(/\D/g, '');

  // Check if it has 14 digits
  if (numbers.length !== 14) return false;

  // Check if all digits are the same (invalid CNPJ)
  if (/^(\d)\1+$/.test(numbers)) return false;

  // Validate the first check digit
  let sum = 0;
  let weight = 5;

  for (let i = 0; i < 12; i++) {
    sum += parseInt(numbers[i]) * weight;
    weight = weight === 2 ? 9 : weight - 1;
  }

  let digit = sum % 11 < 2 ? 0 : 11 - (sum % 11);

  if (digit !== parseInt(numbers[12])) return false;

  // Validate the second check digit
  sum = 0;
  weight = 6;

  for (let i = 0; i < 13; i++) {
    sum += parseInt(numbers[i]) * weight;
    weight = weight === 2 ? 9 : weight - 1;
  }

  digit = sum % 11 < 2 ? 0 : 11 - (sum % 11);

  return digit === parseInt(numbers[13]);
}
