export function isPlaceholder(value: string): boolean {
  return value.includes('[PLACEHOLDER');
}

export function mailtoHref(email: string): string | undefined {
  if (!email || isPlaceholder(email)) {
    return undefined;
  }
  return `mailto:${email}`;
}

/** Format a tel: link; assumes 10-digit Indian mobile when digits-only length is 10. */
export function telHref(phone: string): string | undefined {
  if (!phone || isPlaceholder(phone)) {
    return undefined;
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) {
    return `tel:+91${digits}`;
  }
  if (digits.length > 0) {
    return `tel:+${digits}`;
  }
  return undefined;
}