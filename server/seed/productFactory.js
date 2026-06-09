const COLLECTION_MAP = {
  Women: "Women's Fashion",
  Men: "Men's Fashion",
  Kids: "Kids' Fashion",
};

/** Build a catalog product document (title is the unique key for safe seed). */
export function buildProduct(
  title,
  price,
  collection,
  category,
  image,
  { badge = "", rating = 4.0, reviewCount = 50 } = {}
) {
  const collectionName = COLLECTION_MAP[collection] || collection;
  return {
    title,
    subTitle: title,
    brand: "Shopique",
    collection: collectionName,
    category,
    description: `${title} from Shopique — quality fashion for every occasion.`,
    price,
    images: [image],
    badge,
    rating,
    reviewCount,
    stock: 15,
  };
}
