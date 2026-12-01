import type ISection from "../model/ISection";

export default class SectionApi {
  static getBySlug(slug: string): Promise<ISection> {
    return new Promise((resolve, reject) => {
      let section = sections.find(s => s.slug == slug);
      setTimeout(() => section
        ? resolve(section)
        : reject("slug not found: " + slug),
        600);
    });
  }
}

const sections: ISection[] = [
  {
    id: "desktops",
    slug: "desktops",
    title: "Desktops",
    description: "Desktop computers and all-in-one PCs",
    products: []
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
    products: []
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
    products: []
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
  }
];