// Whole cents, because decimal money is not exact in floating point.
export const toCents = (price: string) => {
  // Number("") is 0, so blank prices would look valid.
  if (!/^\$\d+(?:\.\d+)?$/u.test(price)) {
    throw new Error(`Not a price: "${price}"`);
  }
  return Math.round(Number(price.slice(1)) * 100);
};
