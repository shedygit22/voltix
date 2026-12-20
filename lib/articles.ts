import type { Article } from "./types";

/**
 * Buying guides and educational articles.
 *
 * Articles are stored as structured content blocks so they can be rendered,
 * searched and indexed without touching page components. Add a new guide by
 * appending an entry; the routes, sitemap and search index pick it up
 * automatically.
 */
export const guides: Article[] = [
  {
    slug: "how-to-choose-a-portable-power-station",
    kind: "guide",
    title: "How to Choose the Right Portable Power Station",
    excerpt:
      "A practical, numbers-first way to size a power station: work out your load, your runtime and your charging options before comparing specs.",
    label: "Buying guide",
    topic: "Buying decisions",
    published: "2026-11-03",
    readingMinutes: 8,
    author: "Voltix Editorial Team",
    art: "station-large",
    image: "/images/guides/how-to-choose-a-portable-power-station.jpg",
    imageAlt: "Portable power stations of different sizes displayed on a table",
    featured: true,
    relatedProductIds: ["ecoflow-delta-2-max", "bluetti-ac200l", "bluetti-eb3a"],
    relatedSlugs: ["what-does-1000wh-mean", "portable-power-station-vs-generator"],
    body: [
      {
        type: "p",
        text: "Most people buy a portable power station by comparing capacity on the box. That is the least useful number on its own. Capacity tells you how much energy the battery stores; output tells you what it can run at any moment; charging input decides how quickly you can refill it. A station that wins on one of those can easily lose on the other two.",
      },
      { type: "h2", text: "1. List what you actually want to run" },
      {
        type: "p",
        text: "Write down the devices, their running watts, and how many hours per day you need them. Manufacturer labels and plugs usually state watts; for anything without a label, a plug-in energy meter will give you real numbers in a day of use.",
      },
      {
        type: "table",
        headers: ["Device", "Typical running watts", "Hours you need", "Watt-hours"],
        rows: [
          ["Phone + laptop", "80W", "4", "320Wh"],
          ["LED lights (3)", "25W", "6", "150Wh"],
          ["Wi-Fi router", "15W", "24", "360Wh"],
          ["Mid-size fridge (compressor duty cycle)", "150W average", "24", "~1,400Wh"],
          ["CPAP (no humidifier)", "40W", "8", "320Wh"],
        ],
      },
      {
        type: "callout",
        title: "Plan for inverter losses",
        text: "A station's usable AC output is lower than its battery capacity. Expect roughly 15-20% loss converting DC battery power to AC, plus the station's own standby draw. If you need 1,000Wh of AC energy, plan for a 1,200Wh battery or more.",
      },
      { type: "h2", text: "2. Match continuous and surge output" },
      {
        type: "p",
        text: "Continuous watts are what the inverter sustains. Surge (or peak) watts cover brief startup spikes from motors: fridge compressors, pumps, power tools and some fans can draw two to three times their running watts for a second or two. If you plan to run any of those, check the surge rating as carefully as the continuous one.",
      },
      { type: "h2", text: "3. Decide how you will recharge it" },
      {
        type: "ul",
        items: [
          "Wall charging: convenient, but a grid outage removes this option.",
          "Solar: slower and weather-dependent, but independent. Match panel voltage to the station's input range and check the maximum solar input.",
          "Car charging: useful on the move, typically slow at 12V.",
          "Dual charging (AC + solar): some stations support it; it is worth checking if you need fast turnaround.",
        ],
      },
      { type: "h2", text: "4. Look past capacity at chemistry and cycles" },
      {
        type: "p",
        text: "LiFePO4 (LFP) is the common chemistry in modern stations and is typically rated for more charge cycles than NMC lithium-ion. More cycles means a longer useful life if you cycle the battery often. Chemistry also affects weight, cold-weather behaviour and price. A station you will use weekly deserves a good cycle rating; one that lives in a cupboard for emergencies mostly needs to hold charge well.",
      },
      { type: "h2", text: "5. Check the ports and the boring details" },
      {
        type: "ul",
        items: [
          "Enough AC outlets, and whether any are 20A or high-output.",
          "USB-C Power Delivery wattage for laptops (45-100W+).",
          "A regulated 12V output if you run DC devices like fridges or ham radios.",
          "Weight and handle comfort, especially if it will move between floors or vehicles.",
          "App support and firmware updates, if you care about monitoring.",
          "Warranty length and who services it in your country.",
        ],
      },
      { type: "h2", text: "6. Size one step above your estimate" },
      {
        type: "p",
        text: "Batteries age, cold weather reduces capacity, and few people run exactly the load they planned. If your math says 800Wh, a 1,000Wh station gives you headroom without doubling the price. If your math says 1,900Wh, going to 2,048Wh is usually cheaper than buying two smaller stations with fewer outlets.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Calculate watt-hours, check surge watts for motor loads, confirm your charging options, then compare chemistry, ports and warranty. Capacity alone is only the first line of the spec sheet.",
      },
    ],
  },
  {
    slug: "portable-power-station-vs-generator",
    kind: "guide",
    title: "Portable Power Station vs Traditional Generator: What's the Difference?",
    excerpt:
      "Battery stations are quiet and fume-free; fuel generators run longer and cost less per watt. Here is how to decide which one fits.",
    label: "Buying guide",
    topic: "Buying decisions",
    published: "2026-11-07",
    readingMinutes: 7,
    author: "Voltix Editorial Team",
    art: "hero",
    image: "/images/guides/portable-power-station-vs-generator.jpg",
    imageAlt: "Portable power station compared with a traditional generator",
    featured: true,
    relatedSlugs: ["how-to-choose-a-portable-power-station", "calculating-home-backup-power-needs"],
    body: [
      {
        type: "p",
        text: "Both keep your devices running during an outage, but they store energy in completely different ways. A portable power station is a battery with an inverter; a traditional generator burns fuel to spin an alternator. That difference drives almost every trade-off that follows.",
      },
      { type: "h2", text: "How each one works" },
      {
        type: "p",
        text: "A power station stores DC electricity in lithium cells and converts it to AC when you plug something in. It makes no noise, produces no exhaust, and can be recharged from the wall or solar. A fuel generator converts petrol, diesel or propane into electricity on demand, for as long as you keep refilling it.",
      },
      {
        type: "table",
        headers: ["Consideration", "Portable power station", "Fuel generator"],
        rows: [
          ["Noise", "Silent (fans under load)", "Loud, often 60-75 dB"],
          ["Fumes / CO risk", "None", "Must run outdoors, away from windows"],
          ["Runtime", "Limited by battery capacity", "Limited by fuel supply"],
          ["Recharging", "Wall, solar, car", "Refuel and restart"],
          ["Maintenance", "Minimal", "Oil, filters, fuel stabilisation, servicing"],
          ["Indoor use", "Yes, with normal electrical care", "No, never"],
          ["Upfront cost per watt", "Higher", "Lower"],
          ["Instant response", "Yes", "Pull the cord / press start"],
        ],
      },
      { type: "h2", text: "Where the power station wins" },
      {
        type: "ul",
        items: [
          "Apartment and balcony use where exhaust is unacceptable.",
          "Short outages: keeping the fridge, router, lights and a laptop going.",
          "Camping, van life and photography where quiet matters.",
          "Solar independence: refuel from the sun when fuel is unavailable.",
          "Storage: no fuel to age, no servicing, works after years on a shelf (with an occasional top-up charge).",
        ],
      },
      { type: "h2", text: "Where the generator wins" },
      {
        type: "ul",
        items: [
          "Multi-day outages with heavy loads like heating, well pumps or power tools.",
          "Construction sites and remote work where continuous load is high.",
          "Budget-per-watt: a generator usually delivers far more watts for the money.",
          "Sustained high output without recharging breaks.",
        ],
      },
      {
        type: "callout",
        title: "A common hybrid setup",
        text: "Many households keep a small inverter generator for long outages and a power station for the first hours, quiet living, and running sensitive electronics. The station handles instant, clean power; the generator handles endurance.",
      },
      { type: "h2", text: "Safety notes that apply to both" },
      {
        type: "p",
        text: "Never run a fuel generator indoors, in a garage attached to the house, or near a window; carbon monoxide kills quietly. For either option, never back-feed a home's wiring with a generator or station through a normal outlet. Use a properly installed transfer switch or a critical-loads panel, and have an electrician do the work.",
      },
      {
        type: "p",
        text: "If your goal is a few days of quiet backup for essentials, a battery station is usually the simpler, safer purchase. If your goal is running a household for a week, a generator or a professionally installed standby system is the more realistic tool.",
      },
    ],
  },
  {
    slug: "what-does-1000wh-mean",
    kind: "guide",
    title: "What Does 1000Wh Actually Mean?",
    excerpt:
      "Watt-hours are the honest measure of energy. Here is how to translate 1,000Wh into real devices and real runtime.",
    label: "The basics",
    topic: "Solar & battery basics",
    published: "2026-11-12",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "station-small",
    image: "/images/guides/what-does-1000wh-mean.jpg",
    imageAlt: "Portable power station powering several devices",
    featured: false,
    relatedSlugs: ["how-to-choose-a-portable-power-station", "can-a-portable-power-station-run-a-refrigerator"],
    body: [
      {
        type: "p",
        text: "A watt-hour (Wh) is energy: one watt of load for one hour. A 1,000Wh battery could theoretically run a 100W device for ten hours, or a 1,000W device for one. In practice you get less, because converting the battery's DC power to AC wastes some of it and because batteries do not discharge perfectly.",
      },
      { type: "h2", text: "Wh vs W: the difference that confuses everyone" },
      {
        type: "ul",
        items: [
          "Watts (W) measure power at an instant: how fast energy flows.",
          "Watt-hours (Wh) measure energy: how much is stored or consumed over time.",
          "A 1,000Wh station with a 1,500W inverter can run a 1,500W kettle, but only for around 40 minutes.",
        ],
      },
      { type: "h2", text: "What 1,000Wh really powers" },
      {
        type: "table",
        headers: ["Load", "Rough wattage", "Estimated runtime from 1,000Wh"],
        rows: [
          ["Smartphone (full charge)", "~15Wh per charge", "40+ charges"],
          ["Laptop (65W, charging)", "65W", "~12 hours"],
          ["LED lights (3) + router", "40W", "~20 hours"],
          ["CPAP without humidifier", "40W", "~20 hours"],
          ["Electric fan", "50W", "~16 hours"],
          ["Mid-size fridge (average draw)", "~150W", "~5-6 hours of compressor running"],
          ["Electric kettle", "1,500W", "~35-40 minutes"],
          ["Electric blanket", "100W", "~8 hours"],
        ],
      },
      {
        type: "callout",
        title: "These are estimates, not promises",
        text: "Figures assume roughly 80-85% inverter efficiency and a healthy battery at room temperature. Cold weather, aging cells and standby drain all reduce runtime. Use them for planning, then leave headroom.",
      },
      { type: "h2", text: "The fridge trap" },
      {
        type: "p",
        text: "A fridge does not run its compressor continuously. It might average 30-50% duty cycle, so a 150W compressor can average 50-75W over a day: roughly 1.2-1.8kWh. That means a 1,000Wh station can keep a fridge cold for most of a day in mild weather, not several days. If fridge backup is the goal, size closer to 2kWh or pair the station with solar input.",
      },
      { type: "h2", text: "Why usable capacity is lower than the label" },
      {
        type: "p",
        text: "Most stations reserve some capacity at the top and bottom to protect the cells, and inverters lose energy as heat. As a rule of thumb, plan on around 80% of the rated capacity for AC loads. A 1,024Wh station is honestly a ~800Wh AC resource in everyday conditions.",
      },
      {
        type: "p",
        text: "If you remember one thing: watts tell you what it can run right now, watt-hours tell you how long it can do it. Buy for the second number, but check the first.",
      },
    ],
  },
  {
    slug: "how-many-watts-to-power-your-home",
    kind: "guide",
    title: "How Many Watts Do You Need to Power Your Home?",
    excerpt:
      "Whole-home power is a different problem from backup power. Here is how to measure what you actually need, and what is realistic.",
    label: "Home backup",
    topic: "Home backup",
    published: "2026-11-18",
    readingMinutes: 8,
    author: "Voltix Editorial Team",
    art: "home",
    image: "/images/guides/how-many-watts-to-power-your-home.jpg",
    imageAlt: "Portable power station set up in a living room",
    featured: false,
    relatedSlugs: ["calculating-home-backup-power-needs", "portable-power-station-vs-generator"],
    body: [
      {
        type: "p",
        text: "Asking 'how many watts does a house need' is like asking how many litres a car uses: it depends entirely on what is running. A typical home idles under 500W, jumps past 3,000W when a kettle or dryer runs, and can hit 8,000-12,000W with several large appliances at once. The useful question is not the maximum; it is what you want to keep running during an outage.",
      },
      { type: "h2", text: "Three different targets" },
      {
        type: "ol",
        items: [
          "Essentials: lights, router, phone chargers, fridge, a few outlets. Usually 500-1,500W running.",
          "Comfort backup: essentials plus heating/cooling, a kitchen outlet, maybe a well pump. Usually 2,000-5,000W.",
          "Whole home: everything as usual, including electric heating, ovens and EV charging. Can exceed 10,000W.",
        ],
      },
      { type: "h2", text: "Measuring your own usage" },
      {
        type: "p",
        text: "Your electricity meter shows total consumption. A smart meter or a clamp meter can show live watts. For a per-appliance list, a plug-in energy monitor is the most accurate, cheap approach. Spend a week recording the essentials; you will likely find that your true critical load is smaller than you expected.",
      },
      {
        type: "table",
        headers: ["Appliance", "Typical running watts", "Startup surge"],
        rows: [
          ["Refrigerator", "100-250W", "2-3x running"],
          ["Furnace fan (gas furnace)", "300-800W", "High"],
          ["Window AC unit", "500-1,400W", "High"],
          ["Well pump", "500-1,500W", "2-5x running"],
          ["Microwave", "1,000-1,500W", "Moderate"],
          ["Space heater", "750-1,500W", "Low"],
          ["LED lighting (whole home)", "100-300W", "Low"],
          ["Wi-Fi + laptop", "50-150W", "Low"],
        ],
      },
      {
        type: "callout",
        title: "Startup surge is the hidden constraint",
        text: "A fridge may run at 150W but start at 450W. A well pump can briefly demand several kilowatts. Inverters and generators must cover the surge, or they trip even when running load looks fine.",
      },
      { type: "h2", text: "How this maps to equipment" },
      {
        type: "p",
        text: "For essentials, a 1,000-2,000W portable power station with 2kWh+ may be enough for hours, not days, unless supported by solar. For comfort-level backup, a professionally installed standby generator or home battery system is the realistic answer. For whole-home, you are in the territory of a service-level solution, not a portable unit.",
      },
      { type: "h2", text: "The safe way to connect home backup" },
      {
        type: "p",
        text: "Do not run a generator or power station into a wall outlet to 'back-feed' your house. It can electrocute utility workers and start fires. The safe options are a transfer switch, an interlock kit installed by an electrician, or a dedicated critical-loads subpanel. If you rent, talk to your landlord before any electrical work.",
      },
      {
        type: "p",
        text: "Start with an essentials list and a plug-in meter. That data will make every later decision (station size, generator, solar) much easier, and it prevents the classic mistake of buying a big battery that cannot power the one appliance you actually needed.",
      },
    ],
  },
  {
    slug: "can-a-portable-power-station-run-a-refrigerator",
    kind: "guide",
    title: "Can a Portable Power Station Run a Refrigerator?",
    excerpt:
      "Yes, with the right sizing. Compressors, duty cycles, startup surge and defrost all change the math.",
    label: "Practical power",
    topic: "Home backup",
    published: "2026-11-24",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "station-large",
    image: "/images/guides/can-a-portable-power-station-run-a-refrigerator.jpg",
    imageAlt: "Portable power station running a refrigerator",
    featured: false,
    relatedSlugs: ["what-does-1000wh-mean", "calculating-home-backup-power-needs"],
    body: [
      {
        type: "p",
        text: "A modern fridge is one of the most reasonable things to back up: it runs intermittently, draws modest power while running, and keeps its contents cold for hours when the door stays shut. The two numbers that matter are startup surge and daily energy use.",
      },
      { type: "h2", text: "Running watts vs startup surge" },
      {
        type: "p",
        text: "A typical full-size fridge draws roughly 100-250W while the compressor runs. At startup, the motor can pull two to three times that for a moment. A 1,000W station usually handles a single fridge; a small station rated 300-600W may trip on the surge even though the running load looks fine. Check the station's surge rating, and the fridge's label (often inside the door or on the back) for amps and volts.",
      },
      { type: "h2", text: "Daily energy is a duty-cycle question" },
      {
        type: "p",
        text: "Fridges cycle on and off. In a mild kitchen, a fridge might run about a third of the day, averaging 50-80W from the wall, or roughly 1.2-1.9kWh per day. A 1,024Wh station therefore keeps it going for less than a day; a 2,048Wh station roughly a day. Solar input can stretch that considerably during daylight.",
      },
      {
        type: "table",
        headers: ["Station capacity", "Realistic fridge backup (mild weather)"],
        rows: [
          ["~300Wh", "A few hours; short outages only"],
          ["~1,000Wh", "Roughly 12-20 hours"],
          ["~2,000Wh", "Roughly 24-40 hours"],
          ["~2,000Wh + 400W solar", "Potentially several days, weather permitting"],
        ],
      },
      {
        type: "callout",
        title: "Tips that extend runtime",
        text: "Keep the door closed, set the fridge colder before an outage, unplug the ice maker and defrost cycle if possible, and avoid opening it to 'check'. A full fridge holds cold better than an empty one; a few frozen water bottles help.",
      },
      { type: "h2", text: "Special cases" },
      {
        type: "ul",
        items: [
          "Inverter fridges (common in vans and RVs) are far more efficient and often run happily from a 500W station.",
          "Chest freezers are usually efficient per litre and can be kept cold with short daily compressor runs.",
          "Old fridges with failing seals can draw dramatically more than the label suggests.",
          "Fridges with ice makers and defrost heaters spike periodically; disable them if you can.",
        ],
      },
      {
        type: "p",
        text: "If fridge backup is your main reason for buying, aim for at least 1kWh, prefer 2kWh, and plan a solar panel or two for longer outages. Also consider what happens after 24 hours: a station is a bridge, not a permanent grid replacement.",
      },
    ],
  },
  {
    slug: "choosing-a-solar-panel-for-your-power-station",
    kind: "guide",
    title: "How to Choose a Solar Panel for Your Power Station",
    excerpt:
      "Voltage compatibility first, watts second, connectors third. A practical checklist for matching panels to stations.",
    label: "Solar",
    topic: "Solar & battery basics",
    published: "2026-12-01",
    readingMinutes: 7,
    author: "Voltix Editorial Team",
    art: "panel-foldable",
    image: "/images/guides/choosing-a-solar-panel-for-your-power-station.jpg",
    imageAlt: "Portable solar panel connected to a power station",
    featured: true,
    relatedSlugs: ["foldable-vs-rigid-solar-panels", "what-to-know-before-buying-a-solar-generator"],
    body: [
      {
        type: "p",
        text: "A solar panel is only compatible with a power station if its electrical output lands inside the station's solar input window. Buying the biggest panel you can find can actually damage the input or simply fail to charge. Here is the order to check things.",
      },
      { type: "h2", text: "1. Check the input voltage range" },
      {
        type: "p",
        text: "Stations list something like '12-60V DC, 400W max'. Your panel's open-circuit voltage (Voc) must be below the maximum, and its operating voltage (Vmp) should be comfortably inside the window. Cold weather raises panel voltage, so leave margin: if the station accepts 60V, a panel with a 45-50V Voc is safer than one at 58V.",
      },
      { type: "h2", text: "2. Match watts to the input limit" },
      {
        type: "p",
        text: "A station with a 400W limit will not use more than 400W even with 600W of panels connected, though oversizing slightly helps in weak sun. Undersizing is safe but slow. For a 1kWh station, 200-400W of panels is a practical sweet spot: roughly 4-8 hours of good sun for a full charge.",
      },
      { type: "h2", text: "3. Get the connectors right" },
      {
        type: "ul",
        items: [
          "MC4 is the standard on most rigid panels; many stations use XT60, Anderson or a barrel plug.",
          "Adapter cables are cheap, but check polarity and gauge. Thin cables waste power.",
          "Long cable runs lose voltage; prefer thick copper and short runs.",
        ],
      },
      {
        type: "callout",
        title: "Never exceed the voltage limit",
        text: "Over-voltage can damage the station's charge controller and is usually not covered by warranty. Under-wattage merely charges slowly; over-voltage can end the party.",
      },
      { type: "h2", text: "4. Decide foldable or rigid" },
      {
        type: "p",
        text: "Foldable panels are easy to carry and store; rigid panels are cheaper per watt, more durable and better suited to roofs or permanent mounts. If the panel stays home, rigid is usually the better value. If it travels, folding wins.",
      },
      { type: "h2", text: "5. Be realistic about output" },
      {
        type: "p",
        text: "A 100W panel produces 100W only in ideal conditions: direct sun, correct angle, cool cells, no shade. Real-world average for a portable panel is often 50-75W in good weather, much less in partial shade. Plan charging time with that in mind.",
      },
      {
        type: "p",
        text: "The short checklist: voltage inside the window with margin, watts near the station's limit, correct connector and polarity, and a mounting or folding pattern that fits how you will actually use it.",
      },
    ],
  },
  {
    slug: "what-to-know-before-buying-a-solar-generator",
    kind: "guide",
    title: "What to Know Before Buying a Solar Generator",
    excerpt:
      "A solar generator is a bundle, not a single product. Here is what is usually included, what is not, and how to avoid a slow-charging disappointment.",
    label: "Buying guide",
    topic: "Buying decisions",
    published: "2026-12-05",
    readingMinutes: 7,
    author: "Voltix Editorial Team",
    art: "camping",
    image: "/images/guides/what-to-know-before-buying-a-solar-generator.jpg",
    imageAlt: "Solar generator setup with panels and a power station",
    featured: false,
    relatedSlugs: ["choosing-a-solar-panel-for-your-power-station", "how-to-choose-a-portable-power-station"],
    body: [
      {
        type: "p",
        text: "The phrase 'solar generator' is a marketing convenience. Nothing generates: a solar panel charges a battery, and an inverter turns that battery's power into household AC. Understanding the three parts separately makes you a much harder customer to mislead.",
      },
      { type: "h2", text: "The three parts" },
      {
        type: "ol",
        items: [
          "Battery + inverter: the power station. Capacity (Wh) and output (W) live here.",
          "Solar input: the charge controller inside the station, with a voltage range and wattage limit.",
          "Panels: the actual source of energy, sold separately or bundled.",
        ],
      },
      { type: "h2", text: "What bundles usually include (and hide)" },
      {
        type: "p",
        text: "A bundle may pair a 1kWh station with a single 100W panel. On paper it is a solar generator; in practice, a 100W panel in average conditions might deliver 60-70W, meaning well over a day of sun to recharge 1kWh. That is fine for trickle-charging at camp, but a poor replacement for a wall outlet in an outage. Check the panel wattage against the station capacity, not just the bundle name.",
      },
      {
        type: "table",
        headers: ["Station capacity", "Panel wattage", "Realistic full recharge in good sun"],
        rows: [
          ["500Wh", "100W", "~7-9 hours"],
          ["1,000Wh", "200W", "~6-8 hours"],
          ["1,000Wh", "400W", "~3-4 hours"],
          ["2,000Wh", "800W", "~3-4 hours"],
        ],
      },
      {
        type: "callout",
        title: "Rule of thumb",
        text: "Aim for panel watts of roughly 25-40% of battery capacity in Wh for a full charge in a usable day: 250-400W for a 1,000Wh station.",
      },
      { type: "h2", text: "Questions to ask before buying" },
      {
        type: "ul",
        items: [
          "What is the station's maximum solar input, and what voltage range does it accept?",
          "Do the included panels actually match that input, connector and voltage?",
          "What is the warranty on the battery and on the panels separately?",
          "How heavy is the whole kit, and how long does it take to set up?",
          "Can the station also charge from AC and car, in case the sun does not cooperate?",
        ],
      },
      { type: "h2", text: "Common myths" },
      {
        type: "ul",
        items: [
          "'It generates power from nothing.' No: panels need sun and space, and output is modest.",
          "'A bigger panel is always better.' Only within the station's voltage and wattage limits.",
          "'It replaces a generator.' For essentials and short outages, often yes. For days of heavy load, usually no.",
          "'More capacity is always worth it.' Weight, price and charging time grow with capacity.",
        ],
      },
      {
        type: "p",
        text: "Buy the station for the load and runtime you need, then buy panels that can refill it in a day of reasonable sun. Treat any bundle as a starting point to verify, not a finished solution.",
      },
    ],
  },
  {
    slug: "portable-power-for-camping",
    kind: "guide",
    title: "Best Portable Power Solutions for Camping",
    excerpt:
      "From a phone-only weekend to a family basecamp with a cooler and CPAP: match the power to the trip, not the marketing.",
    label: "Camping",
    topic: "Camping & outdoor",
    published: "2026-12-09",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "camping",
    image: "/images/guides/portable-power-for-camping.jpg",
    imageAlt: "Portable power station at a campsite",
    featured: false,
    relatedSlugs: ["how-to-choose-a-portable-power-station", "choosing-a-solar-panel-for-your-power-station"],
    body: [
      {
        type: "p",
        text: "Camping power ranges from 'keep my phone alive' to 'run a CPAP, a cooler and a coffee machine'. Most people overbuy. Here is a tiered way to think about it.",
      },
      { type: "h2", text: "Tier 1: phones, lights and cameras (under 300Wh)" },
      {
        type: "p",
        text: "A small station (200-300Wh) or a large power bank covers a weekend of phone, headlamp, camera and drone batteries. Add a 60-100W folding panel and you can stay out indefinitely in good weather.",
      },
      { type: "h2", text: "Tier 2: laptop, fan, small appliances (300-1,000Wh)" },
      {
        type: "p",
        text: "A 500-1,000Wh station runs a laptop, a fan, lights, a small blender and a portable projector. This is also the range for a CPAP without a humidifier (with a humidifier, plan for significantly more).",
      },
      { type: "h2", text: "Tier 3: family basecamp (1,000-2,000Wh+)" },
      {
        type: "p",
        text: "A 12V compressor cooler, electric kettle or induction plate pushes you into 1-2kWh. Remember that heating devices (kettles, coffee makers, induction) are the biggest draws; a jetboil or gas stove is far more energy-efficient than boiling water from a battery.",
      },
      {
        type: "table",
        headers: ["Load", "Watts", "Notes"],
        rows: [
          ["12V compressor cooler", "30-60W avg", "Far more efficient than a thermoelectric cooler"],
          ["Electric kettle", "1,000-1,500W", "Huge battery drain; use gas for boiling"],
          ["CPAP (no humidifier)", "~40W", "8 hours ≈ 320Wh"],
          ["Drone + camera batteries", "50-150W charging", "Short bursts"],
          ["Laptop", "45-100W", "Charging is faster than running"],
          ["Fan", "15-50W", "Low draw for hours"],
        ],
      },
      {
        type: "callout",
        title: "Cold-weather caution",
        text: "Lithium batteries lose capacity in freezing temperatures and should not be charged below 0°C. Keep the station in the tent or vehicle cabin, not in the trunk overnight, and check the manual for temperature limits.",
      },
      { type: "h2", text: "Weight and durability matter more than capacity" },
      {
        type: "ul",
        items: [
          "Carry weight is the killer at altitude. A 1kWh station is typically 10-13kg.",
          "Look for a sturdy handle, a flat base and ports with covers if the site is dusty.",
          "Water resistance is uncommon; keep the unit dry and off the ground.",
          "Bring a wall charger for the drive home and a car cable for the road.",
        ],
      },
      {
        type: "p",
        text: "Our advice: start with the trip you take most often, buy for that, and add panels before adding capacity. A modest station with solar usually beats a big station with no way to recharge it.",
      },
    ],
  },
  {
    slug: "calculating-home-backup-power-needs",
    kind: "guide",
    title: "How to Calculate Your Home's Backup Power Needs",
    excerpt:
      "A step-by-step worksheet: critical loads, surge, watt-hours per day and how to size a battery or generator from the result.",
    label: "Home backup",
    topic: "Home backup",
    published: "2026-12-13",
    readingMinutes: 8,
    author: "Voltix Editorial Team",
    art: "home",
    image: "/images/guides/calculating-home-backup-power-needs.jpg",
    imageAlt: "A modern home with rooftop solar panels and wall-mounted battery backup units",
    featured: true,
    relatedSlugs: ["how-many-watts-to-power-your-home", "portable-power-station-vs-generator"],
    body: [
      {
        type: "p",
        text: "Backup power is easier to size on paper than to guess in a shop. You need two numbers: peak watts (what must run at once) and daily watt-hours (how much energy you need per day). This worksheet gets you both.",
      },
      { type: "h2", text: "Step 1: Choose critical loads" },
      {
        type: "p",
        text: "For a 12-24 hour outage, most households need: fridge/freezer, lighting, phone/laptop, router, and medical equipment. Heating or cooling is the big question: a fan or circulating pump is modest, electric heating is not.",
      },
      { type: "h2", text: "Step 2: Fill in the table" },
      {
        type: "table",
        headers: ["Item", "Running W", "Hours/day", "Wh/day"],
        rows: [
          ["Fridge", "150 (avg)", "8 (compressor hours)", "1,200"],
          ["Lights", "40", "5", "200"],
          ["Router + laptop", "80", "6", "480"],
          ["Phone charging", "20", "3", "60"],
          ["CPAP", "40", "8", "320"],
          ["Furnace fan (if gas heat)", "500", "4", "2,000"],
          ["Total", "", "", "≈4,260Wh/day"],
        ],
      },
      { type: "h2", text: "Step 3: Add peak and surge" },
      {
        type: "p",
        text: "Sum the running watts of everything on at once, then add the largest startup surge among them (not all surges at once). In the example above, running load might be ~830W, with a fridge surge of ~450W on top, so plan for ~1,300W peak. A 1,500W inverter covers it with margin; a 1,000W unit may trip.",
      },
      { type: "h2", text: "Step 4: Size the battery" },
      {
        type: "p",
        text: "Divide daily watt-hours by 0.8 for inverter losses, then multiply the days of autonomy you want. For 4,260Wh/day and one day: ~5,300Wh of battery. Two days: ~10,600Wh. That is why whole-home battery backup is expensive, and why trimming the list matters.",
      },
      {
        type: "callout",
        title: "Trim before you buy",
        text: "A 2,000Wh station plus careful load choices (fridge, lights, router, CPAP) is often more practical than a 10kWh system that covers everything. Decide what you genuinely need, not what you would like.",
      },
      { type: "h2", text: "Step 5: Decide how to connect it" },
      {
        type: "ul",
        items: [
          "Extension cords from a portable station: simplest, for a few appliances.",
          "Transfer switch or interlock: lets you power selected home circuits safely. Requires an electrician.",
          "Critical-loads subpanel: the cleanest long-term solution for battery or generator backup.",
          "Standby generator: automatic, but larger installation and fuel considerations.",
        ],
      },
      { type: "h2", text: "Step 6: Plan how to recharge" },
      {
        type: "p",
        text: "A battery that cannot recharge is a countdown timer. For multi-day outages, plan solar (roughly 25-40% of battery Wh in panel watts), a generator, or both. For short outages, wall charging before the storm is enough.",
      },
      {
        type: "p",
        text: "Recheck the numbers once a year. Appliances change, medical needs change, and a plan you made five years ago may no longer match your household.",
      },
    ],
  },
  {
    slug: "lifepo4-vs-lithium-ion",
    kind: "guide",
    title: "LiFePO4 vs Lithium-ion Batteries: Which Is Better?",
    excerpt:
      "Cycle life, safety, weight, cold weather and cost: where LFP wins, where NMC still makes sense, and how to read the claims.",
    label: "The basics",
    topic: "Solar & battery basics",
    published: "2026-12-16",
    readingMinutes: 7,
    author: "Voltix Editorial Team",
    art: "powerbank",
    image: "/images/guides/lifepo4-vs-lithium-ion.jpg",
    imageAlt:
      "Wall-mounted home battery units beside a teardown of lithium battery cells and a battery management board",
    featured: false,
    relatedSlugs: ["what-does-1000wh-mean", "how-to-choose-a-portable-power-station"],
    body: [
      {
        type: "p",
        text: "Most portable power stations now advertise LiFePO4 (LFP). Power banks and some lightweight devices still use NMC lithium-ion. Neither is universally better; they optimise different things.",
      },
      { type: "h2", text: "The short comparison" },
      {
        type: "table",
        headers: ["", "LiFePO4 (LFP)", "Lithium-ion (NMC)"],
        rows: [
          ["Cycle life", "Typically 2,000-6,000+ cycles", "Typically 500-1,000 cycles"],
          ["Energy density", "Lower; heavier per Wh", "Higher; lighter per Wh"],
          ["Thermal stability", "Generally higher", "Generally lower"],
          ["Cold charging", "Restricted below 0°C", "Also restricted, varies"],
          ["Cost per Wh", "Often higher upfront", "Often lower upfront"],
          ["Typical use", "Power stations, home backup", "Power banks, drones, lightweight gear"],
        ],
      },
      { type: "h2", text: "Why LFP dominates power stations" },
      {
        type: "p",
        text: "A power station is heavy anyway, and it is expected to last years with frequent cycles. LFP's longer cycle life and greater thermal stability fit that use case well. The weight penalty matters less in a unit already carried with two hands.",
      },
      { type: "h2", text: "Why NMC still appears in power banks" },
      {
        type: "p",
        text: "For a pocketable bank or a drone battery, energy density is the whole game. NMC packs more watt-hours into fewer grams. If the device is small, light and replaced every few years, cycle life matters less.",
      },
      {
        type: "callout",
        title: "How to read the claims",
        text: "Look for a cycle count with a stated end-of-life capacity (e.g., '3,500 cycles to 80%'). A vague '10-year lifespan' is marketing, not a spec. Also check the warranty, which is often the more honest number.",
      },
      { type: "h2", text: "Things both chemistries share" },
      {
        type: "ul",
        items: [
          "Capacity fades with age, heat and full cycles.",
          "Charging below freezing can damage cells; check the manual.",
          "Storing at 100% for months is harder on them than storing at ~50%.",
          "Cheap cells from unknown sources are a bigger risk than the chemistry label.",
        ],
      },
      {
        type: "p",
        text: "For a power station, LFP is the sensible default. For a slim power bank, NMC is often the right compromise. Judge the warranty and the cell quality as much as the chemistry name.",
      },
    ],
  },
];

export function getGuide(slug: string): Article | undefined {
  return guides.find((g) => g.slug === slug);
}
