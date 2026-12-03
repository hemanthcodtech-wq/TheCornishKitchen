const galleryModules = import.meta.glob('../assets/Gallery/**/*.jpeg', {
  eager: true,
  import: 'default',
})

import mainStorefrontHeroLg from '../assets/images/main-storefront-hero.webp'
import mainBannerHeroLg from '../assets/images/main-banner-hero.webp'

function resolveGallerySrc(relativePath) {
  const key = `../assets/Gallery/${relativePath}`
  return galleryModules[key] || ''
}

export const galleryCategories = [
  'All',
  'Bakery',
  'Breakfast',
  'Sandwiches',
  'Coffee & Drinks',
  'Our Café',
]

export const galleryItems = [
  {
    id: 'gal-main-storefront',
    title: 'The Cornish Kitchen Storefront',
    category: 'Our Café',
    src: mainStorefrontHeroLg,
    alt: 'The Cornish Kitchen storefront with red-and-white verandah at 10–12 Ellen Street, Moonta Bay',
  },
  {
    id: 'gal-main-banner',
    title: 'Home of the Home-Made Cornish Pasty',
    category: 'Our Café',
    src: mainBannerHeroLg,
    alt: 'The Cornish Kitchen — Home of the Home-Made Cornish Pasty banner over the Moonta Bay storefront',
  },
  {
    id: 'gal-real-15',
    title: 'Cornish Pasty, Treats & Cappuccino',
    category: 'Bakery',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.29 AM (3).jpeg'
    ),
    alt: 'Homemade Cornish pasty, sausage roll, custard tart, vanilla slice and cappuccino at The Cornish Kitchen',
  },
  {
    id: 'gal-real-16',
    title: 'Freshly Stocked Bakery Cabinet',
    category: 'Bakery',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.29 AM.jpeg'
    ),
    alt: 'Display cabinet filled with custard tarts, lamingtons, honey logs, vanilla slices and donuts',
  },
  {
    id: 'gal-real-14',
    title: 'Big Breakfast Plate',
    category: 'Breakfast',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.29 AM (2).jpeg'
    ),
    alt: 'Cooked bacon, eggs, grilled tomatoes and buttered toast served on The Cornish Kitchen placemat',
  },
  {
    id: 'gal-real-20',
    title: 'Bacon & Egg Roll',
    category: 'Breakfast',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.26 PM/WhatsApp Image 2026-12-03 at 7.54.53 AM.jpeg'
    ),
    alt: 'Freshly toasted sesame bun stacked with crispy bacon and fried egg',
  },
  {
    id: 'gal-real-21',
    title: 'Freshly Sliced Bacon & Egg Roll',
    category: 'Breakfast',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.26 PM/WhatsApp Image 2026-12-03 at 7.54.54 AM.jpeg'
    ),
    alt: 'Warm bacon and egg roll cut in half showing melted cheese and crispy bacon',
  },
  {
    id: 'gal-real-28',
    title: 'Morning Flat Whites',
    category: 'Coffee & Drinks',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.36 PM/WhatsApp Image 2026-12-03 at 9.22.27 AM (1).jpeg'
    ),
    alt: 'Two freshly poured flat white coffees with heart latte art on a timber table',
  },
  {
    id: 'gal-real-29',
    title: 'Rosetta Latte Art Coffees',
    category: 'Coffee & Drinks',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.36 PM/WhatsApp Image 2026-12-03 at 9.22.27 AM.jpeg'
    ),
    alt: 'Two white ceramic cups of espresso coffee with rosetta latte art',
  },
  {
    id: 'gal-real-11',
    title: 'Freshly Prepared Sandwich Platters',
    category: 'Sandwiches',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.28 AM (1).jpeg'
    ),
    alt: 'Rows of freshly cut assorted sandwiches prepared in bakery trays',
  },
  {
    id: 'gal-real-17',
    title: 'Assorted Café Sandwiches',
    category: 'Sandwiches',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.30 AM (1).jpeg'
    ),
    alt: 'Freshly made ham, cheese, egg and salad sandwiches ready for lunch',
  },
  {
    id: 'gal-real-12',
    title: 'Cornish Pasty with Chips & Salad',
    category: 'Sandwiches',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.28 AM.jpeg'
    ),
    alt: 'Golden baked pasty served with hot chips, fresh garden salad and sauce',
  },
  {
    id: 'gal-real-24',
    title: 'Scrambled Eggs & Bacon on Sourdough',
    category: 'Breakfast',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.33 PM/WhatsApp Image 2026-12-03 at 9.18.53 AM (1).jpeg'
    ),
    alt: 'Fluffy scrambled eggs and crispy bacon on toasted sourdough with a glass of latte',
  },
  {
    id: 'gal-real-25',
    title: 'Avocado & Poached Egg Bruschetta',
    category: 'Breakfast',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.33 PM/WhatsApp Image 2026-12-03 at 9.18.53 AM.jpeg'
    ),
    alt: 'Smashed avocado, diced tomato, poached egg and balsamic glaze on sourdough toast',
  },
  {
    id: 'gal-real-27',
    title: 'Berry French Toast & Bacon',
    category: 'Breakfast',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.33 PM/WhatsApp Image 2026-12-03 at 9.18.54 AM.jpeg'
    ),
    alt: 'French toast dusted with icing sugar, fresh berries, scrambled eggs and crispy bacon',
  },
  {
    id: 'gal-real-26',
    title: 'Hearty Lunch Spread',
    category: 'Sandwiches',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.33 PM/WhatsApp Image 2026-12-03 at 9.18.54 AM (1).jpeg'
    ),
    alt: 'Table spread of freshly prepared lunch plates, chips and salads',
  },
  {
    id: 'gal-real-13',
    title: 'Festive Bakery Cakes & Puddings',
    category: 'Bakery',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.29 AM (1).jpeg'
    ),
    alt: 'Decorated Christmas cakes and festive puddings on a wooden table',
  },
  {
    id: 'gal-real-23',
    title: 'Inside The Cornish Kitchen Dining Room',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.29 PM/WhatsApp Image 2026-12-03 at 9.12.16 AM.jpeg'
    ),
    alt: 'Timber floors, warm dining tables and front windows inside The Cornish Kitchen',
  },
  {
    id: 'gal-real-22',
    title: 'Cosy Café Tables',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.29 PM/WhatsApp Image 2026-12-03 at 9.12.16 AM (1).jpeg'
    ),
    alt: 'Wooden café tables and seating area inside The Cornish Kitchen in Moonta Bay',
  },
  {
    id: 'gal-real-18',
    title: 'Warm Community Atmosphere',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.23 PM/WhatsApp Image 2026-12-03 at 7.54.30 AM.jpeg'
    ),
    alt: 'Local customers enjoying coffee and morning tea together at The Cornish Kitchen',
  },
  {
    id: 'gal-real-2',
    title: 'Moonta Heritage Wall Gallery',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.47 AM (2).jpeg'
    ),
    alt: 'Framed historical photographs of Moonta and Copper Coast heritage on the café wall',
  },
  {
    id: 'gal-real-3',
    title: 'Traditional Cornish Pasty Poster',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.47 AM (3).jpeg'
    ),
    alt: 'Framed vintage Cornish pasty story and heritage print displayed in the café',
  },
  {
    id: 'gal-real-4',
    title: 'A Recipe for Oggie Pasty Print',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.47 AM.jpeg'
    ),
    alt: 'Illustrated Cornish pasty recipe artwork framed on the wall',
  },
  {
    id: 'gal-real-1',
    title: 'Map of Cornwall Keepsake',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.47 AM (1).jpeg'
    ),
    alt: 'Framed decorative map of Cornwall hanging in The Cornish Kitchen',
  },
  {
    id: 'gal-real-5',
    title: 'The Duchy of Cornwall Tapestry',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.48 AM (1).jpeg'
    ),
    alt: 'Traditional Duchy of Cornwall illustrated wall hanging',
  },
  {
    id: 'gal-real-6',
    title: 'Cornwall Heritage Print',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.48 AM (2).jpeg'
    ),
    alt: 'Cornwall coastal landmarks illustrated print displayed inside the café',
  },
  {
    id: 'gal-real-7',
    title: 'Memories of Cornwall Artwork',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.48 AM (3).jpeg'
    ),
    alt: 'Framed Memories of Cornwall print on the bakery wall',
  },
  {
    id: 'gal-real-8',
    title: 'Historical Mining Heritage Photo',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.48 AM.jpeg'
    ),
    alt: 'Framed black-and-white Cornish mining heritage photograph',
  },
  {
    id: 'gal-real-9',
    title: 'The Cornish Kitchen Opening Keepsake',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.49 AM (1).jpeg'
    ),
    alt: 'Commemorative bottle celebrating the opening of The Cornish Kitchen',
  },
  {
    id: 'gal-real-10',
    title: 'Cornish Mine Shaft Wall Sculpture',
    category: 'Our Café',
    src: resolveGallerySrc(
      'WhatsApp Unknown 2026-12-03 at 3.30.19 PM/WhatsApp Image 2026-12-03 at 7.53.49 AM.jpeg'
    ),
    alt: 'Metal wall art depicting a traditional Cornish mine shaft and engine house',
  },
]
