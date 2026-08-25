import shopInfo from "./shopInfo";

// Homepage hero slider slides — jewellery photography with promo badges,
// styled like a jewellery-brand ad campaign. Swap `image` with real
// showroom / campaign photography whenever available.
const heroSlides = [
  {
    id: 1,
    badge: "25+ Years of Trust",
    eyebrow: shopInfo.nameMr,
    titleMr: "परंपरेची शान,",
    titleGold: "विश्वासाची ओळख",
    subtitle: "Timeless Jewellery Crafted with Trust & Tradition",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1000&q=80",
    ctaPrimary: { label: "Explore Collections", to: "/collections" },
    ctaSecondary: { label: "Enquire Now", to: "/contact" },
  },
  {
    id: 2,
    badge: "New Bridal Edit",
    eyebrow: "Bridal Collection 2026",
    titleMr: "स्वप्नातील दागिने,",
    titleGold: "तुमच्या खास दिवसासाठी",
    subtitle: "Exquisite bridal sets designed to become tomorrow's heirlooms",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=1000&q=80",
    ctaPrimary: { label: "View Bridal Collection", to: "/collections/bridal" },
    ctaSecondary: { label: "Book a Visit", to: "/contact" },
  },
  {
    id: 3,
    badge: "100% BIS Hallmarked",
    eyebrow: "Certified Purity",
    titleMr: "गुणवत्ता, शुद्धता आणि",
    titleGold: "प्रामाणिकपणाची हमी",
    subtitle: "100% BIS Hallmarked jewellery with transparent, honest pricing",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1000&q=80",
    ctaPrimary: { label: "Today's Rates", to: "/todays-rates" },
    ctaSecondary: { label: "Our Achievements", to: "/achievements" },
  },
  {
    id: 4,
    badge: "Festive Special",
    eyebrow: "Diamond Edit",
    titleMr: "चमक जी राहील,",
    titleGold: "आयुष्यभर सोबत",
    subtitle: "Certified diamond jewellery with brilliant cuts and lasting sparkle",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=80",
    ctaPrimary: { label: "Shop Diamonds", to: "/collections/diamond" },
    ctaSecondary: { label: "WhatsApp Us", to: "/contact" },
  },
];

export default heroSlides;
