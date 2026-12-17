// =====================================================================
//  BLOG POSTS — this is the ONLY file you edit to add/change articles.
//
//  To add a new post: copy one object below, paste it at the TOP of the
//  `posts` array, change the id/title/etc.
//
//  - id        : unique, lowercase, no spaces (used internally)
//  - featured  : true on ONE post only (it appears as the big card)
//  - category  : must match one of the names in `categories` below
//  - date      : YYYY-MM-DD
//  - image     : any file inside /public (e.g. "/image/webp/ring1.webp")
//  - content   : list of blocks:
//        { type: "p",  text: "paragraph" }
//        { type: "h",  text: "sub heading" }
//        { type: "ul", items: ["point 1", "point 2"] }
//        { type: "quote", text: "highlighted line" }
// =====================================================================

export const categories = [
    "Diamond Guide",
    "Gold & Silver",
    "Gemstones",
    "Custom Design",
    "Wedding",
    "Jewellery Care",
];

export const posts = [
    {
        id: "diamond-4cs-explained",
        featured: true,
        category: "Diamond Guide",
        title: "The 4Cs of Diamonds Explained: What Actually Matters When You Buy",
        excerpt:
            "Cut, colour, clarity and carat decide a diamond's beauty and price. Here is how to read them, and where to spend your budget first.",
        date: "2026-12-01",
        readTime: "6 min read",
        image: "/image/webp/diamond.webp",
        content: [
            {
                type: "p",
                text: "Every certified diamond is described by the same four factors: cut, colour, clarity and carat weight. Understanding them helps you compare stones fairly and avoid paying for qualities your eye cannot even see.",
            },
            { type: "h", text: "Cut: the biggest driver of sparkle" },
            {
                type: "p",
                text: "Cut is not the shape of the diamond. It describes how well the stone's facets are proportioned and polished, which controls how it handles light. A well-cut diamond looks lively and bright even if its colour or clarity is average. A poorly cut one looks dull, however high its other grades are.",
            },
            { type: "h", text: "Colour: the less you can see, the higher the grade" },
            {
                type: "p",
                text: "Colour is graded on a scale from D (colourless) to Z (light yellow or brown). The differences between neighbouring grades are very small and are hard to notice once the diamond is set in a ring, especially in yellow or rose gold.",
            },
            { type: "h", text: "Clarity: look for 'eye-clean'" },
            {
                type: "p",
                text: "Clarity measures tiny natural marks inside and on the surface of the stone, graded from Flawless to Included. Many stones in the middle of the scale have marks that are invisible to the naked eye, and these usually cost much less than the top grades.",
            },
            { type: "h", text: "Carat: weight, not size" },
            {
                type: "p",
                text: "One carat equals 0.2 grams. Price rises sharply at round numbers such as 0.50 ct and 1.00 ct, so a stone just under the mark can look almost identical for noticeably less.",
            },
            { type: "h", text: "Our practical advice" },
            {
                type: "ul",
                items: [
                    "Prioritise cut first. It has the strongest effect on how beautiful the diamond looks.",
                    "Balance colour and clarity against your budget and the metal you have chosen.",
                    "Always ask for a grading report from a recognised laboratory such as GIA or IGI.",
                    "View the stone in person. Photos and numbers never tell the whole story.",
                ],
            },
            {
                type: "quote",
                text: "Two diamonds with the same grades can look different. Seeing them side by side is the best education.",
            },
        ],
    },
    {
        id: "lab-grown-vs-natural-diamonds",
        category: "Diamond Guide",
        title: "Lab-Grown vs Natural Diamonds: An Honest Comparison",
        excerpt:
            "They look identical, but they are not the same in price, rarity or resale. Here is how to decide which one suits you.",
        date: "2026-11-24",
        readTime: "5 min read",
        image: "/image/webp/ring3.webp",
        content: [
            {
                type: "p",
                text: "Lab-grown diamonds are real diamonds. They have the same crystal structure, hardness and brilliance as natural diamonds. The difference is where they come from, and that difference affects price and long-term value.",
            },
            { type: "h", text: "What is the same" },
            {
                type: "ul",
                items: [
                    "Both are pure carbon crystals with the same hardness, which makes them suitable for everyday wear.",
                    "Both can be cut, graded and certified using the same 4Cs.",
                    "They cannot be told apart by eye. Special laboratory equipment is needed.",
                ],
            },
            { type: "h", text: "What is different" },
            {
                type: "ul",
                items: [
                    "Origin: natural diamonds form deep within the earth over a very long time. Lab-grown diamonds are created in controlled conditions in a much shorter time.",
                    "Price: for a comparable size and quality, lab-grown diamonds typically cost noticeably less, so many buyers choose a larger or higher-grade stone.",
                    "Resale: natural diamonds are generally regarded as holding value better. Lab-grown diamond resale value is lower and less predictable.",
                ],
            },
            { type: "h", text: "How to choose" },
            {
                type: "p",
                text: "If you want the most stone for your budget, or a modern, ethically traceable choice, lab-grown is a strong option. If rarity, tradition and long-term value matter most to you, a natural diamond may feel more meaningful. Neither choice is wrong. It depends on what you value.",
            },
            { type: "h", text: "Whichever you choose" },
            {
                type: "p",
                text: "Insist on a grading report from a recognised laboratory, and make sure the report clearly states whether the stone is natural or laboratory-grown. Do not buy any diamond that comes without one.",
            },
        ],
    },
    {
        id: "gold-purity-and-hallmarking",
        category: "Gold & Silver",
        title: "Gold Purity Guide: 24K, 22K, 18K and How to Read a BIS Hallmark",
        excerpt:
            "Karat, fineness, making charges and hallmarks, explained simply so you know exactly what you are paying for.",
        date: "2026-11-17",
        readTime: "5 min read",
        image: "/image/webp/necklace1.webp",
        content: [
            {
                type: "p",
                text: "Gold is measured in karats. The higher the karat, the higher the percentage of pure gold in the piece. But higher is not always better for jewellery, because pure gold is very soft.",
            },
            { type: "h", text: "Common purities" },
            {
                type: "ul",
                items: [
                    "24K (999 fineness): almost pure gold. Too soft for most jewellery and mainly used for coins and bars.",
                    "22K (916 fineness): the traditional choice for Indian jewellery, rich in colour and well suited to plain and temple-style designs.",
                    "18K (750 fineness): stronger and better at holding stones securely. Popular for diamond and gemstone jewellery.",
                    "14K (585 fineness): the most durable of these, used for daily-wear pieces.",
                ],
            },
            { type: "h", text: "Reading a BIS hallmark" },
            {
                type: "p",
                text: "A BIS hallmark is the official proof of purity. It includes the BIS mark, the purity grade, and a six-character alphanumeric HUID code that is unique to each piece. You can check the HUID against the record using the BIS Care app.",
            },
            { type: "h", text: "Understanding the price" },
            {
                type: "p",
                text: "The price of gold jewellery generally combines the weight of gold at the day's rate for that purity, making charges for the craftsmanship, and GST. Always ask for a clear, itemised bill so every component is visible.",
            },
            { type: "h", text: "Before you pay, check" },
            {
                type: "ul",
                items: [
                    "The hallmark and HUID are present on the piece.",
                    "The weight and purity on the bill match the hallmark.",
                    "Stone weight is listed separately from gold weight.",
                    "Buy-back and exchange terms are explained in writing.",
                ],
            },
        ],
    },
    {
        id: "choosing-a-gemstone",
        category: "Gemstones",
        title: "How to Choose a Gemstone: Hardness, Treatments and Certification",
        excerpt:
            "Rubies, sapphires and emeralds are stunning, but each wears differently. Learn what to check before you commit.",
        date: "2026-11-10",
        readTime: "5 min read",
        image: "/image/webp/gemstone.webp",
        content: [
            {
                type: "p",
                text: "Colour stones add personality to jewellery, but no two gemstones are alike in durability or care. Choosing the right stone for how you will wear it matters as much as choosing the right colour.",
            },
            { type: "h", text: "Match the stone to the piece" },
            {
                type: "p",
                text: "Hardness is measured on the Mohs scale. Diamond sits at 10, while ruby and sapphire are at 9. Both are excellent for rings worn every day. Emerald is beautiful but can have natural internal features that make it more fragile, and opal and pearl are much softer. Softer stones are usually better in pendants and earrings, which face less knocking.",
            },
            { type: "h", text: "Ask about treatments" },
            {
                type: "p",
                text: "Many gemstones are routinely treated to improve their appearance. Heating of rubies and sapphires and oiling of emeralds are common and generally accepted when disclosed. What matters is that the treatment is disclosed, because it affects both value and how the stone should be cared for.",
            },
            { type: "h", text: "Insist on a report" },
            {
                type: "p",
                text: "A reliable gemstone report identifies the stone, its weight, and whether it is natural or treated. For significant purchases, it is the document that protects you.",
            },
            { type: "h", text: "Judge the stone yourself" },
            {
                type: "ul",
                items: [
                    "Look for even, lively colour rather than the darkest tone.",
                    "Check how the stone sparkles under both daylight and showroom light.",
                    "Choose well-proportioned cuts, which bring out the best in the stone.",
                    "Take your time. The right stone feels right when you see it.",
                ],
            },
        ],
    },
    {
        id: "custom-engagement-ring-process",
        category: "Custom Design",
        title: "How a Custom Engagement Ring Is Made: From First Idea to Final Polish",
        excerpt:
            "Designing a ring from scratch sounds daunting. Here is the process step by step, so you know exactly what to expect.",
        date: "2026-11-03",
        readTime: "4 min read",
        image: "/image/webp/ring1.webp",
        content: [
            {
                type: "p",
                text: "A custom ring starts with a story rather than a catalogue. Whether you have a sketch, a photo or just a feeling, the process turns your idea into a piece made only for you.",
            },
            { type: "h", text: "The journey, step by step" },
            {
                type: "ul",
                items: [
                    "Consultation: we discuss your style, budget, the wearer's lifestyle and any ideas or references you have.",
                    "Choosing the stone: we help you select a diamond or gemstone, with guidance on grading and certification.",
                    "Design and 3D preview: your design is drawn in CAD so you can see it from every angle before anything is made.",
                    "Refinement: proportions, setting height and band width are adjusted until you are happy.",
                    "Handcrafting: our artisans create the piece in your chosen metal and set the stone.",
                    "Finishing and handover: the ring is polished, checked and presented to you.",
                ],
            },
            { type: "h", text: "Tips before your first visit" },
            {
                type: "ul",
                items: [
                    "Collect a few images of designs you like, even if they differ.",
                    "Know the wearer's ring size, or a ring that fits them well.",
                    "Think about daily life. A high setting looks dramatic but can catch on things.",
                    "Decide a comfortable budget range so we can guide you well.",
                ],
            },
            {
                type: "p",
                text: "The time needed depends on the complexity of the design, so it is best to start well before your date.",
            },
        ],
    },
    {
        id: "wedding-jewellery-planning",
        category: "Wedding",
        title: "Wedding Jewellery Planning: A Simple Checklist for Brides and Grooms",
        excerpt:
            "From the engagement ring to the wedding bands and bridal set, plan your jewellery early and calmly with this checklist.",
        date: "2026-10-27",
        readTime: "4 min read",
        image: "/image/webp/bridal.webp",
        content: [
            {
                type: "p",
                text: "Wedding jewellery is often the most personal part of the preparation. Good planning keeps it enjoyable instead of stressful.",
            },
            { type: "h", text: "Start early" },
            {
                type: "p",
                text: "Custom pieces take time to design and make. Beginning the conversation several months before the wedding leaves room for changes and for resizing if needed.",
            },
            { type: "h", text: "Your planning checklist" },
            {
                type: "ul",
                items: [
                    "Fix a total jewellery budget, then divide it between the ring, bands and bridal set.",
                    "Plan the outfit first. The neckline and colour decide which necklace and earrings work best.",
                    "Balance one statement piece with lighter supporting pieces.",
                    "Choose matching wedding bands for the couple, with engraving if you wish.",
                    "Think about comfort. You will wear these pieces for many hours.",
                    "Decide whether to include a family heirloom, which can be reset into a modern design.",
                ],
            },
            { type: "h", text: "Before the big day" },
            {
                type: "p",
                text: "Try the complete look together with your outfit at least once. Confirm all the sizes, check that every stone is secure, and keep the bills, hallmark details and grading reports in one safe place.",
            },
        ],
    },
    {
        id: "jewellery-care-at-home",
        category: "Jewellery Care",
        title: "How to Care for Your Jewellery at Home: Gold, Silver, Diamonds and Pearls",
        excerpt:
            "Simple habits and safe home cleaning keep your jewellery shining for years, and tell you when to visit a jeweller.",
        date: "2026-10-20",
        readTime: "4 min read",
        image: "/image/webp/bracelet1.webp",
        content: [
            {
                type: "p",
                text: "Good jewellery lasts for generations, but only with sensible care. Most damage comes from everyday habits rather than accidents.",
            },
            { type: "h", text: "Everyday habits" },
            {
                type: "ul",
                items: [
                    "Put jewellery on last and take it off first. Perfume, hairspray and lotions dull metal and stones.",
                    "Remove it before swimming, bathing, exercising or cleaning. Chlorine and strong chemicals can damage gold and weaken settings.",
                    "Store pieces separately in soft pouches so they do not scratch each other.",
                ],
            },
            { type: "h", text: "Safe cleaning at home" },
            {
                type: "p",
                text: "For gold and diamond jewellery, soak in lukewarm water with a few drops of mild soap, brush gently with a soft brush, rinse, and dry with a soft cloth. For silver, use an anti-tarnish cloth and store it in an airtight pouch.",
            },
            { type: "h", text: "Take extra care with" },
            {
                type: "ul",
                items: [
                    "Pearls: wipe with a soft damp cloth only. Never soak them or use cleaners.",
                    "Emeralds, opals and other soft or treated stones: avoid ultrasonic cleaners and heat.",
                ],
            },
            { type: "h", text: "Visit your jeweller" },
            {
                type: "p",
                text: "Have your rings and pendants checked once a year. A loose prong or worn clasp is quick to fix, but expensive to fix after a stone has been lost.",
            },
        ],
    },
];