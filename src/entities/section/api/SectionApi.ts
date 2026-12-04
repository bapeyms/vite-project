import type ISection from "../model/ISection";

export default class SectionApi {
  static #cache: Record<string, ISection> = {};
  
  static getBySlug(slug: string): Promise<ISection> {
    return new Promise((resolve, reject) => {
      if (SectionApi.#cache[slug]) {
        resolve(SectionApi.#cache[slug]);
      }
      else {
        let section = sections.find(s => s.slug == slug);
        setTimeout(
          section 
          ? () => {
            SectionApi.#cache[slug] = section;
            resolve(section);
          }
          : () => reject("slug not found: " + slug),
        600);
      }
    });
  }
}

const sections: ISection[] = [
  {
    id: "desktops",
    slug: "desktops",
    title: "Desktops",
    description: "Desktop computers and all-in-one PCs",
    products: [
      {
        id: "desktops-1",
        title: "Dell Pro 2027 Desktop Tower 16GB DDR5 RAM 512GB SSD, Windows 11 Pro",
        description: "14th Gen Intel Core, Copilot AI, Wifi 6, Bluetooth, DisplyPort, Type-C, HDMI, for Business, Home & Productivity Computing",
        rating: 4.4,
        ratingCnt: 256,
        salesCnt: "400K+ bought in past month",
        banner: " Overall Pick",
        imageUrl: "/desktops-1.webp",
        versions: [],
      },
      {
        id: "desktops-2",
        title: "Dell Pro Tower Plus Business Desktop, Intel Core Ultra 7 265 (20-Core, up to 5.3GHz), 32GB DDR5 RAM, 1TB PCIe SSD, 3X DisplayPort Triple Monitor, Built-in DVD Drive, AI Copilot, Windows 11 Pro",
        rating: 4.4,
        ratingCnt: 13,
        salesCnt: "100K+ bought in past month",
        imageUrl: "/desktops-3.webp",
        versions: [],
      },
      {
        id: "desktops-3",
        title: "Lenovo IdeaCentre 24 8GB DDR5 512GB Home Office All-in-One Desktop Computer",
        description: "FHD IPS Display Intel 4-Core Processor N100 Office 365 WiFi 6 Bluetooth Keyboard & Mouse Windows 11 Home Video Editing",
        imageUrl: "/desktops-4.webp",
        versions: [],
      },
    ]
  },
  {
    id: "laptops",
    slug: "laptops",
    title: "Laptops",
    description: "Laptops for work, study and gaming",
    products: []
  },
  {
    id: "hard-drives",
    slug: "hard-drives",
    title: "Hard Drives",
    description: "Internal and external storage",
    products: [
      {
        id: "hard-drive-1",
        title: "Seagate 2TB Portable Hard Drive | USB 3.0 (STGX2000400)",
        description: "Everyday HDD storage. Plug-and-play backup. Windows & macOS. Adobe CC trial included. 1-Year Warranty",
        rating: 4.5,
        ratingCnt: 274900,
        salesCnt: "10K+ bought in past month",
        banner: " Overall Pick",
        imageUrl: "/hard-drive-1.webp",
        versions: [],
      },
      {
        id: "hard-drive-2",
        title: "SANDISK 1TB Extreme Portable SSD, Up to 2000MB/s Transfer Speeds-New Model",
        description: "External Solid State Drive, IP65 Water & Dust Resistant, Up to 3M Drop Protection, 256-bit AES Encryption, USB-C 3.2 Gen 2",
        rating: 4.7,
        ratingCnt: 240,
        salesCnt: "5K+ bought in past month",
        imageUrl: "/hard-drive-2.webp",
        versions: [],
      },
      {
        id: "hard-drive-3",
        title: "SANDISK 2TB Portable SSD, Up to 1000MB/s Read Speeds, Black (New Model)",
        description: "External Solid State Drive, Compatible with Laptops & Tablets, Up to 2M Drop Protection, Up to 5x faster than HDD Pocket Size",
        rating: 4.7,
        ratingCnt: 29,
        salesCnt: "6K+ bought in past month",
        banner: " Best Seller",
        imageUrl: "/hard-drive-3.webp",
        versions: [],
      },
      {
        id: "hard-drive-4",
        title: "WD 20TB Elements Desktop External Hard Drive, USB 3.0 drive for plug-and-play storage - WDBWLG0200HBK-NESN",
        rating: 4.1,
        ratingCnt: 1100,
        salesCnt: "9K+ bought in past month",
        imageUrl: "/hard-drive-4.webp",
        versions: [],
      }
    ]
  },
  {
    id: "pc-accessories",
    slug: "pc-accessories",
    title: "PC Accessories",
    description: "Keyboards, mice, monitors and more",
    products: []
  },

  {
    id: "chanel",
    slug: "chanel",
    title: "Chanel",
    description: "15% off select Chanel items",
    products: []
  },
  {
    id: "louis-vuitton",
    slug: "louis-vuitton",
    title: "Louis Vuitton",
    description: "15% off select Louis Vuitton items",
    products: []
  },
  {
    id: "dior",
    slug: "dior",
    title: "Dior",
    description: "15% off select Dior items",
    products: []
  },
  {
    id: "fendi",
    slug: "fendi",
    title: "Fendi",
    description: "15% off select Fendi items",
    products: []
  },

  {
    id: "moon-boot",
    slug: "moon-boot",
    title: "Moon Boot",
    description: "Iconic winter boots and apres-ski style",
    products: []
  },
  {
    id: "perfect-moment",
    slug: "perfect-moment",
    title: "Perfect Moment",
    description: "Luxury ski and winter sportswear",
    products: []
  },
  {
    id: "altuzarra",
    slug: "altuzarra",
    title: "Altuzarra",
    description: "Modern designer ready-to-wear",
    products: []
  },
  {
    id: "dr-barbara-sturm",
    slug: "dr-barbara-sturm",
    title: "Dr. Barbara Sturm",
    description: "Luxury skin care and anti-aging products",
    products: []
  },

  {
    id: "skin-care",
    slug: "skin-care",
    title: "Skin Care",
    description: "Cleansers, serums, moisturizers and masks",
    products: []
  },
  {
    id: "hair-care",
    slug: "hair-care",
    title: "Hair Care",
    description: "Shampoos, conditioners and styling products",
    products: []
  },
  {
    id: "makeup",
    slug: "makeup",
    title: "Makeup",
    description: "Face, eyes and lips essentials",
    products: [
      {
        id: "makeup-1",
        title: "Maybelline Instant Age Rewind Eraser Dark Circles Multi-Use Concealer",
        description: "Use to Conceal, Contour, and Correct, Crease-Resistant Makeup Formula for Under Eyes and Dark Spots, Up to 12HRs of Wear",
        rating: 4.4,
        ratingCnt: 246600,
        salesCnt: "20K+ bought in past month",
        banner: " Best Seller",
        imageUrl: "/makeup-1.webp",
        versions: [
          {
            id: "makeup-1-version-1",
            color: "Fair",
            titleAddon: ", 100",
            price: 9.99,
            stock: 10,
            colorHex: "#c4b0a0"
          },
          {
            id: "makeup-1-version-2",
            color: "Ivory",
            titleAddon: ", 110",
            price: 9.99,
            stock: 10,
            colorHex: "#b5a595"
          },
          {
            id: "makeup-1-version-3",
            color: "Light",
            titleAddon: ", 115",
            price: 9.99,
            stock: 10,
            colorHex: "#e8bfa0"
          },
          {
            id: "makeup-1-version-4",
            color: "Medium",
            titleAddon: ", 130",
            price: 9.99,
            stock: 10,
            colorHex: "#d4a584"
          },
          {
            id: "makeup-1-version-5",
            color: "Brightener",
            titleAddon: ", 160",
            price: 9.99,
            stock: 10,
            colorHex: "#e5a890"
          },
          {
            id: "makeup-1-version-6",
            color: "Honey",
            titleAddon: ", 140",
            price: 9.99,
            stock: 10,
            colorHex: "#e0b070"
          },
        ],
      }
    ]
  },
  {
    id: "fragrance",
    slug: "fragrance",
    title: "Fragrance",
    description: "Perfumes and colognes for every occasion",
    products: []
  },

  {
    id: "women-boots",
    slug: "women-boots",
    title: "Women Boots",
    description: "Up to 50% off women's boots",
    products: []
  },
  {
    id: "men-boots",
    slug: "men-boots",
    title: "Men Boots",
    description: "Up to 50% off men's boots",
    products: []
  },
  {
    id: "girls-boots",
    slug: "girls-boots",
    title: "Girls Boots",
    description: "Up to 50% off girls' boots",
    products: []
  },
  {
    id: "boys-boots",
    slug: "boys-boots",
    title: "Boys Boots",
    description: "Up to 50% off boys' boots",
    products: []
  },
  {
    id: "jewelry",
    slug: "jewelry",
    title: "Jewelry",
    description: "Necklaces, bracelets, rings and earrings",
    products: [
      {
        id: "jewelry-1",
        title: "9.25 Ct Natural Diamond Necklace, 9K/10K/14K/18K",
        description: "HRD Certified, SI1 Clarity, G-H Color, 9.25 Ct Marquise Natural Diamond Necklace for Women, Solid 9K/10K/14K/18K Gold",
        imageUrl: "/jewelry-1.webp",
        versions: [
          {
            id: "jewelry-1-version-1",
            color: "18K White Gold",
            titleAddon: " White Gold",
            price: 41340.00,
            stock: 10,
            colorHex: "#c4b0a0"
          },
          {
            id: "jewelry-1-version-2",
            color: "9K Rose Gold",
            titleAddon: " Rose Gold",
            price: 23687.00,
            stock: 10,
            colorHex: "#b5a595"
          },
          {
            id: "jewelry-1-version-3",
            color: "9K White Gold",
            titleAddon: " White Gold",
            price: 23687.00,
            stock: 10,
            colorHex: "#e8bfa0"
          },
          {
            id: "jewelry-1-version-4",
            color: "18K Yellow Gold",
            titleAddon: " Yellow Gold",
            price: 41340.00,
            stock: 10,
            colorHex: "#d4a584"
          }
        ],
      }
    ]
  },
  {
    id: "handbags",
    slug: "handbags",
    title: "Handbags",
    description: "Designer handbags and purses",
    products: []
  },
  {
    id: "footwear",
    slug: "footwear",
    title: "Footwear",
    description: "Shoes and boots for every occasion",
    products: []
  },
  {
    id: "beauty",
    slug: "beauty",
    title: "Beauty",
    description: "Makeup, skincare, and haircare products",
    products: []
  }
];