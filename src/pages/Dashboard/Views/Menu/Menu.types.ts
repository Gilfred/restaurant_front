import type {
  MenuFamille,
  MenuFamilleImage,
  MenuCategorie,
  MenuRepas,
  MenuBoissonFamille,
  MenuBoisson,
} from "../../../../types/menu";

export interface RawCategoryObject {
  id?: string;
  nom?: string;
  name?: string;
  ordre?: number;
  menuFamilleId?: string;
  menu_famille_id?: string;
  familleId?: string;
  famille_id?: string;
  familleNom?: string;
  famille_nom?: string;
  famille?: string | { id?: string; nom?: string };
}

export type CategoryItem = string | RawCategoryObject;

export interface RawMenuImageObject {
  id?: string;
  public_id?: string;
  familleId?: string;
  famille_id?: string;
  imageUrl?: string;
  image_url?: string;
  url?: string;
  src?: string;
  ordre?: number;
}

export type RawMenuImage = string | RawMenuImageObject;

export interface MenuFamilleExtended extends MenuFamille {
  familleImages?: RawMenuImage[];
  famille_images?: RawMenuImage[];
  images_urls?: RawMenuImage[];
  imageUrls?: RawMenuImage[];
}

export interface MenuRepasExtended extends MenuRepas {
  nomRepas?: string;
  nom?: string;
  prix?: number;
  categorie?: string;
  restaurantId?: string;
}

export interface MenuBoissonFamilleExtended extends MenuBoissonFamille {
  familleImages?: RawMenuImage[];
  images_urls?: RawMenuImage[];
  boissonImages?: RawMenuImage[];
  boissonList?: MenuBoissonExtended[];
}

export interface MenuBoissonExtended extends MenuBoisson {
  nom?: string;
  familleId?: string;
  menu_boisson_famille_id?: string;
  menuBoissonFamille?: { id?: string };
  restaurantId?: string;
}

export interface ApiErrorShape {
  response?: {
    data?: {
      detail?: string | Array<{ msg?: string }>;
      message?: string;
    };
  };
}

export const getMenuErrorMessage = (err: unknown, fallback: string): string => {
  const apiErr = err as ApiErrorShape;
  const detail = apiErr?.response?.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    return detail.map((d) => d.msg || JSON.stringify(d)).join(" ; ");
  }
  if (apiErr?.response?.data?.message) return apiErr.response.data.message;
  return fallback;
};

export const normalizeFamilleImages = (famille: MenuFamilleExtended): MenuFamilleImage[] => {
  const rawImages: RawMenuImage[] =
    famille.images ||
    famille.familleImages ||
    famille.famille_images ||
    famille.images_urls ||
    famille.imageUrls ||
    [];

  return (Array.isArray(rawImages) ? rawImages : [])
    .map((img, idx): MenuFamilleImage => {
      if (typeof img === "string") {
        return { id: `img-${famille.id}-${idx}`, familleId: famille.id, imageUrl: img, ordre: idx };
      }
      return {
        id: String(img?.id || img?.public_id || `img-${famille.id}-${idx}`),
        familleId: String(img?.familleId || img?.famille_id || famille.id),
        imageUrl: String(img?.imageUrl || img?.image_url || img?.url || img?.src || ""),
        ordre: img?.ordre ?? idx,
        public_id: img?.public_id,
      };
    })
    .filter((img) => Boolean(img.imageUrl));
};

export interface NormalizedBoissonImage {
  id: string;
  url: string;
  public_id?: string;
}

export const normalizeBoissonFamilleImages = (
  famille: MenuBoissonFamilleExtended
): NormalizedBoissonImage[] => {
  const rawImages: RawMenuImage[] =
    famille.images ||
    famille.familleImages ||
    famille.images_urls ||
    famille.boissonImages ||
    [];

  return (Array.isArray(rawImages) ? rawImages : [])
    .map((img, idx): NormalizedBoissonImage => {
      if (typeof img === "string") {
        return { id: `bimg-${famille.id}-${idx}`, url: img };
      }
      return {
        id: String(img?.id || img?.public_id || `bimg-${famille.id}-${idx}`),
        url: String(img?.url || img?.imageUrl || img?.image_url || img?.src || ""),
        public_id: img?.public_id,
      };
    })
    .filter((img) => Boolean(img.url));
};

export const toMenuCategorie = (cat: RawCategoryObject, fallbackLabel: string): MenuCategorie => ({
  id: String(cat.id || ""),
  nom: String(cat.nom || fallbackLabel),
  ordre: cat.ordre ?? 0,
  menuFamilleId: String(cat.menuFamilleId || ""),
});
