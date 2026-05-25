export function resolveDimension(value: number | string | undefined) {
  if (value == null) {
    return undefined;
  }

  return typeof value === 'number' ? `${value}px` : value;
}
