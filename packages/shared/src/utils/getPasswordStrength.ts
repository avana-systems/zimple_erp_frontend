/** Rough password strength score from 0 (empty/weak) to 4 (strong). */
export function getPasswordStrength(password: string, minLength: number): number {
  let score = 0;
  if (password.length >= minLength) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}
