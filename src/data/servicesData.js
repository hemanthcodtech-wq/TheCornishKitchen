export const servicesData = [
  {
    slug: 'bakery-products',
    number: '01',
    title: 'Bakery Products',
    shortDescription:
      'Enjoy delicious pies, sausage rolls, pasties and traditional savoury bakery favourites.',
    heroIntro:
      'Golden flaky pastry, rich savoury fillings and traditional bakery charm—prepared for locals, families and Copper Coast visitors every day.',
    imageKey: 'cornishPasty',
    secondaryImageKey: 'meatPie',
    menuLink: '/menu/bakery',
    ctaLabel: 'View Bakery Menu',
    highlights: [
      'Traditional Cornish, Vegetable and Meat & Vegetable Pasties',
      'Golden Meat Pies including Steak, Steak & Mushroom, Steak & Cheese and Chicken',
      'Flaky Traditional and Cheese Sausage Rolls',
      'Made to enjoy warm in our café or packed neatly for takeaway',
    ],
    relatedCategories: [
      { label: 'Pies', to: '/menu?category=Pies' },
      { label: 'Sausage Rolls', to: '/menu?category=Sausage Rolls' },
      { label: 'Pasties', to: '/menu?category=Pasties' },
      { label: 'All Bakery Products', to: '/menu/bakery' },
    ],
    faqs: [
      {
        question: 'Which pasties and pies are on your menu?',
        answer:
          'Our demonstration menu includes Traditional Cornish, Vegetable, and Meat & Vegetable Pasties alongside Traditional Meat, Steak, Steak & Mushroom, Steak & Cheese, and Chicken Pies. Please call to confirm daily counter availability.',
      },
      {
        question: 'Can I call ahead to check if pies or pasties are available?',
        answer:
          'Yes, give us a call on +61 8 8825 1547 and our team will let you know what is fresh in the warmer.',
      },
    ],
  },
  {
    slug: 'cafe-breakfast',
    number: '02',
    title: 'Café & Breakfast',
    shortDescription:
      'Relax with freshly prepared breakfast options, sandwiches, quality coffee and welcoming café service.',
    heroIntro:
      'Start your morning in Moonta Bay with hearty breakfast plates, warm breakfast rolls and a freshly poured cup of coffee in a relaxed country-town atmosphere.',
    imageKey: 'breakfastSpread',
    secondaryImageKey: 'cafeInterior',
    menuLink: '/menu/breakfast',
    ctaLabel: 'View Breakfast Menu',
    highlights: [
      'Freshly prepared Bacon & Eggs and Big Breakfast options',
      'Quick Bacon & Egg Rolls and Toasted Breakfast Sandwiches',
      'Quality espresso coffee, hot chocolate and tea served hot',
      'A friendly, welcoming stop for locals and travellers alike',
    ],
    relatedCategories: [
      { label: 'Breakfast Menu', to: '/menu/breakfast' },
      { label: 'Coffee & Drinks', to: '/menu/drinks' },
      { label: 'Full Menu', to: '/menu' },
    ],
    faqs: [
      {
        question: 'Can I enjoy breakfast and coffee seated inside the café?',
        answer:
          'Yes, you are welcome to sit back and enjoy your breakfast and coffee in our café or grab a quick roll and coffee to take away.',
      },
      {
        question: 'What coffee options do you serve?',
        answer:
          'We prepare Cappuccino, Flat White, Latte, Long Black, Espresso, Mocha, Hot Chocolate and Tea, plus Iced Coffee and Iced Chocolate.',
      },
    ],
  },
  {
    slug: 'sandwiches-lunch',
    number: '03',
    title: 'Sandwiches & Lunch',
    shortDescription:
      'Discover satisfying sandwiches and freshly prepared lunch options.',
    heroIntro:
      'Whether you are taking a well-earned work break or stopping through Moonta Bay at midday, our fresh sandwiches and hot toasted options hit the spot.',
    imageKey: 'sandwichesLunch',
    secondaryImageKey: 'bakedTreats',
    menuLink: '/menu/lunch',
    ctaLabel: 'Explore Lunch Menu',
    highlights: [
      'Classic Chicken Salad, Ham & Cheese, Egg & Lettuce and Fresh Salad Sandwiches',
      'Warm, golden Toasted Sandwiches made fresh',
      'Hearty bakery pies, pasties and sausage rolls for a hot lunch',
      'Ideal for both relaxed café dining and convenient takeaway',
    ],
    relatedCategories: [
      { label: 'Sandwiches & Lunch', to: '/menu/lunch' },
      { label: 'Pies & Pasties', to: '/menu/bakery' },
      { label: 'Cold Beverages', to: '/menu?category=Cold Beverages' },
    ],
    faqs: [
      {
        question: 'Are sandwiches available both fresh and toasted?',
        answer:
          'Yes, we offer fresh sandwiches such as Chicken Salad, Egg & Lettuce and Fresh Salad, as well as Toasted Sandwiches and classics like Ham & Cheese.',
      },
      {
        question: 'Can I ask about dietary or ingredient preferences?',
        answer:
          'Please speak with our friendly team when ordering or call ahead on +61 8 8825 1547 so we can check ingredients for you.',
      },
    ],
  },
  {
    slug: 'takeaway-food-beverages',
    number: '04',
    title: 'Takeaway Food & Beverages',
    shortDescription:
      'Grab your favourite bakery products, meals, coffee and refreshing drinks to enjoy on the go.',
    heroIntro:
      'Heading to the beach, driving the Copper Coast or swinging by before work? Call ahead to enquire about availability or drop into 10–12 Ellen Street.',
    imageKey: 'icedBeverages',
    secondaryImageKey: 'heroBakery',
    menuLink: '/takeaway',
    ctaLabel: 'Call to Order',
    highlights: [
      'Easy phone-based takeaway enquiries on +61 8 8825 1547',
      'Full range of pies, pasties, sausage rolls, breakfast and sandwiches',
      'Barista-made coffees and chilled drinks ready for the road',
      'Convenient Ellen Street location in Moonta Bay',
    ],
    relatedCategories: [
      { label: 'Order Takeaway Guide', to: '/takeaway' },
      { label: 'Full Menu', to: '/menu' },
      { label: 'Coffee & Drinks', to: '/menu/drinks' },
    ],
    faqs: [
      {
        question: 'How do takeaway orders work?',
        answer:
          'Browse our menu online, then call +61 8 8825 1547 to check availability and confirm your takeaway order and collection details directly with our team.',
      },
      {
        question: 'Do you offer online payment or delivery?',
        answer:
          'No, takeaway enquiries and orders are handled directly by phone or in-store at 10–12 Ellen Street, Moonta Bay.',
      },
    ],
  },
]
