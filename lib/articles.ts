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
    faq: [
      {
        question: "How many watts do I need in a portable power station?",
        answer:
          "Add the running watts of everything you will use at once, then add the startup surge of the largest motor load. Most households need 500-1,500W for essentials; 1,500-2,400W covers more appliances.",
      },
      {
        question: "Is a bigger battery always better?",
        answer:
          "No. Bigger means heavier, pricier and slower to charge from small panels. Size one step above your calculated watt-hours rather than buying the largest capacity you can afford.",
      },
      {
        question: "What is the best battery chemistry for a power station?",
        answer:
          "LiFePO4 is the sensible default: longer cycle life and better thermal stability than typical NMC lithium-ion, at a small weight penalty. Compare the cycle count and warranty, not just the chemistry name.",
      },
    ],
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
    faq: [
      {
        question: "Can a portable power station replace a generator?",
        answer:
          "For short outages and essentials, often yes. For multi-day outages with heavy loads like heating or well pumps, a fuel generator or standby system is more realistic. Many households use both.",
      },
      {
        question: "Is a power station safer than a generator?",
        answer:
          "It produces no exhaust, so it can be used indoors with normal electrical care. A fuel generator must never run indoors or near windows because of carbon monoxide.",
      },
      {
        question: "How long can a power station run during an outage?",
        answer:
          "It depends on the load. A 1kWh station might run a fridge, router and lights for under a day. Plan solar input or a generator for longer outages.",
      },
    ],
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
    faq: [
      {
        question: "How long will a 1000Wh power station last?",
        answer:
          "Roughly 10 hours at 100W, 1 hour at 1,000W, or 5-6 hours of fridge compressor running. Inverter losses mean you should plan on about 80% of the rated capacity for AC devices.",
      },
      {
        question: "Is 1000Wh enough for a house?",
        answer:
          "For a few essentials during a short outage, often yes. For whole-home backup, no: heating, cooling or cooking can use that in an hour.",
      },
      {
        question: "What is the difference between Wh and mAh?",
        answer:
          "Wh measures energy; mAh measures charge at a given voltage. Wh is more honest for comparison, especially across power banks and power stations.",
      },
    ],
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
    faq: [
      {
        question: "How many watts does a house use?",
        answer:
          "A typical home idles under 500W and peaks at several thousand. Essentials during an outage usually run at 500-1,500W; whole-home backup can exceed 10,000W.",
      },
      {
        question: "Can a portable power station power my whole house?",
        answer:
          "Generally no. It can power selected circuits through a transfer switch. Whole-home needs a standby generator or an installed battery system.",
      },
      {
        question: "How do I measure what my home uses?",
        answer:
          "Use a plug-in energy meter per appliance, or a clamp meter on the mains. Record your essentials for a week before sizing anything.",
      },
    ],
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
    faq: [
      {
        question: "How many watts does a refrigerator need to start?",
        answer:
          "A typical fridge runs at 100-250W but can surge to two or three times that at compressor startup. Check the station's surge rating, not just its continuous watts.",
      },
      {
        question: "How long can a 1000Wh station run a fridge?",
        answer:
          "Usually 12-20 hours in mild weather, depending on duty cycle and station efficiency. A 2kWh unit roughly doubles that.",
      },
      {
        question: "Is it safe to run a fridge on a power station?",
        answer:
          "Yes, if the station covers the startup surge and is used indoors with ventilation. Disable ice makers and defrost if you can, and keep the door closed.",
      },
    ],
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
    faq: [
      {
        question: "Can I use any solar panel with my power station?",
        answer:
          "Only if the panel's voltage fits the station's input window and you have the right connector. Exceeding the maximum voltage can damage the station.",
      },
      {
        question: "How many watts of solar do I need?",
        answer:
          "A rough rule is 25-40% of the battery capacity in Wh: 250-400W of panels for a 1,000Wh station. Shade and angle will reduce real output.",
      },
      {
        question: "Can I mix different solar panels?",
        answer:
          "It is possible but inefficient: panels in a string perform near the weakest one. Use identical panels, or charge one at a time.",
      },
    ],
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
    faq: [
      {
        question: "Is a solar generator worth it?",
        answer:
          "If you want quiet, fume-free backup for essentials and accept limited runtime, yes. If you need days of heavy load, a generator or a larger installed system makes more sense.",
      },
      {
        question: "What comes with a solar generator?",
        answer:
          "Usually a power station and one panel, sometimes a cable set. Check the panel wattage against the battery capacity; bundles are often under-panelled.",
      },
      {
        question: "Can I charge a solar generator from the wall?",
        answer:
          "Yes, most support AC charging, which is much faster than solar. Solar matters when the grid is out.",
      },
    ],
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
    faq: [
      {
        question: "What size power station do I need for camping?",
        answer:
          "200-300Wh covers phones, lights and cameras; 500-1,000Wh runs a laptop, fan and small appliances; 1-2kWh suits a family basecamp with a cooler.",
      },
      {
        question: "Can I bring a power station on a plane?",
        answer:
          "Power stations are lithium batteries and are generally not allowed in checked or cabin baggage above small sizes. Check your airline's Wh limit; most stations exceed carry-on limits.",
      },
      {
        question: "How do I charge it while camping?",
        answer:
          "Use a folding solar panel sized to the station, or your car's 12V socket. Bring a wall charger for the drive home.",
      },
    ],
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
    faq: [
      {
        question: "How many kWh do I need for home backup?",
        answer:
          "Add your critical loads' daily watt-hours, divide by 0.8 for losses, then multiply by the days of autonomy you want. Essentials often come to 2-5kWh per day.",
      },
      {
        question: "What should I back up first?",
        answer:
          "Medical devices, fridge/freezer, lights, router and phone charging. Heating or cooling comes next and changes the size dramatically.",
      },
      {
        question: "Can I install a transfer switch myself?",
        answer:
          "No. It involves mains wiring; use a licensed electrician. Back-feeding through an outlet is dangerous and illegal in many places.",
      },
    ],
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
    faq: [
      {
        question: "Which lasts longer, LiFePO4 or lithium-ion?",
        answer:
          "LiFePO4 typically: often 2,000-6,000 cycles versus 500-1,000 for NMC. The warranty is often the more honest indicator.",
      },
      {
        question: "Is LiFePO4 safer?",
        answer:
          "It is generally more thermally stable, though all lithium batteries need care. Buy certified products from reputable sellers.",
      },
      {
        question: "Is LiFePO4 better for power banks?",
        answer:
          "Not always. For a slim pocket bank, NMC's energy density often wins; for a power station, LFP usually makes more sense.",
      },
    ],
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
  {
    slug: "how-long-portable-power-station-cpap",
    kind: "guide",
    title: "How Long Will a Portable Power Station Run a CPAP?",
    excerpt:
      "CPAP machines are modest loads until the humidifier and heated tube switch on. Here is the real watt-hour math, and how to stretch a battery overnight.",
    label: "Practical power",
    topic: "Medical & health",
    published: "2026-12-20",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "station-small",
    image: "/images/products/ecoflow-river-2.jpg",
    imageAlt: "Illustrative photo of a compact portable power station",
    featured: false,
    relatedSlugs: ["what-does-1000wh-mean", "how-to-choose-a-portable-power-station"],
    faq: [
      {
        question: "Can a 300Wh power station run a CPAP all night?",
        answer:
          "Without a humidifier, often yes for 5-8 hours. With the humidifier and heated tube on, likely not: those can push the load past 100W and drain 300Wh in 2-3 hours.",
      },
      {
        question: "Is it better to charge a CPAP from AC or DC?",
        answer:
          "DC is more efficient if your station has a regulated 12V output and you have the correct cable for your CPAP model. The AC brick adds conversion losses.",
      },
      {
        question: "Will the CPAP turn off when the battery runs low?",
        answer:
          "Many stations shut off at a low battery threshold, and the CPAP may stop without warning. Leave headroom, test a full night first, and never rely on an untested setup for life-sustaining use.",
      },
    ],
    body: [
      {
        type: "p",
        text: "A CPAP is one of the most practical reasons to own a portable power station: it is a small, steady load for six to eight hours a night, and losing it matters. But the machine's label hides the biggest variable, which is heated humidification.",
      },
      { type: "h2", text: "How much power a CPAP actually uses" },
      {
        type: "p",
        text: "A basic CPAP without a humidifier typically draws 30-60W depending on pressure and model. The heated humidifier can add 100-200W while it is actively heating, and a heated tube adds more. That difference is the gap between a night of comfortable sleep and a dead battery at 2am.",
      },
      {
        type: "table",
        headers: ["Setup", "Typical draw", "8-hour night"],
        rows: [
          ["CPAP, no humidifier", "30-60W", "240-480Wh"],
          ["CPAP + heated humidifier", "100-150W average", "800-1,200Wh"],
          ["CPAP + heated tube", "150W+", "1,200Wh+"],
        ],
      },
      {
        type: "callout",
        title: "Use your own numbers",
        text: "These are estimates across models. A plug-in energy meter for one night, with your exact pressure and settings, gives a far better number.",
      },
      { type: "h2", text: "How long a station lasts" },
      {
        type: "table",
        headers: ["Station", "No humidifier", "With humidifier"],
        rows: [
          ["300Wh", "5-8h", "2-3h"],
          ["500Wh", "8-14h", "4-5h"],
          ["1,000Wh", "16-28h", "8-10h"],
        ],
      },
      {
        type: "p",
        text: "For a single night without humidification, 500Wh is a comfortable minimum. If you want the humidifier, plan for 1kWh or more, or accept a warmer, drier night.",
      },
      { type: "h2", text: "What to check before buying" },
      {
        type: "ul",
        items: [
          "A regulated 12V DC output and the right DC cable for your CPAP model (more efficient than AC).",
          "Pass-through or UPS behaviour if you want seamless switchover during an outage.",
          "A clear display and a low-battery alarm you can hear.",
          "Enough headroom that the machine does not cut off in the middle of the night.",
        ],
      },
      { type: "h2", text: "How to make it last longer" },
      {
        type: "ul",
        items: [
          "Turn off the humidifier and heated tube first: it is usually the single biggest saving.",
          "Use the DC output rather than the AC adapter.",
          "Keep the station warm in winter; cold lithium batteries lose capacity.",
          "Recharge from solar during the day if you are off-grid.",
          "Do a full overnight test before you rely on it.",
        ],
      },
      {
        type: "callout",
        title: "Not medical advice",
        text: "A CPAP is a medical device. This is planning information only. Talk to your doctor or equipment provider about backup options, especially if you depend on it for life-sustaining therapy.",
      },
    ],
  },
  {
    slug: "how-many-watts-refrigerator",
    kind: "guide",
    title: "How Many Watts Does a Refrigerator Use?",
    excerpt:
      "Fridge labels show volts and amps, not the number you need. Here is how to estimate running watts, startup surge and daily watt-hours.",
    label: "The basics",
    topic: "Home backup",
    published: "2026-12-20",
    readingMinutes: 5,
    author: "Voltix Editorial Team",
    art: "station-large",
    image: "/images/products/jackery-explorer-1000-v2.jpg",
    imageAlt: "Illustrative photo of a 1kWh portable power station",
    featured: false,
    relatedSlugs: ["can-a-portable-power-station-run-a-refrigerator", "calculating-home-backup-power-needs"],
    faq: [
      {
        question: "Can a 500W power station run a fridge?",
        answer:
          "It may start a small, efficient fridge, but many full-size fridges surge above 500W at compressor startup. Check the station's surge rating, not just continuous watts.",
      },
      {
        question: "How many watts is a fridge on startup?",
        answer:
          "Typically two to three times the running watts for a second or two. A 150W fridge can briefly pull 450W or more.",
      },
      {
        question: "Is an inverter fridge easier to back up?",
        answer:
          "Yes. Inverter compressors soft-start, so they have a much lower surge and usually lower running watts, which suits a battery station well.",
      },
    ],
    body: [
      {
        type: "p",
        text: "The sticker inside a fridge gives voltage and current, sometimes only a range. For backup power, three numbers matter more: running watts, startup surge and daily watt-hours.",
      },
      { type: "h2", text: "Running watts vs startup surge" },
      {
        type: "p",
        text: "A typical full-size fridge draws 100-250W while the compressor runs. When it starts, the motor can pull two to three times that for a second or two. If the station cannot cover the surge, it trips even though the running load looks fine.",
      },
      {
        type: "table",
        headers: ["Fridge type", "Running watts", "Startup surge"],
        rows: [
          ["Full-size, modern", "100-250W", "2-3x"],
          ["Inverter fridge", "40-80W", "Low (soft start)"],
          ["Chest freezer", "100-200W", "2-3x"],
        ],
      },
      { type: "h2", text: "From watts to daily watt-hours" },
      {
        type: "p",
        text: "A fridge does not run continuously. In a mild kitchen the compressor might run a third of the day: 150W × 8 running hours is about 1,200Wh per day. Hot weather, a worn seal or an old unit can push that far higher.",
      },
      {
        type: "table",
        headers: ["Station", "Realistic fridge backup"],
        rows: [
          ["300Wh", "A few hours"],
          ["1,000Wh", "12-20 hours"],
          ["2,000Wh", "1-2 days"],
          ["2,000Wh + solar", "Potentially days in good sun"],
        ],
      },
      { type: "h2", text: "How to check your own fridge" },
      {
        type: "ul",
        items: [
          "Use a plug-in energy meter for 24 hours; it measures real consumption.",
          "Check the compressor label for volts and amps.",
          "Add 30% in hot climates or if the fridge is old.",
        ],
      },
      { type: "h2", text: "Tips to stretch runtime" },
      {
        type: "ul",
        items: [
          "Keep the door closed and pre-cool before an outage.",
          "Disable ice makers and defrost cycles where possible.",
          "A full fridge holds cold better; frozen water bottles help.",
          "Plug the station directly into the fridge, not into a power strip.",
        ],
      },
    ],
  },
  {
    slug: "can-solar-generator-run-space-heater",
    kind: "guide",
    title: "Can a Solar Generator Run a Space Heater?",
    excerpt:
      "A heater is one of the worst loads for a battery: technically possible, practically short-lived. The math, and what actually keeps you warm off-grid.",
    label: "Practical power",
    topic: "Home backup",
    published: "2026-12-20",
    readingMinutes: 5,
    author: "Voltix Editorial Team",
    art: "station-large",
    image: "/images/products/bluetti-ac200l.jpg",
    imageAlt: "Illustrative photo of a large portable power station",
    featured: false,
    relatedSlugs: ["what-does-1000wh-mean", "how-to-choose-a-portable-power-station"],
    faq: [
      {
        question: "Can a 2,000Wh station run a heater overnight?",
        answer:
          "No. At 1,500W you get roughly an hour of usable energy, so overnight heating would need 5-10kWh.",
      },
      {
        question: "What is the most efficient electric heater?",
        answer:
          "All resistive heaters are close to 100% efficient, so the real gains come from insulation and from heat pumps, which move heat rather than generate it.",
      },
      {
        question: "Is running a heater on a battery safe?",
        answer:
          "It can be, if the station's continuous rating covers the heater and you avoid daisy-chained extension cords. Heaters are among the highest-draw household devices.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Technically yes, if the station's inverter has enough continuous output. Practically, heating with a battery empties it fast: a heater is a high, sustained resistive load, the opposite of what batteries are good at.",
      },
      { type: "h2", text: "How many watts a space heater uses" },
      {
        type: "table",
        headers: ["Heater setting", "Watts"],
        rows: [
          ["Low", "500-750W"],
          ["Medium", "1,000-1,200W"],
          ["High", "1,500-1,800W"],
        ],
      },
      { type: "h2", text: "Runtime math" },
      {
        type: "p",
        text: "Usable AC energy is roughly 80% of capacity. A 1,000Wh station gives about 800Wh: roughly 32 minutes at 1,500W. A 2,000Wh station gives about an hour.",
      },
      {
        type: "table",
        headers: ["Station", "At 750W", "At 1,500W"],
        rows: [
          ["1,000Wh", "~1 hour", "~30-35 minutes"],
          ["2,000Wh", "~2 hours", "~1 hour"],
        ],
      },
      {
        type: "callout",
        title: "Watch the inverter limit",
        text: "A 1,500W heater may trip a 1,800W inverter at startup, and some heaters have no thermostat in low mode, so they draw continuously.",
      },
      { type: "h2", text: "Why heating is different" },
      {
        type: "p",
        text: "Lights and laptops are small and intermittent. Heat is continuous and huge: keeping one room warm for a night can need 5-10kWh, which is far more than a portable station holds and far more than it costs to run a fuel heater.",
      },
      { type: "h2", text: "Better ways to stay warm off-grid" },
      {
        type: "ul",
        items: [
          "A diesel or petrol heater, vented properly, for real heat.",
          "A 12V heated blanket (50-100W) for personal warmth at a fraction of the draw.",
          "Better insulation, window covers and a smaller heated space.",
          "Propane heating only with ventilation and a carbon monoxide alarm.",
          "A heat pump (mini-split) moves more heat per watt, though it is still a large load.",
        ],
      },
    ],
  },
  {
    slug: "how-to-charge-power-station-solar-panels",
    kind: "guide",
    title: "How to Charge a Power Station with Solar Panels",
    excerpt:
      "Voltage first, watts second, connectors third. A step-by-step guide to charging a portable power station from the sun without damaging it.",
    label: "Solar",
    topic: "Solar & battery basics",
    published: "2026-12-20",
    readingMinutes: 6,
    author: "Voltix Editorial Team",
    art: "panel-foldable",
    image: "/images/products/jackery-solarsaga-100.jpg",
    imageAlt: "Illustrative photo of a foldable solar panel",
    featured: false,
    relatedSlugs: ["choosing-a-solar-panel-for-your-power-station", "foldable-vs-rigid-solar-panels"],
    faq: [
      {
        question: "Can I charge a power station directly from a solar panel?",
        answer:
          "Yes, if the station has a built-in solar input. A bare panel connected to a standalone battery needs a charge controller; most stations include MPPT control already.",
      },
      {
        question: "Do I need an MPPT controller?",
        answer:
          "Most portable power stations have one built in. If you are charging a separate battery, use an MPPT or PWM charge controller rated for the panel's voltage and current.",
      },
      {
        question: "Can I use two different solar panels?",
        answer:
          "Ideally not. Mismatched panels in the same string perform near the weakest one. Use identical panels, or charge from one at a time.",
      },
    ],
    body: [
      {
        type: "p",
        text: "Solar charging is simple when the numbers line up: the panel's voltage must fit the station's input window, the watts should be near its limit, and the connector must match.",
      },
      { type: "h2", text: "1. Check the station's solar input window" },
      {
        type: "p",
        text: "Look for something like “11-60V, 15A, 500W max”. The panel's open-circuit voltage (Voc) must stay below the maximum, with margin for cold weather, which raises voltage. Slightly under is safe; over can damage the controller.",
      },
      { type: "h2", text: "2. Size the array" },
      {
        type: "table",
        headers: ["Station", "Panel watts", "Full charge, good sun"],
        rows: [
          ["500Wh", "100-200W", "4-8 hours"],
          ["1,000Wh", "200-400W", "3-6 hours"],
          ["2,000Wh", "400-800W", "3-6 hours"],
        ],
      },
      {
        type: "p",
        text: "Aim for 25-40% of capacity in panel watts. Slight oversizing helps in weak sun; the station caps input anyway.",
      },
      { type: "h2", text: "3. Get the connectors right" },
      {
        type: "ul",
        items: [
          "Panels usually use MC4; stations use XT60/XT60i, DC8020, Anderson or a barrel plug.",
          "Use a proper adapter cable and check polarity before connecting.",
          "Keep cable runs short and thick to reduce voltage drop.",
        ],
      },
      { type: "h2", text: "4. Angle and shade" },
      {
        type: "p",
        text: "Point the panel toward the sun, roughly at your latitude's angle, and keep it out of shade. Even a small shadow across a panel can cut output sharply. Cool panels produce more than hot ones.",
      },
      { type: "h2", text: "Why is it charging so slowly?" },
      {
        type: "ul",
        items: [
          "Partial shade or a bad angle.",
          "Cloud cover: expect a fraction of the rated watts.",
          "Voltage too low or too high for the station's MPPT window.",
          "The station's input current limit is being reached.",
          "Panels wired in a mismatched series/parallel configuration.",
          "Dirty or damaged panel surface.",
        ],
      },
      {
        type: "callout",
        title: "Never exceed the voltage limit",
        text: "Over-voltage can damage the charge controller and is usually not covered by warranty. Under-wattage only charges slowly.",
      },
    ],
  },
  {
    slug: "apartment-backup-power",
    kind: "guide",
    title: "Portable Power for Apartment Backup: What to Buy",
    excerpt:
      "No transfer switch, no generator on the balcony. How to size and safely use a battery station when the power goes out in an apartment.",
    label: "Home backup",
    topic: "Home backup",
    published: "2026-12-20",
    readingMinutes: 5,
    author: "Voltix Editorial Team",
    art: "station-small",
    image: "/images/products/anker-solix-c1000.jpg",
    imageAlt: "Illustrative photo of a mid-size portable power station",
    featured: false,
    relatedSlugs: ["calculating-home-backup-power-needs", "how-many-watts-to-power-your-home"],
    faq: [
      {
        question: "Can I use a generator in an apartment?",
        answer:
          "Not indoors, and on most balconies it is both dangerous and against the rules. Carbon monoxide is the risk. Use a battery station instead.",
      },
      {
        question: "How much capacity do I need for a fridge in an apartment?",
        answer:
          "About 1kWh gets you half a day of typical fridge use; 2kWh gets you roughly a day.",
      },
      {
        question: "Can I run devices while the station charges from the wall?",
        answer:
          "Many stations support pass-through charging, but not all, and some throttle output while charging. Check the manual for your model.",
      },
    ],
    body: [
      {
        type: "p",
        text: "In an apartment you usually cannot install a transfer switch, run a generator, or mount solar panels. A battery station is the practical way to keep essentials alive during an outage.",
      },
      { type: "h2", text: "What actually matters during an outage" },
      {
        type: "ul",
        items: [
          "Fridge or freezer",
          "Router and phone charging",
          "A few lights",
          "Medical devices",
          "A fan in summer",
        ],
      },
      {
        type: "p",
        text: "Heating is usually not feasible on battery power; see our space heater guide for why.",
      },
      { type: "h2", text: "Sizing for 4 hours vs 24 hours" },
      {
        type: "table",
        headers: ["Load", "Watts", "4 hours", "24 hours"],
        rows: [
          ["Fridge (average)", "75W", "300Wh", "1,800Wh"],
          ["Router + laptop", "80W", "320Wh", "1,920Wh"],
          ["Lights", "30W", "120Wh", "720Wh"],
          ["Phone", "15W", "60Wh", "360Wh"],
        ],
      },
      {
        type: "p",
        text: "A four-hour essentials plan fits in 500Wh-1kWh. A full-day plan needs 2-4kWh, or a smaller battery topped up with solar.",
      },
      { type: "h2", text: "Indoor safety" },
      {
        type: "ul",
        items: [
          "Never run a fuel generator indoors or in an enclosed balcony.",
          "Keep stations out of walkways and away from water.",
          "Do not back-feed the wall: use the station's own outlets.",
          "Avoid daisy-chained power strips and leave ventilation around the unit.",
        ],
      },
      { type: "h2", text: "Solar from an apartment" },
      {
        type: "p",
        text: "A small folding panel on a sunny balcony can realistically add 50-100W. Through window glass, output drops a lot. Plan on wall charging as your main method and solar as a top-up.",
      },
      { type: "h2", text: "A sensible starter kit" },
      {
        type: "ul",
        items: [
          "500-1,000Wh LiFePO4 station with USB-C and AC outputs",
          "100-200W folding solar panel (optional)",
          "USB-C cables, a headlamp and a small power bank",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Article | undefined {
  return guides.find((g) => g.slug === slug);
}
