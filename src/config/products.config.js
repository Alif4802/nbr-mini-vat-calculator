// src/config/products.config.js
//
// Natural language keyword mapping for Bangladeshi SME and F-Commerce products/services.
// Maps user search queries (e.g. "Kacchi", "Web Design", "Shirt") directly to NBR VAT sectors.

export const PRODUCT_MAPPINGS = [
  {
    name: 'Kacchi, Biryani & Restaurant Catering',
    sectorId: 'restaurant',
    keywords: [
      'biryani',
      'kacchi',
      'cafe',
      'coffee',
      'restaurant',
      'food',
      'catering',
      'fast food',
      'burger',
      'pizza',
      'bakery',
      'tea',
      'dine',
    ],
    samplePrice: 350,
  },
  {
    name: 'Software, Web Development & IT Services',
    sectorId: 'it_ites',
    keywords: [
      'software',
      'web design',
      'web dev',
      'app',
      'freelance',
      'hosting',
      'domain',
      'saas',
      'programming',
      'graphic design',
      'digital marketing',
      'seo',
      'it service',
    ],
    samplePrice: 15000,
  },
  {
    name: 'Clothing, Shirts & Retail Goods',
    sectorId: 'trading_wholesale',
    keywords: [
      'shirt',
      'leather bag',
      'clothing',
      'dress',
      'shoes',
      'retail',
      'wholesale',
      'fabric',
      'saree',
      'jeans',
      't-shirt',
      'panjabi',
      'boutique',
    ],
    samplePrice: 1200,
  },
  {
    name: 'F-Commerce, Delivery & Marketplace Services',
    sectorId: 'ecommerce_fcommerce',
    keywords: [
      'courier',
      'rider',
      'online shop',
      'delivery',
      'facebook page',
      'marketplace',
      'fcommerce',
      'parcel',
      'reseller',
      'shipping',
    ],
    samplePrice: 100,
  },
  {
    name: 'General / Standard Goods & Services',
    sectorId: 'standard',
    keywords: [
      'consulting',
      'electronics',
      'furniture',
      'hardware',
      'repair',
      'audit',
      'legal',
      'standard',
      'machinery',
    ],
    samplePrice: 5000,
  },
];

/**
 * Searches product mappings against a natural language query.
 * @param {string} query
 * @returns {Array<{name: string, sectorId: string, matchedKeyword?: string, samplePrice: number}>}
 */
export function searchProducts(query) {
  if (!query || typeof query !== 'string') return [];
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const results = [];

  for (const item of PRODUCT_MAPPINGS) {
    const nameMatch = item.name.toLowerCase().includes(q);
    const matchedKw = item.keywords.find((kw) => kw.toLowerCase().includes(q) || q.includes(kw.toLowerCase()));

    if (nameMatch || matchedKw) {
      results.push({
        name: item.name,
        sectorId: item.sectorId,
        matchedKeyword: matchedKw || q,
        samplePrice: item.samplePrice,
      });
    }
  }

  return results;
}

/**
 * Direct lookup to find the best matching sector ID for a product string.
 * @param {string} query
 * @returns {string|null}
 */
export function matchProductToSector(query) {
  const matches = searchProducts(query);
  return matches.length > 0 ? matches[0].sectorId : null;
}
