export function isValidCpf(cpf: string): boolean {
  // Remove all non-numeric characters
  const numbers = cpf.replace(/\D/g, '');

  // Check if it has 11 digits
  if (numbers.length !== 11) return false;

  // Check if all digits are the same (invalid CPF)
  if (/^(\d)\1+$/.test(numbers)) return false;

  // Validate the first check digit
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(numbers[i]) * (10 - i);
  }

  let digit = sum % 11 < 2 ? 0 : 11 - (sum % 11);

  if (digit !== parseInt(numbers[9])) return false;

  // Validate the second check digit
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(numbers[i]) * (11 - i);
  }

  digit = sum % 11 < 2 ? 0 : 11 - (sum % 11);

  return digit === parseInt(numbers[10]);
}
