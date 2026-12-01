/** `?poem=3` / `?track=2` → 3 / 2. Anything that is not a positive integer → null. */
export const parseId = (value: string | string[] | undefined): number | null => {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return id > 0 ? id : null;
};
