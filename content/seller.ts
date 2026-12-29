/**
 * Who sells Tingle Plus. The pages /terms and /refunds use these values.
 * The name must match the seller's ID and Paddle account exactly.
 * While the name or the address is empty, the site does not build with a "stage" other than "off" in content/plus.json.
 */
export const seller = {
  name: "",
  address: "",
  country: "Vietnam",
  email: "smile@tingle.digital",
  updated: "29 December 2026",
};
export const sellerReady = Boolean(seller.name && seller.address);
