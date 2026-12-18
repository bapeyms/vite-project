import type ISection from "../model/ISection";
import sections from "./ApiMock";

export default class SectionApi {
  static #cache: Record<string, ISection> = {};
  
  static getBySlug(slug: string, page: number = 1, pageSize: number = 3): Promise<ISection> {
    return new Promise((resolve, reject) => {
      const respond = (section: ISection) => {
      const totalItems = section.products.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      const safePage = Math.min(Math.max(1, page), totalPages);
      const start = pageSize * (safePage - 1);
      
      resolve({
        ...section,
        products: section.products.slice(start, start + pageSize),
        pagination: { page: safePage, totalPages, pageSize, totalItems }
      });
    };

    const cached = SectionApi.#cache[slug];
    if (cached) {
      respond(cached);
      return;
    }

    const section = sections.find(s => s.slug === slug);
    setTimeout(() => {
      if (!section) {
        reject("slug not found: " + slug);
        return;
      }
      SectionApi.#cache[slug] = section;
      respond(section);
    }, 600);
  });
}
}