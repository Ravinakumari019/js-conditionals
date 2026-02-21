/**
 * 🔒 SecureApp Password Checker
 *
 * You're building the signup page for SecureApp, a new productivity tool.
 * The product manager wants a password strength meter that gives users
 * real-time feedback as they type their password.
 *
 * The checker evaluates 5 criteria:
 *   1. At least 8 characters long
 *   2. Contains at least one uppercase letter (A-Z)
 *   3. Contains at least one lowercase letter (a-z)
 *   4. Contains at least one number (0-9)
 *   5. Contains at least one special character (!@#$%^&*()_+-=[]{}|;:,.<>?)
 *
 * Strength levels based on how many criteria are met:
 *   - 0–1 criteria → "weak"
 *   - 2–3 criteria → "medium"
 *   - 4 criteria   → "strong"
 *   - All 5        → "very strong"
 *
 * Rules:
 *   - Empty string → "weak"
 *   - Non-string input → "weak".3
 *
 * @param {string} password - The password to evaluate
 * @returns {string} "weak", "medium", "strong", or "very strong"
 */
export function checkPasswordStrength(password) {
  let flag = 0;
   if (typeof password !== "string" || password.length === 0) {
    return "weak";
  }

  if (password.length >= 8) flag++;

  let hasUpper = false;
  let hasLower = false;
  let hasNumber = false;
  let hasSpecial = false;

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const special = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  for (let ch of password) {
    if (upper.includes(ch)) hasUpper = true;
    else if (lower.includes(ch)) hasLower = true;
    else if (numbers.includes(ch)) hasNumber = true;
    else if (special.includes(ch)) hasSpecial = true;
  }

  if (hasUpper) flag++;
  if (hasLower) flag++;
  if (hasNumber) flag++;
  if (hasSpecial) flag++;

  if (flag <= 1) return "weak";
  if (flag <= 3) return "medium";
  if (flag === 4) return "strong";
  return "very strong";
  

}
