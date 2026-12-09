// Real photography from Urban Finds bazaars. Files live in /public/images/bazaar/.

export interface BazaarPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const L = { width: 1600, height: 1066 };
const P = { width: 1066, height: 1600 };

const photo = (n: number, alt: string, size: { width: number; height: number }): BazaarPhoto => ({
  src: `/images/bazaar/bazaar-${String(n).padStart(2, '0')}.jpg`,
  alt,
  ...size,
});

export const BAZAAR_PHOTOS: BazaarPhoto[] = [
  photo(18, 'A busy bazaar atrium with hand-shaped clay pots and shoppers browsing stalls', L),
  photo(1, 'Visitors smiling at a stall of locally packaged coffee', L),
  photo(4, 'A shopper examines a hand-carved wooden figure at a woodcraft stall', L),
  photo(2, 'A couple looks over boxed goods with the maker', P),
  photo(6, 'Laughter at a stall of colourful printed textiles', L),
  photo(14, 'Shoppers sampling cold-pressed natural oils', L),
  photo(10, 'A leather maker shows a handmade bag to a shopper', L),
  photo(9, 'Handwoven garments and leather bags draw a crowd', L),
  photo(8, 'Visitors carrying a woven basket through the market', P),
  photo(13, 'Spices, incense burners and hand-turned wooden bowls', L),
  photo(12, 'Browsing handmade earrings and resin keychains', L),
  photo(5, 'Visitors listen as a maker explains natural butters', L),
  photo(11, 'A family tries a jersey for size at a clothing stall', L),
  photo(17, 'Shoppers browse handwoven blankets and beaded accessories', L),
  photo(19, 'Picking out natural skincare at a beauty table', P),
  photo(7, 'A shopper leans in to admire printed cloth', L),
  photo(16, 'A crowd gathers around a cosmetics table', L),
  photo(3, 'Shoppers moving between textile and lingerie stalls', P),
  photo(15, 'Friends queue at a busy beauty stall', L),
  photo(20, 'A shopper checks her phone beside handwoven table runners', P),
];

export const bazaarPhoto = (n: number) =>
  `/images/bazaar/bazaar-${String(n).padStart(2, '0')}.jpg`;
