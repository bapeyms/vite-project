import type ISection from "../model/ISection";
import sections from "./ApiMock";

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