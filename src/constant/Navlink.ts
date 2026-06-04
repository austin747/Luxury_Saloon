export interface DropdownItem {
  label: string;
  href?: string;
}

export interface DropdownSection {
  heading?: string;
  items: DropdownItem[];
}

export interface NavItem {
  label: string;
  href: string;
  key: string;
  dropdown?: DropdownSection[];
}

export const NAV_LINKS: NavItem[] = [
  {
    label: "OUR SALON",
    href: "#salon",
    key: "salon",
    dropdown: [
      {
        items: [
          { label: "Mayfair", href: "#mayfair" },
          { label: "Meet Jo", href: "#meet-jo" },
          { label: "Meet the team", href: "#team" },
        ],
      },
    ],
  },
  {
    label: "MAKE A BOOKING",
    href: "#booking",
    key: "booking",
  },
  {
    label: "SERVICES",
    href: "#services",
    key: "services",
    dropdown: [
      { heading: "COLOUR SERVICES", items: [{ label: "Colour", href: "#colour" }] },
      { heading: "STYLING", items: [{ label: "Styling", href: "#styling" }] },
      { heading: "HAIR EXTENSIONS", items: [{ label: "Hair Extensions", href: "#extensions" }] },
      {
        heading: "CONDITIONING",
        items: [
          { label: "Hair Treatments", href: "#treatments" },
          { label: "Keratin & Botox", href: "#keratin" },
        ],
      },
      {
        heading: "FACE & BODY",
        items: [
          { label: "Beauty", href: "#beauty" },
          { label: "Manicure & Pedicure", href: "#nails" },
        ],
      },
       {
        heading: "Bridal Hair",
        items: [
        ],
      },
    ],
  },
  {
  label: "SHOP",
  href: "#shop",
  key: "shop",
  dropdown: [
    {
      heading: "HAIR TYPE",
      items: [
        { label: "Coloured Hair", href: "#" },
        { label: "Curly Hair", href: "#" },
        { label: "Dry Hair", href: "#" },
        { label: "Damaged Hair", href: "#" },
        { label: "Fine Hair", href: "#" },
        { label: "Textured Hair", href: "#" },
        { label: "Oily Hair", href: "#" },
        { label: "Thinning Hair", href: "#" },
      ],
    },
    {
      heading: "ALL PRODUCTS",
      items: [
        { label: "Viviscal Professional", href: "#" },
        { label: "Kent Brushes", href: "#" },
        { label: "VERDILAB", href: "#" },
        { label: "K18", href: "#" },
      ],
    },
    {
      heading: "JO HANSFORD",
      items: [
        { label: "Shampoo", href: "#" },
        { label: "Conditioners", href: "#" },
        { label: "Treatments & Styling", href: "#" },
      ],
    },
    {
      heading: "SHU UEMURA",
      items: [
        { label: "Shampoo", href: "#" },
        { label: "Conditioners", href: "#" },
        { label: "Treatments & Styling", href: "#" },
      ],
    },
    {
      heading: "KÉRASTASE",
      items: [
        { label: "Shampoo", href: "#" },
        { label: "Conditioners", href: "#" },
        { label: "Treatments & Styling", href: "#" },
      ],
    },
    {
      heading: "L'OREAL",
      items: [
        { label: "Tecni Art", href: "#" },
        { label: "Metal Detox", href: "#" },
      ],
    },
    {
      heading: "GLOWWA",
      items: [],
    },
  ],
},

  { label: "BLOG", href: "#blog", key: "blog" },
  { label: "PRESS", href: "#press", key: "press" },
  { label: "GIFT VOUCHERS", href: "#gift", key: "gift" },
  {
    label: "CONTACT",
    href: "#contact",
    key: "contact",
    dropdown: [
      {
        items: [
          { label: "TRAINING MODELS", href: "#training" },
          { label: "LEAVE US A REVIEW", href: "#review" },
        ],
      },
    ],
  },
];

export const ANNOUNCEMENT =
  "HAIR CARE AT JO HANSFORD — JO HANSFORD, KÉRASTASE, SHU UEMURA, Glowwa, veridlab";

export const ANNOUNCEMENT_HREF =
  "https://johansford.com/collections/shop";

export const NavLink = {
  NAV_LINKS, 
  ANNOUNCEMENT,
  ANNOUNCEMENT_HREF
};