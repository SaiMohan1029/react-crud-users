export const isValidPhone = (value: string) => /^[0-9]{10}$/.test(value.trim());
