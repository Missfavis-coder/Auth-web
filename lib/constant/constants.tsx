export function maskEmail(email: string) {
    const [localPart, domain] = email.split("@");
    if (localPart.length <= 2) {
      return localPart[0] + "*****@" + domain; 
    }
    // Show first 2 chars + last 2 chars, mask the middle
    const start = localPart.slice(0, 2);
    const end = localPart.slice(-2);
    return `${start}*****${end}@${domain}`;
  }


export function validatePassword(password: string): string | null {
    if (password.length < 8) return "Password must be at least 8 characters long.";
    if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter.";
    if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter.";
    if (!/\d/.test(password)) return "Password must contain at least one number.";
    if (!/[@$!%*?&]/.test(password)) return "Password must contain at least one special character.";
    return null; // ✅ valid
  }


  