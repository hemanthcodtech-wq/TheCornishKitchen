import { businessData } from './businessData'

export const faqData = [
  {
    id: 'location',
    question: 'Where is The Cornish Kitchen located?',
    answer: `You can find us at ${businessData.address.full}, right in the heart of Moonta Bay on South Australia's Copper Coast.`,
  },
  {
    id: 'bakery-products',
    question: 'What bakery products do you offer?',
    answer:
      'We offer traditional bakery favourites including golden meat pies (such as Traditional Meat, Steak, Steak & Mushroom, Steak & Cheese, and Chicken Pies), flaky sausage rolls, and classic Cornish-style, vegetable, and meat & vegetable pasties.',
  },
  {
    id: 'breakfast',
    question: 'Do you serve breakfast?',
    answer:
      'Yes, we serve freshly prepared breakfast options including Bacon & Eggs, Breakfast Sandwiches, Bacon & Egg Rolls, Toasted Breakfast Sandwiches, and Big Breakfasts alongside barista-made coffee.',
  },
  {
    id: 'takeaway',
    question: 'Can I order takeaway food?',
    answer: `Yes! Takeaway is available for our bakery products, sandwiches, meals, coffee, and cold beverages. Please call us on ${businessData.contact.phoneDisplay} to enquire about availability and takeaway orders.`,
  },
  {
    id: 'coffee-beverages',
    question: 'Do you serve coffee and beverages?',
    answer:
      'Yes, we serve freshly brewed espresso coffee—including Cappuccino, Flat White, Latte, Long Black, Espresso, and Mocha—along with Hot Chocolate, Tea, Iced Coffee, Iced Chocolate, soft drinks, fruit juice, and bottled water.',
  },
  {
    id: 'availability',
    question: 'How can I check product availability?',
    answer: `As our bakery items and freshly prepared meals are made for daily service, availability can vary throughout the day. Please call our team on ${businessData.contact.phoneDisplay} before visiting if you are looking for something specific.`,
  },
  {
    id: 'opening-hours',
    question: 'What are your opening hours?',
    answer: businessData.openingHours.confirmed
      ? businessData.openingHours.schedule.map((s) => `${s.days}: ${s.hours}`).join(' · ')
      : `Current trading hours are confirmed directly by our team. Please call us on ${businessData.contact.phoneDisplay} for today's opening hours before heading in.`,
  },
  {
    id: 'allergens',
    question: 'How can I check allergen or dietary information?',
    answer: `${businessData.allergyNotice} You are also welcome to call us on ${businessData.contact.phoneDisplay} or email ${businessData.contact.email} to check ingredients with our staff.`,
  },
]
