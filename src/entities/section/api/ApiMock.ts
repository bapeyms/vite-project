import type ISection from "../model/ISection";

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
        salesCnt: 400000,
        banner: " Overall Pick",
        imageUrl: "/desktops-1.webp",
        price: 34000,
        stock: 12,
        versions: [],
      },
      {
        id: "desktops-2",
        title: "Dell Pro Tower Plus Business Desktop, Intel Core Ultra 7 265 (20-Core, up to 5.3GHz), 32GB DDR5 RAM, 1TB PCIe SSD, 3X DisplayPort Triple Monitor, Built-in DVD Drive, AI Copilot, Windows 11 Pro",
        rating: 4.4,
        ratingCnt: 13,
        salesCnt: 100000,
        imageUrl: "/desktops-3.webp",
        price: 56000,
        stock: 11,
        versions: [],
      },
      {
        id: "desktops-3",
        title: "Lenovo IdeaCentre 24 8GB DDR5 512GB Home Office All-in-One Desktop Computer",
        description: "FHD IPS Display Intel 4-Core Processor N100 Office 365 WiFi 6 Bluetooth Keyboard & Mouse Windows 11 Home Video Editing",
        imageUrl: "/desktops-4.webp",
        price: 45000,
        stock: 4,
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
        salesCnt: 10000,
        banner: " Overall Pick",
        imageUrl: "/hard-drive-1.webp",
        price: 25000,
        stock: 12,
        versions: [],
      },
      {
        id: "hard-drive-2",
        title: "SANDISK 1TB Extreme Portable SSD, Up to 2000MB/s Transfer Speeds-New Model",
        description: "External Solid State Drive, IP65 Water & Dust Resistant, Up to 3M Drop Protection, 256-bit AES Encryption, USB-C 3.2 Gen 2",
        rating: 4.7,
        ratingCnt: 240,
        salesCnt: 5000,
        imageUrl: "/hard-drive-2.webp",
        price: 12000,
        stock: 12,
        versions: [],
      },
      {
        id: "hard-drive-3",
        title: "SANDISK 2TB Portable SSD, Up to 1000MB/s Read Speeds, Black (New Model)",
        description: "External Solid State Drive, Compatible with Laptops & Tablets, Up to 2M Drop Protection, Up to 5x faster than HDD Pocket Size",
        rating: 4.7,
        ratingCnt: 29,
        salesCnt: 6000,
        banner: " Best Seller",
        imageUrl: "/hard-drive-3.webp",
        price: 8000,
        stock: 12,
        versions: [],
      },
      {
        id: "hard-drive-4",
        title: "WD 20TB Elements Desktop External Hard Drive, USB 3.0 drive for plug-and-play storage - WDBWLG0200HBK-NESN",
        rating: 4.1,
        ratingCnt: 1100,
        salesCnt: 9000,
        imageUrl: "/hard-drive-4.webp",
        price: 12000,
        stock: 12,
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
        salesCnt: 20000,
        banner: " Best Seller",
        imageUrl: "/makeup-1.webp",
        versions: [
          {
            id: "makeup-1-version-1",
            color: "#c4b0a0",
            titleAddon: ", 100",
            price: 9.99,
            stock: 10
          },
          {
            id: "makeup-1-version-2",
            color: "#b5a595",
            titleAddon: ", 110",
            price: 9.99,
            stock: 10,
          },
          {
            id: "makeup-1-version-3",
            color: "#e8bfa0",
            titleAddon: ", 115",
            price: 9.99,
            stock: 10
          },
          {
            id: "makeup-1-version-4",
            color: "#d4a584",
            titleAddon: ", 130",
            price: 9.99,
            stock: 10,
          },
          {
            id: "makeup-1-version-5",
            color: "#e5a890",
            titleAddon: ", 160",
            price: 9.99,
            stock: 10
          },
          {
            id: "makeup-1-version-6",
            color: "#e0b070",
            titleAddon: ", 140",
            price: 9.99,
            stock: 10
          },
        ],
      },
      {
      id: "makeup-2",
      title: "Maybelline Lash Sensational Sky High Mascara, Volumizing",
      description: "Lengthening, Defining, Curling, Multiplying, Buildable Mascara Formula, Up to 24HR Wear",
      rating: 4.5,
      ratingCnt: 194068,
      salesCnt: 30000,
      banner: "#1 Best Seller",
      imageUrl: "/makeup-3.webp",
      versions: [
        {
          id: "makeup-2-version-1",
          color: "#111111",
          titleAddon: ", Blackest Black",
          price: 14.85,
          stock: 10
        },
        {
          id: "makeup-2-version-2",
          color: "#3b3fd1",
          titleAddon: ", Blue Mist",
          price: 16.97,
          stock: 10
        },
        {
          id: "makeup-2-version-3",
          color: "#2b2b2b",
          titleAddon: ", Very Black",
          price: 16.95,
          stock: 10
        },
        {
          id: "makeup-2-version-4",
          color: "#7a2a55",
          titleAddon: ", Burgundy Haze",
          price: 10.82,
          stock: 10
        },
        {
          id: "makeup-2-version-5",
          color: "#2f5d3a",
          titleAddon: ", Forest Green",
          price: 10.09,
          stock: 10
        },
        {
          id: "makeup-2-version-6",
          color: "#4a2d6b",
          titleAddon: ", Deep Plum",
          price: 7.10,
          stock: 10
        },
      ],
    },
    {
      id: "makeup-3",
      title: "e.l.f. Monochromatic Multi Stick, Cream-to-Powder",
      description: "Creamy & Blendable for Eyes, Lips & Cheeks, Adds Shimmer, Lightweight Buildable Finish, Travel-Friendly, Vegan & Cruelty-Free",
      rating: 4.4,
      ratingCnt: 100684,
      salesCnt: 8000,
      banner: "Amazon's Choice",
      imageUrl: "/makeup-2.webp",
      versions: [
        {
          id: "makeup-3-version-1",
          color: "#dc828a",
          titleAddon: ", Dazzling Peony",
          price: 12.65,
          stock: 10
        },
        {
          id: "makeup-3-version-2",
          color: "#b05a50",
          titleAddon: ", Spicy Mocha",
          price: 12.94,
          stock: 10
        },
        {
          id: "makeup-3-version-3",
          color: "#e0605c",
          titleAddon: ", Coral Crush",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-version-4",
          color: "#d98578",
          titleAddon: ", Pretty Peach",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-version-5",
          color: "#d98e66",
          titleAddon: ", Golden Apricot",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-version-6",
          color: "#8f0a14",
          titleAddon: ", Berry Wine",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-version-7",
          color: "#a8283c",
          titleAddon: ", Cherry Red",
          price: 5.98,
          stock: 10
        },
      ],
    },
    {
      id: "makeup-4",
      title: "NYX PROFESSIONAL MAKEUP Buttermelt Powder Blush",
      description: "Fade and Transfer-Resistant Blush, Up to 12HR Make Up Wear, Vegan Formula",
      rating: 4.6,
      ratingCnt: 15523,
      salesCnt: 5000,
      banner: "Amazon's Choice",
      imageUrl: "/makeup-4.webp",
      versions: [
        {
          id: "makeup-4-version-1",
          color: "#c25a6a",
          titleAddon: ", 06 For The Butta",
          price: 19.97,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-version-2",
          color: "#f05fb0",
          titleAddon: ", 02 Butta Than Ever",
          price: 21.69,
          stock: 10,
          imageUrl: "/makeup-4-version-2.jpg"
        },
        {
          id: "makeup-4-version-3",
          color: "#f58fb5",
          titleAddon: ", 03 Butta Together",
          price: 21.99,
          stock: 10,
          imageUrl: "/makeup-4-version-3.jpg"
        },
        {
          id: "makeup-4-version-4",
          color: "#f4636a",
          titleAddon: ", 04 Butta Cup",
          price: 21.15,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-version-5",
          color: "#e2447c",
          titleAddon: ", 05 Butta Off",
          price: 19.97,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-version-6",
          color: "#e8456f",
          titleAddon: ", 07 Butta Me Up",
          price: 21.49,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-version-7",
          color: "#d0605a",
          titleAddon: ", 08 Butta Fly",
          price: 19.95,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-version-8",
          color: "#b8374a",
          titleAddon: ", 09 Butta Rouge",
          price: 19.97,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
      ],
    },
    {
      id: "makeup-5",
      title: "Maybelline Lash Sensational Sky High Mascara, Volumizing",
      description: "Lengthening, Defining, Curling, Multiplying, Buildable Mascara Formula, Up to 24HR Wear",
      rating: 4.5,
      ratingCnt: 194068,
      salesCnt: 30000,
      banner: "#1 Best Seller",
      imageUrl: "/makeup-3.webp",
      versions: [
        {
          id: "makeup-2-1-version-1",
          color: "#111111",
          titleAddon: ", Blackest Black",
          price: 14.85,
          stock: 10
        },
        {
          id: "makeup-2-1-version-2",
          color: "#3b3fd1",
          titleAddon: ", Blue Mist",
          price: 16.97,
          stock: 10
        },
        {
          id: "makeup-2-1-version-3",
          color: "#2b2b2b",
          titleAddon: ", Very Black",
          price: 16.95,
          stock: 10
        },
        {
          id: "makeup-2-1-version-4",
          color: "#7a2a55",
          titleAddon: ", Burgundy Haze",
          price: 10.82,
          stock: 10
        },
        {
          id: "makeup-2-1-version-5",
          color: "#2f5d3a",
          titleAddon: ", Forest Green",
          price: 10.09,
          stock: 10
        },
        {
          id: "makeup-2-1-version-6",
          color: "#4a2d6b",
          titleAddon: ", Deep Plum",
          price: 7.10,
          stock: 10
        },
      ],
    },
    {
      id: "makeup-6",
      title: "e.l.f. Monochromatic Multi Stick, Cream-to-Powder",
      description: "Creamy & Blendable for Eyes, Lips & Cheeks, Adds Shimmer, Lightweight Buildable Finish, Travel-Friendly, Vegan & Cruelty-Free",
      rating: 4.4,
      ratingCnt: 100684,
      salesCnt: 8000,
      banner: "Amazon's Choice",
      imageUrl: "/makeup-2.webp",
      versions: [
        {
          id: "makeup-3-1-version-1",
          color: "#dc828a",
          titleAddon: ", Dazzling Peony",
          price: 12.65,
          stock: 10
        },
        {
          id: "makeup-3-1-version-2",
          color: "#b05a50",
          titleAddon: ", Spicy Mocha",
          price: 12.94,
          stock: 10
        },
        {
          id: "makeup-3-1-version-3",
          color: "#e0605c",
          titleAddon: ", Coral Crush",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-1-version-4",
          color: "#d98578",
          titleAddon: ", Pretty Peach",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-1-version-5",
          color: "#d98e66",
          titleAddon: ", Golden Apricot",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-1-version-6",
          color: "#8f0a14",
          titleAddon: ", Berry Wine",
          price: 6.00,
          stock: 10
        },
        {
          id: "makeup-3-1-version-7",
          color: "#a8283c",
          titleAddon: ", Cherry Red",
          price: 5.98,
          stock: 10
        },
      ],
    },
    {
      id: "makeup-7",
      title: "NYX PROFESSIONAL MAKEUP Buttermelt Powder Blush",
      description: "Fade and Transfer-Resistant Blush, Up to 12HR Make Up Wear, Vegan Formula",
      rating: 4.6,
      ratingCnt: 15523,
      salesCnt: 5000,
      banner: "Amazon's Choice",
      imageUrl: "/makeup-4.webp",
      versions: [
        {
          id: "makeup-4-1-version-1",
          color: "#c25a6a",
          titleAddon: ", 06 For The Butta",
          price: 19.97,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-1-version-2",
          color: "#f05fb0",
          titleAddon: ", 02 Butta Than Ever",
          price: 21.69,
          stock: 10,
          imageUrl: "/makeup-4-version-2.jpg"
        },
        {
          id: "makeup-4-1-version-3",
          color: "#f58fb5",
          titleAddon: ", 03 Butta Together",
          price: 21.99,
          stock: 10,
          imageUrl: "/makeup-4-version-3.jpg"
        },
        {
          id: "makeup-4-1-version-4",
          color: "#f4636a",
          titleAddon: ", 04 Butta Cup",
          price: 21.15,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-1-version-5",
          color: "#e2447c",
          titleAddon: ", 05 Butta Off",
          price: 19.97,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-1-version-6",
          color: "#e8456f",
          titleAddon: ", 07 Butta Me Up",
          price: 21.49,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-1-version-7",
          color: "#d0605a",
          titleAddon: ", 08 Butta Fly",
          price: 19.95,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
        {
          id: "makeup-4-1-version-8",
          color: "#b8374a",
          titleAddon: ", 09 Butta Rouge",
          price: 19.97,
          stock: 10,
          imageUrl: "/makeup-4.webp"
        },
      ],
    },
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
            color: "#c4b0a0",
            titleAddon: " White Gold",
            price: 41340.00,
            stock: 10
          },
          {
            id: "jewelry-1-version-2",
            color: "#b5a595",
            titleAddon: " Rose Gold",
            price: 23687.00,
            stock: 10
          },
          {
            id: "jewelry-1-version-3",
            color: "#e8bfa0",
            titleAddon: " White Gold",
            price: 23687.00,
            stock: 10
          },
          {
            id: "jewelry-1-version-4",
            color: "#d4a584",
            titleAddon: " Yellow Gold",
            price: 41340.00,
            stock: 10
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

export default sections;