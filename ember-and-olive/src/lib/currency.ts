const pkr = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
});

/** 1200 → "PKR 1,200" */
export const formatPKR = (amount: number) => pkr.format(amount);
