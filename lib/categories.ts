import type { Category } from "./types";

/**
 * Category configuration.
 *
 * The website is built to expand beyond solar. To activate a new category
 * later (smartphones, smart home, creator gear, AI tools...):
 *  1. add an entry with `active: true`
 *  2. create a page under `app/<slug>/page.tsx`
 *  3. add products with that category slug in `lib/products.ts`
 */
export const categories: Category[] = [
  {
    slug: "solar-power-stations",
    name: "Portable Power Stations & Solar Generators",
    shortName: "Power Stations",
    href: "/solar-power-stations",
    headline: "Portable power stations and solar generators",
    description:
      "Discover portable power stations for home backup, camping, travel and off-grid work. Compare capacity, output, battery chemistry and solar charging before you buy.",
    intro:
      "A portable power station is a battery, an inverter and a charge controller in one box. Capacity in watt-hours (Wh) tells you how much energy it stores; output in watts (W) tells you what it can run at once. Most buyers need both numbers, not just the biggest one on the box. Our guides explain the trade-offs, and every listing below is a preview entry with the specifications that manufacturers publish.",
    art: "station-large",
    cardImage: "/images/products/ecoflow-delta-2.jpg",
    image: "/images/guides/portable-power-for-camping.jpg",
    imageAlt: "A portable power station set up at a campsite",
    useCases: ["Home backup power", "Camping and outdoor power", "Portable power for travel", "High-capacity power stations", "Budget-friendly power stations"],
    buyingTips: [
      {
        title: "Start with the load, then the capacity",
        text: "Add up the watts of the devices you want to run at the same time. That sets your minimum output. Then multiply by the hours you need them to run to estimate usable watt-hours. Inverters are not perfectly efficient, so plan for roughly 15-20% overhead.",
      },
      {
        title: "Check the solar input limit",
        text: "A 1,000Wh station with a 200W solar input needs many hours of good sun to recharge. If solar is your main charging method, the maximum solar input can matter more than the capacity.",
      },
      {
        title: "Battery chemistry affects lifespan",
        text: "LiFePO4 batteries are generally rated for more charge cycles and are more thermally stable than typical NMC lithium-ion cells, often at a small weight and cost penalty. Compare cycle ratings rather than marketing names.",
      },
      {
        title: "Peak output is not continuous output",
        text: "Motors, fridges and pumps can draw several times their rated watts for a moment at startup. Check both continuous and surge ratings if you plan to run appliances with compressors.",
      },
    ],
    faq: [
      {
        question: "How many watts do I need to run a fridge?",
        answer: "A typical modern fridge draws roughly 100-250W while the compressor runs, with a startup surge that can be two to three times higher. Choose a station with continuous output comfortably above the running watts and a surge rating above the startup draw.",
      },
      {
        question: "Can I charge a power station with solar panels from a different brand?",
        answer: "Usually yes, if the panel voltage and connector are compatible with the station's solar input range. Check the station's input voltage window and use a suitable adapter. Mismatched voltage is the most common cause of failed solar charging.",
      },
      {
        question: "Is a solar generator the same as a power station?",
        answer: "Colloquially, yes. 'Solar generator' usually means a portable power station plus a solar panel. It generates nothing by itself; the panel charges the battery and the battery powers your devices.",
      },
    ],
    active: true,
  },
  {
    slug: "solar-panels",
    name: "Solar Panels",
    shortName: "Solar Panels",
    href: "/solar-panels",
    headline: "Portable, foldable and rigid solar panels",
    description:
      "Compare portable, foldable and rigid solar panels for power stations, camping and home projects. Learn what watts, voltage and connectors mean before you buy.",
    intro:
      "Portable panels are the fuel for a solar generator, so it is worth matching them to the station rather than buying the highest wattage on the shelf. Foldable panels prioritise portability, rigid panels prioritise durability and price per watt, and charging accessories decide whether the whole setup actually connects. Below is what each type is good at, and the specifications worth checking.",
    art: "panel-foldable",
    cardImage: "/images/products/jackery-solarsaga-100.jpg",
    image: "/images/panel-rooftop.jpg",
    imageAlt: "A rooftop solar array in a residential setting",
    imageCredit: {
      artist: "Dr. Chinchu C.",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Rooftop_Solar_Panels_3KW.jpg",
    },
    useCases: ["Portable solar panels", "Foldable solar panels", "Rigid solar panels", "Solar charging accessories"],
    buyingTips: [
      {
        title: "Match voltage before watts",
        text: "Most portable stations accept a range such as 12-60V. A panel's open-circuit voltage (Voc) and operating voltage (Vmp) must fall inside that window; slightly under is safer than over the maximum.",
      },
      {
        title: "Expect less than the rated watts",
        text: "Panel ratings assume ideal conditions. Shade, angle, heat and passing clouds can easily cut real output by half. Size your array for a realistic average, not the label.",
      },
      {
        title: "Connectors matter",
        text: "MC4, XT60, Anderson and DC barrel connectors are common. A small adapter kit often saves a return. Check the polarity of third-party cables.",
      },
    ],
    faq: [
      {
        question: "Can I mix different solar panels?",
        answer: "You can, but mismatched panels in the same string usually perform at the level of the weakest one. For portable setups, charge with one panel at a time or use identical panels in parallel.",
      },
      {
        question: "Do I need a charge controller for a rigid panel?",
        answer: "Yes, unless you connect it to a power station with a built-in solar input controller. A bare panel connected directly to a battery needs an MPPT or PWM charge controller.",
      },
    ],
    active: true,
  },
  {
    slug: "power-banks",
    name: "Power Banks & Charging Gadgets",
    shortName: "Power Banks",
    href: "/power-banks",
    headline: "Power banks and portable charging gadgets",
    description:
      "Find high-capacity and fast-charging power banks, USB-C chargers and portable charging accessories for phones, laptops, cameras and travel.",
    intro:
      "Power banks are the everyday end of portable power: lighter, cheaper and simpler than a power station, but limited to USB and low-voltage devices. Capacity in mAh only makes sense together with voltage, so compare watt-hours and the maximum output for your devices. Fast charging also requires both the bank and the device to support the same standard.",
    art: "powerbank",
    cardImage: "/images/products/ugreen-nexode-power-bank.jpg",
    image: "/images/products/anker-737-power-bank.jpg",
    imageAlt: "A high-capacity power bank with a charging cable",
    useCases: ["High-capacity power banks", "Fast-charging power banks", "Portable charging stations", "USB-C charging accessories", "Solar-powered power banks"],
    buyingTips: [
      {
        title: "Compare watt-hours, not just mAh",
        text: "A 20,000mAh bank at 3.7V holds about 74Wh. Airlines commonly limit lithium batteries to 100Wh (some allow up to 160Wh with approval), so Wh is the number to check before flying.",
      },
      {
        title: "Look at output per port",
        text: "The total wattage often hides how it is split. If you need to charge a laptop, check that a single port supports the required watts (typically 45-100W for USB-C Power Delivery).",
      },
      {
        title: "Pass-through charging has limits",
        text: "Not every bank supports charging itself and a device at the same time, and some throttle when they do. Check the manual if pass-through matters for your setup.",
      },
    ],
    faq: [
      {
        question: "Can a power bank charge a laptop?",
        answer: "Yes if the bank supports USB-C Power Delivery at the laptop's required wattage (often 45-100W) and the laptop charges over USB-C. Gaming laptops and some models need more than most banks provide.",
      },
      {
        question: "Can I take a power bank on a plane?",
        answer: "In most regions lithium power banks must go in carry-on luggage, not checked bags, and are limited by watt-hours (commonly 100Wh without approval). Confirm the rules with your airline.",
      },
    ],
    active: true,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export const activeCategories = categories.filter((c) => c.active);
