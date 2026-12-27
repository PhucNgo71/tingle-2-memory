/**
 * Who sells Tingle Plus. The legal pages use these values.
 * Fill in all of them before selling. Until then the pages show the blanks, tell search engines to stay away,
 * and are not linked from the homepage. The name must match the seller's ID and payment account exactly.
 */
export const seller = {
  name: "",
  address: "",
  country: "Vietnam",
  email: "smile@tingle.digital",
  /** One payment, not a subscription. Shown on the homepage and in the terms. */
  price: "3.99 USD",
  updated: "27 December 2026",
};

export const sellerReady = Boolean(seller.name && seller.address && seller.email && seller.price);
