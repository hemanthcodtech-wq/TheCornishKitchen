import heroBakeryLg from '../assets/images/hero-bakery.webp'
import heroBakerySm from '../assets/images/hero-bakery-sm.webp'
import cornishPastyLg from '../assets/images/cornish-pasty.webp'
import cornishPastySm from '../assets/images/cornish-pasty-sm.webp'
import meatPieLg from '../assets/images/meat-pie.webp'
import meatPieSm from '../assets/images/meat-pie-sm.webp'
import sausageRollLg from '../assets/images/sausage-roll.webp'
import sausageRollSm from '../assets/images/sausage-roll-sm.webp'
import breakfastSpreadLg from '../assets/images/breakfast-spread.webp'
import breakfastSpreadSm from '../assets/images/breakfast-spread-sm.webp'
import sandwichesLunchLg from '../assets/images/sandwiches-lunch.webp'
import sandwichesLunchSm from '../assets/images/sandwiches-lunch-sm.webp'
import coffeeExperienceLg from '../assets/images/coffee-experience.webp'
import coffeeExperienceSm from '../assets/images/coffee-experience-sm.webp'
import icedBeveragesLg from '../assets/images/iced-beverages.webp'
import icedBeveragesSm from '../assets/images/iced-beverages-sm.webp'
import cafeInteriorLg from '../assets/images/cafe-interior.webp'
import cafeInteriorSm from '../assets/images/cafe-interior-sm.webp'
import bakeryStorefrontLg from '../assets/images/bakery-storefront.webp'
import bakeryStorefrontSm from '../assets/images/bakery-storefront-sm.webp'
import bakerCraftLg from '../assets/images/baker-craft.webp'
import bakerCraftSm from '../assets/images/baker-craft-sm.webp'
import bakedTreatsLg from '../assets/images/baked-treats.webp'
import bakedTreatsSm from '../assets/images/baked-treats-sm.webp'
import mainStorefrontHeroLg from '../assets/images/main-storefront-hero.webp'
import mainStorefrontHeroSm from '../assets/images/main-storefront-hero-sm.webp'
import mainBannerHeroLg from '../assets/images/main-banner-hero.webp'
import mainBannerHeroSm from '../assets/images/main-banner-hero-sm.webp'

export const imageMap = {
  heroBakery: { lg: heroBakeryLg, sm: heroBakerySm },
  cornishPasty: { lg: cornishPastyLg, sm: cornishPastySm },
  meatPie: { lg: meatPieLg, sm: meatPieSm },
  sausageRoll: { lg: sausageRollLg, sm: sausageRollSm },
  breakfastSpread: { lg: breakfastSpreadLg, sm: breakfastSpreadSm },
  sandwichesLunch: { lg: sandwichesLunchLg, sm: sandwichesLunchSm },
  coffeeExperience: { lg: coffeeExperienceLg, sm: coffeeExperienceSm },
  icedBeverages: { lg: icedBeveragesLg, sm: icedBeveragesSm },
  cafeInterior: { lg: cafeInteriorLg, sm: cafeInteriorSm },
  bakeryStorefront: { lg: bakeryStorefrontLg, sm: bakeryStorefrontSm },
  bakerCraft: { lg: bakerCraftLg, sm: bakerCraftSm },
  bakedTreats: { lg: bakedTreatsLg, sm: bakedTreatsSm },
  mainStorefrontHero: { lg: mainStorefrontHeroLg, sm: mainStorefrontHeroSm },
  mainBannerHero: { lg: mainBannerHeroLg, sm: mainBannerHeroSm },
}

export function getImage(key) {
  return imageMap[key] || imageMap.heroBakery
}
