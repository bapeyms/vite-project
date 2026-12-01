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
  }
];