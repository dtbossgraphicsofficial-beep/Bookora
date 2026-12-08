export function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function checked(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

export function numberValue(formData: FormData, key: string) {
  const value = text(formData, key);
  return value === "" ? Number.NaN : Number(value);
}
