import React, { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Upload,
  CheckCircle2,
  X,
  Loader2,
  FolderPlus,
  Utensils,
  Wine,
  Layers,
  Sparkles,
  Settings,
  Eye,
} from "lucide-react";
import {
  getPublicMenuDisplay,
  listFamilles,
  createFamille,
  updateFamille,
  deleteFamille,
  uploadMenuImage,
  updateFamilleImage,
  deleteFamilleImage,
  listAvailableCategories,
  listCategoryNoms,
  createMenuCategorie,
  updateMenuCategorie,
  deleteMenuCategorie,
  createMenuRepas,
  updateMenuRepas,
  deleteMenuRepas,
  listMenuBoissonFamilles,
  createMenuBoissonFamille,
  updateMenuBoissonFamille,
  deleteMenuBoissonFamille,
  uploadMenuBoissonFamilleImage,
  listMenuBoissonFamilleImages,
  deleteMenuBoissonImage,
  createMenuBoisson,
  updateMenuBoisson,
  deleteMenuBoisson,
} from "../../../services/menu.service";
import { getMeRestaurant } from "../../../services/restaurant.service";
import { listRepas } from "../../../services/repas.service";
import { listBoissons } from "../../../services/boisson.service";
import type {
  MenuFamille,
  MenuFamilleCreate,
  MenuFamilleUpdate,
  MenuFamilleImage,
  MenuCategorie,
  MenuRepas,
  MenuBoissonFamille,
  MenuBoisson,
  MenuDisplayRestaurantItem,
  MenuDisplayBoissonItem,
} from "../../../types/menu";
import type { RepasResponse } from "../../../types/repas";
import type { BoissonResponse } from "../../../types/boisson";
import { parseRestaurantDisplayData } from "../../PublicMenu/PublicMenu";
import type { RestaurantDisplay } from "../../PublicMenu/PublicMenu.types";
import {
  getMenuErrorMessage,
  type CategoryItem,
  type MenuBoissonExtended,
  type MenuBoissonFamilleExtended,
  type MenuFamilleExtended,
  type MenuRepasExtended,
} from "./Menu/Menu.types";
import { MenuFamillesTab } from "./Menu/MenuFamillesTab";
import { MenuCategoriesTab } from "./Menu/MenuCategoriesTab";
import { MenuRepasTab } from "./Menu/MenuRepasTab";
import { MenuBoissonsTab } from "./Menu/MenuBoissonsTab";
import { MenuPreviewTab } from "./Menu/MenuPreviewTab";
import { EditImageModal, FamilleModal, UploadImageModal } from "./Menu/MenuFamilleModals";
import {
  BoissonFamilleModal,
  BoissonImageUploadModal,
  CategorieModal,
  MenuBoissonModal,
  MenuRepasModal,
} from "./Menu/MenuCatalogModals";

export const MenuView: React.FC = () => {
  // Top-level mode: "gestion" | "apercu"
  const [topMode, setTopMode] = useState<"gestion" | "apercu">("gestion");

  // Sub-tab under "gestion": "familles" | "categories" | "repas" | "boissons"
  const [gestionTab, setGestionTab] = useState<"familles" | "categories" | "repas" | "boissons">("familles");

  // Filter category state
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("");

  // Data states
  const [familles, setFamilles] = useState<MenuFamille[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [categoryNoms, setCategoryNoms] = useState<string[]>([]);
  const [loadingCategoryNoms, setLoadingCategoryNoms] = useState<boolean>(false);
  const [allRestaurantRepas, setAllRestaurantRepas] = useState<RepasResponse[]>([]);
  const [allRestaurantBoissons, setAllRestaurantBoissons] = useState<BoissonResponse[]>([]);
  const [displayRestaurant, setDisplayRestaurant] = useState<RestaurantDisplay | null>(null);

  // Beverage Familles state
  const [boissonFamilles, setBoissonFamilles] = useState<MenuBoissonFamille[]>([]);

  // Menu items parsed from display
  const [menuRepasItems, setMenuRepasItems] = useState<MenuRepasExtended[]>([]);
  const [menuBoissonItems, setMenuBoissonItems] = useState<MenuBoissonExtended[]>([]);

  // Feedback states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // --- Modal States ---
  const [isFamilleModalOpen, setIsFamilleModalOpen] = useState(false);
  const [editingFamille, setEditingFamille] = useState<MenuFamille | null>(null);
  const [familleNom, setFamilleNom] = useState("");
  const [familleOrdre, setFamilleOrdre] = useState<number>(0);

  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFamilleForUpload, setSelectedFamilleForUpload] = useState<string>("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadOrdre, setUploadOrdre] = useState<number>(0);

  const [isEditImageModalOpen, setIsEditImageModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<MenuFamilleImage | null>(null);
  const [editImageFile, setEditImageFile] = useState<File | null>(null);
  const [editImageOrdre, setEditImageOrdre] = useState<number>(0);

  const [isCategorieModalOpen, setIsCategorieModalOpen] = useState(false);
  const [editingCategorie, setEditingCategorie] = useState<MenuCategorie | null>(null);
  const [categorieNom, setCategorieNom] = useState("");
  const [categorieOrdre, setCategorieOrdre] = useState<number>(0);
  const [categorieFamilleId, setCategorieFamilleId] = useState<string>("");

  const [isRepasModalOpen, setIsRepasModalOpen] = useState(false);
  const [editingMenuRepas, setEditingMenuRepas] = useState<MenuRepas | null>(null);
  const [selectedRepasId, setSelectedRepasId] = useState<string>("");
  const [selectedCategorieId, setSelectedCategorieId] = useState<string>("");
  const [repasOrdre, setRepasOrdre] = useState<number>(0);

  const [isBoissonFamilleModalOpen, setIsBoissonFamilleModalOpen] = useState(false);
  const [editingBoissonFamille, setEditingBoissonFamille] = useState<MenuBoissonFamille | null>(null);
  const [boissonFamilleNom, setBoissonFamilleNom] = useState("");

  const [isBoissonImageUploadModalOpen, setIsBoissonImageUploadModalOpen] = useState(false);
  const [selectedBoissonFamilleForUpload, setSelectedBoissonFamilleForUpload] = useState<string>("");
  const [boissonImageFile, setBoissonImageFile] = useState<File | null>(null);

  const [isBoissonModalOpen, setIsBoissonModalOpen] = useState(false);
  const [editingMenuBoisson, setEditingMenuBoisson] = useState<MenuBoisson | null>(null);
  const [selectedBoissonFamilleId, setSelectedBoissonFamilleId] = useState<string>("");
  const [selectedBoissonId, setSelectedBoissonId] = useState<string>("");
  const [boissonImageUrl, setBoissonImageUrl] = useState<string>("");
  const [boissonOrdre, setBoissonOrdre] = useState<number>(0);

  const loadMenuData = useCallback(async () => {
    try {
      const [meRes, famillesRes, categoriesRes, categoryNomsRes, repasRes, boissonsRes, displayRes, boissonFamillesRes] =
        await Promise.allSettled([
          getMeRestaurant(),
          listFamilles(),
          listAvailableCategories(),
          listCategoryNoms(),
          listRepas(),
          listBoissons(),
          getPublicMenuDisplay(),
          listMenuBoissonFamilles(),
        ]);

      let userRestoId: string | null = null;
      let userRestoName: string | null = null;

      if (meRes.status === "fulfilled" && meRes.value.data?.restaurant) {
        userRestoId = meRes.value.data.restaurant.id;
        userRestoName = meRes.value.data.restaurant.name;
      }

      let fetchedFamilles: MenuFamille[] = [];
      if (famillesRes.status === "fulfilled") {
        fetchedFamilles = famillesRes.value.data || [];
      }

      let fetchedBoissonFamilles: MenuBoissonFamille[] = [];
      if (boissonFamillesRes.status === "fulfilled") {
        const rawBoissonFamilles = boissonFamillesRes.value.data || [];
        fetchedBoissonFamilles = await Promise.all(
          rawBoissonFamilles.map(async (fam) => {
            const extFam = fam as MenuBoissonFamilleExtended;
            let famImages =
              extFam.images ||
              extFam.familleImages ||
              extFam.images_urls ||
              extFam.boissonImages ||
              [];
            try {
              const imgRes = await listMenuBoissonFamilleImages(fam.id);
              if (imgRes.data && Array.isArray(imgRes.data) && imgRes.data.length > 0) {
                famImages = imgRes.data;
              }
            } catch (imgErr) {
              console.warn("Could not fetch images for boisson famille:", fam.id, imgErr);
            }
            return { ...fam, images: famImages } as MenuBoissonFamille;
          })
        );
      }

      if (categoriesRes.status === "fulfilled") {
        const raw: unknown = categoriesRes.value.data;
        if (Array.isArray(raw)) {
          setCategories(raw as CategoryItem[]);
        } else if (raw && typeof raw === "object") {
          const obj = raw as { categories?: unknown; data?: unknown };
          if (Array.isArray(obj.categories)) {
            setCategories(obj.categories as CategoryItem[]);
          } else if (Array.isArray(obj.data)) {
            setCategories(obj.data as CategoryItem[]);
          } else {
            setCategories([]);
          }
        } else {
          setCategories([]);
        }
      }

      if (categoryNomsRes.status === "fulfilled") {
        const rawNoms: unknown = categoryNomsRes.value.data;
        if (Array.isArray(rawNoms)) {
          setCategoryNoms(rawNoms as string[]);
        } else if (rawNoms && typeof rawNoms === "object" && Array.isArray((rawNoms as { data?: unknown }).data)) {
          setCategoryNoms((rawNoms as { data: string[] }).data);
        } else {
          setCategoryNoms([]);
        }
      }

      if (repasRes.status === "fulfilled") {
        const rawRepas = repasRes.value.data || [];
        if (userRestoId) {
          setAllRestaurantRepas(
            rawRepas.filter((r) => !r.restaurantId || String(r.restaurantId) === String(userRestoId))
          );
        } else {
          setAllRestaurantRepas(rawRepas);
        }
      }

      if (boissonsRes.status === "fulfilled") {
        const rawBoissons = boissonsRes.value.data || [];
        if (userRestoId) {
          setAllRestaurantBoissons(
            rawBoissons.filter((b) => !b.restaurantId || String(b.restaurantId) === String(userRestoId))
          );
        } else {
          setAllRestaurantBoissons(rawBoissons);
        }
      }

      if (displayRes.status === "fulfilled" && displayRes.value.data?.restaurants?.length) {
        const allDisplayRestos = displayRes.value.data.restaurants;
        let restoItem: MenuDisplayRestaurantItem | undefined;

        if (userRestoId) {
          restoItem = allDisplayRestos.find((item) => {
            const rId = item.restaurant?.id || item.id;
            return String(rId) === String(userRestoId);
          });

          if (!restoItem && userRestoName) {
            restoItem = allDisplayRestos.find((item) => {
              const rName =
                item.restaurant?.name ||
                item.name ||
                (item.restaurant as { nom?: string } | undefined)?.nom ||
                (item as { nom?: string }).nom;
              return rName && String(rName).toLowerCase() === String(userRestoName).toLowerCase();
            });
          }
        }

        if (!restoItem && !userRestoId) {
          restoItem = allDisplayRestos[0];
        }

        if (restoItem) {
          const parsedRestaurant = parseRestaurantDisplayData(restoItem);
          setDisplayRestaurant(parsedRestaurant);

          if (fetchedFamilles.length > 0 && restoItem.familles && Array.isArray(restoItem.familles)) {
            fetchedFamilles = fetchedFamilles.map((fam) => {
              const extFam = fam as MenuFamilleExtended;
              const existingImgs = extFam.images || extFam.familleImages || extFam.famille_images || [];
              if (!existingImgs || existingImgs.length === 0) {
                const matchInDisplay = restoItem?.familles?.find(
                  (df) =>
                    String(df.id) === String(fam.id) ||
                    (df.nom && fam.nom && String(df.nom).toLowerCase().trim() === String(fam.nom).toLowerCase().trim())
                );
                if (matchInDisplay && matchInDisplay.images && matchInDisplay.images.length > 0) {
                  return { ...fam, images: matchInDisplay.images };
                }
              }
              return fam;
            });
          }

          const parsedRepas: MenuRepasExtended[] = [];
          if (restoItem.familles && Array.isArray(restoItem.familles)) {
            restoItem.familles.forEach((fam) => {
              if (fam.categories && Array.isArray(fam.categories)) {
                fam.categories.forEach((cat) => {
                  if (cat.repasList && Array.isArray(cat.repasList)) {
                    cat.repasList.forEach((rItem) => {
                      const repasData = (rItem.repas || rItem) as {
                        id?: string;
                        nomRepas?: string;
                        nom?: string;
                        prix?: number;
                        restaurantId?: string;
                      };
                      parsedRepas.push({
                        id: rItem.id || repasData.id || `repas-${Math.random()}`,
                        ordre: rItem.ordre ?? 0,
                        menuCategorieId: cat.nom || cat.id || "Général",
                        repasId: repasData.id || "",
                        nomRepas: repasData.nomRepas || repasData.nom || "",
                        prix: repasData.prix,
                        categorie: cat.nom || cat.id,
                        restaurantId:
                          repasData.restaurantId ||
                          (rItem as { restaurantId?: string }).restaurantId ||
                          restoItem?.id ||
                          restoItem?.restaurant?.id,
                      });
                    });
                  }
                });
              }
            });
          }

          if (parsedRepas.length === 0 && restoItem.repas && Array.isArray(restoItem.repas)) {
            restoItem.repas.forEach((r) => {
              parsedRepas.push(r as MenuRepasExtended);
            });
          }

          const finalMenuRepas = userRestoId
            ? parsedRepas.filter((r) => !r.restaurantId || String(r.restaurantId) === String(userRestoId))
            : parsedRepas;

          setMenuRepasItems(finalMenuRepas);

          const parsedBoissons: MenuBoissonExtended[] = [];
          if (restoItem.boissons && Array.isArray(restoItem.boissons)) {
            restoItem.boissons.forEach((bItem: MenuDisplayBoissonItem) => {
              const boissonData = (bItem.boisson || bItem) as {
                id?: string;
                nomBoisson?: string;
                nom?: string;
                prix?: number;
                imageUrl?: string | null;
                restaurantId?: string;
              };
              parsedBoissons.push({
                id: bItem.id || boissonData.id || `boisson-${Math.random()}`,
                menuBoissonFamilleId: String((bItem as { menuBoissonFamilleId?: string }).menuBoissonFamilleId || ""),
                ordre: bItem.ordre ?? 0,
                imageUrl: bItem.imageUrl || boissonData.imageUrl || null,
                boissonId: boissonData.id || bItem.boissonId || "",
                nomBoisson: boissonData.nomBoisson || boissonData.nom || bItem.nomBoisson || "",
                prix: boissonData.prix ?? bItem.prix,
                restaurantId:
                  boissonData.restaurantId ||
                  (bItem as { restaurantId?: string }).restaurantId ||
                  restoItem?.id ||
                  restoItem?.restaurant?.id,
              });
            });
          }

          const finalMenuBoissons = userRestoId
            ? parsedBoissons.filter((b) => !b.restaurantId || String(b.restaurantId) === String(userRestoId))
            : parsedBoissons;

          setMenuBoissonItems(finalMenuBoissons);
        } else {
          setDisplayRestaurant(null);
          setMenuRepasItems([]);
          setMenuBoissonItems([]);
        }
      } else {
        setDisplayRestaurant(null);
        setMenuRepasItems([]);
        setMenuBoissonItems([]);
      }

      setFamilles(fetchedFamilles);
      setBoissonFamilles(fetchedBoissonFamilles);
    } catch (err) {
      console.error("Error fetching menu data:", err);
      setError("Impossible de charger l'ensemble des données du menu.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    await loadMenuData();
  }, [loadMenuData]);

  useEffect(() => {
    void loadMenuData();
  }, [loadMenuData]);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess(null);
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // --- Handlers: Familles ---
  const handleSaveFamille = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (editingFamille) {
        const payload: MenuFamilleUpdate = { nom: familleNom, ordre: familleOrdre };
        await updateFamille(editingFamille.id, payload);
        setSuccess("Famille mise à jour avec succès !");
      } else {
        const payload: MenuFamilleCreate = { nom: familleNom, ordre: familleOrdre };
        await createFamille(payload);
        setSuccess("Famille créée avec succès !");
      }
      setIsFamilleModalOpen(false);
      setFamilleNom("");
      setFamilleOrdre(0);
      setEditingFamille(null);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec de l'enregistrement de la famille."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteFamille = async (id: string) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette famille de menu ?")) return;
    try {
      await deleteFamille(id);
      setSuccess("Famille supprimée avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression de la famille."));
    }
  };

  // --- Handlers: Famille Images ---
  const handleUploadImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !selectedFamilleForUpload) {
      setError("Veuillez choisir un fichier image et une famille.");
      return;
    }
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      await uploadMenuImage(uploadFile, selectedFamilleForUpload, uploadOrdre);
      setSuccess("Image téléversée et associée avec succès !");
      setIsUploadModalOpen(false);
      setUploadFile(null);
      setSelectedFamilleForUpload("");
      setUploadOrdre(0);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec du téléversement de l'image."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingImage) return;

    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      await updateFamilleImage(editingImage.id, editImageFile, editImageOrdre);
      setSuccess("Image mise à jour avec succès !");
      setIsEditImageModalOpen(false);
      setEditingImage(null);
      setEditImageFile(null);
      setEditImageOrdre(0);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec de la modification de l'image."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    if (!window.confirm("Supprimer cette image du menu ?")) return;
    try {
      await deleteFamilleImage(imageId);
      setSuccess("Image supprimée avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression de l'image."));
    }
  };

  // --- Handlers: Repas au Menu ---
  const handleSaveMenuRepas = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (editingMenuRepas) {
        await updateMenuRepas(editingMenuRepas.id, {
          menuCategorieId: selectedCategorieId || editingMenuRepas.menuCategorieId,
          repasId: selectedRepasId || editingMenuRepas.repasId,
          ordre: repasOrdre,
        });
        setSuccess("Plat du menu mis à jour avec succès !");
      } else {
        if (!selectedRepasId || !selectedCategorieId) {
          setError("Veuillez sélectionner un repas et une catégorie.");
          setSubmitting(false);
          return;
        }
        await createMenuRepas({
          repasId: selectedRepasId,
          menuCategorieId: selectedCategorieId,
          ordre: repasOrdre,
        });
        setSuccess("Plat ajouté au menu avec succès !");
      }
      setIsRepasModalOpen(false);
      setEditingMenuRepas(null);
      setSelectedRepasId("");
      setSelectedCategorieId("");
      setRepasOrdre(0);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec de l'enregistrement du plat au menu."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteMenuRepas = async (id: string) => {
    if (!window.confirm("Retirer ce plat du menu ?")) return;
    try {
      await deleteMenuRepas(id);
      setSuccess("Plat retiré du menu avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression du plat du menu."));
    }
  };

  // --- Handlers: Familles de Boissons ---
  const handleSaveBoissonFamille = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (editingBoissonFamille) {
        await updateMenuBoissonFamille(editingBoissonFamille.id, { nom: boissonFamilleNom });
        setSuccess("Famille de boissons mise à jour avec succès !");
      } else {
        await createMenuBoissonFamille({ nom: boissonFamilleNom });
        setSuccess("Famille de boissons créée avec succès !");
      }
      setIsBoissonFamilleModalOpen(false);
      setBoissonFamilleNom("");
      setEditingBoissonFamille(null);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec de l'enregistrement de la famille de boissons."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBoissonFamille = async (familleId: string) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette famille de boissons ?")) return;
    try {
      await deleteMenuBoissonFamille(familleId);
      setSuccess("Famille de boissons supprimée avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression de la famille de boissons."));
    }
  };

  // --- Handlers: Images des Familles de Boissons ---
  const handleUploadBoissonFamilleImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!boissonImageFile || !selectedBoissonFamilleForUpload) {
      setError("Veuillez sélectionner un fichier image et une famille de boissons.");
      return;
    }

    const targetFam = boissonFamilles.find((f) => f.id === selectedBoissonFamilleForUpload);
    const existingCount = targetFam?.images?.length ?? 0;
    if (existingCount >= 3) {
      setError("Une famille de boissons ne peut pas contenir plus de 3 images.");
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      await uploadMenuBoissonFamilleImage(selectedBoissonFamilleForUpload, boissonImageFile);
      setSuccess("Image ajoutée à la famille de boissons avec succès !");
      setIsBoissonImageUploadModalOpen(false);
      setBoissonImageFile(null);
      setSelectedBoissonFamilleForUpload("");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec du téléversement de l'image."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBoissonFamilleImage = async (imageId: string) => {
    if (!window.confirm("Supprimer cette image de la famille de boissons ?")) return;
    try {
      await deleteMenuBoissonImage(imageId);
      setSuccess("Image supprimée avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression de l'image."));
    }
  };

  // --- Handlers: Boissons au Menu ---
  const handleSaveMenuBoisson = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (editingMenuBoisson) {
        await updateMenuBoisson(editingMenuBoisson.id, {
          menuBoissonFamilleId: selectedBoissonFamilleId || editingMenuBoisson.menuBoissonFamilleId,
          boissonId: selectedBoissonId || editingMenuBoisson.boissonId,
          imageUrl: boissonImageUrl || null,
          ordre: boissonOrdre,
        });
        setSuccess("Boisson du menu mise à jour avec succès !");
      } else {
        if (!selectedBoissonId || !selectedBoissonFamilleId) {
          setError("Veuillez sélectionner une boisson et une famille de boissons.");
          setSubmitting(false);
          return;
        }
        await createMenuBoisson({
          menuBoissonFamilleId: selectedBoissonFamilleId,
          boissonId: selectedBoissonId,
          imageUrl: boissonImageUrl || null,
          ordre: boissonOrdre,
        });
        setSuccess("Boisson ajoutée à la famille avec succès !");
      }
      setIsBoissonModalOpen(false);
      setEditingMenuBoisson(null);
      setSelectedBoissonFamilleId("");
      setSelectedBoissonId("");
      setBoissonImageUrl("");
      setBoissonOrdre(0);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec de l'enregistrement de la boisson au menu."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteMenuBoisson = async (id: string) => {
    if (!window.confirm("Retirer cette boisson du menu ?")) return;
    try {
      await deleteMenuBoisson(id);
      setSuccess("Boisson retirée du menu avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression de la boisson du menu."));
    }
  };

  const fetchCategoryNoms = async () => {
    try {
      setLoadingCategoryNoms(true);
      const res = await listCategoryNoms();
      const raw: unknown = res.data;
      if (Array.isArray(raw)) {
        setCategoryNoms(raw as string[]);
      } else if (raw && typeof raw === "object" && Array.isArray((raw as { data?: unknown }).data)) {
        setCategoryNoms((raw as { data: string[] }).data);
      }
    } catch (err) {
      console.error("Error fetching category enum names:", err);
    } finally {
      setLoadingCategoryNoms(false);
    }
  };

  // --- Handlers: Categories ---
  const handleSaveCategorie = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (editingCategorie) {
        await updateMenuCategorie(editingCategorie.id, {
          nom: categorieNom,
          ordre: categorieOrdre,
          menuFamilleId: categorieFamilleId || editingCategorie.menuFamilleId,
        });
        setSuccess("Catégorie mise à jour avec succès !");
      } else {
        if (!categorieNom || !categorieFamilleId) {
          setError("Veuillez renseigner un nom et une famille pour la catégorie.");
          setSubmitting(false);
          return;
        }
        await createMenuCategorie({
          nom: categorieNom,
          ordre: categorieOrdre,
          menuFamilleId: categorieFamilleId,
        });
        setSuccess("Catégorie créée avec succès !");
      }
      setIsCategorieModalOpen(false);
      setEditingCategorie(null);
      setCategorieNom("");
      setCategorieOrdre(0);
      setCategorieFamilleId("");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Échec de l'enregistrement de la catégorie."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCategorie = async (categorieId: string) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette catégorie ?")) return;
    try {
      await deleteMenuCategorie(categorieId);
      setSuccess("Catégorie supprimée avec succès.");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError(getMenuErrorMessage(err, "Erreur lors de la suppression de la catégorie."));
    }
  };

  const getDefaultCategoryId = (): string => {
    const firstCat = categories[0];
    if (!firstCat) return "";
    return typeof firstCat === "string"
      ? firstCat
      : firstCat.id || firstCat.nom || firstCat.name || "";
  };

  return (
    <div className="space-y-8">
      {/* Header & Main Mode Toggle */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-text-primary-light dark:text-text-primary-dark tracking-tight">
            Menu
          </h2>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Gérez la carte de votre restaurant et visualisez l'aperçu du menu.
          </p>
        </div>

        {/* Mode Switch: Gestion vs Aperçu */}
        <div className="flex items-center gap-2 p-1.5 bg-black/5 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
          <button
            onClick={() => setTopMode("gestion")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              topMode === "gestion"
                ? "bg-accent-light text-white shadow-lg shadow-accent-light/20"
                : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
            }`}
          >
            <Settings size={18} />
            Gestion du menu
          </button>
          <button
            onClick={() => setTopMode("apercu")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              topMode === "apercu"
                ? "bg-accent-light text-white shadow-lg shadow-accent-light/20"
                : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
            }`}
          >
            <Eye size={18} />
            Aperçu du menu
          </button>
        </div>
      </div>

      {/* Global Alerts */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm font-medium flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)}><X size={16} /></button>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-500 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center p-16">
          <Loader2 className="w-8 h-8 text-accent-light animate-spin" />
        </div>
      ) : topMode === "gestion" ? (
        <div className="space-y-6">
          {/* Sub-Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-2">
            <div className="flex gap-6">
              <button
                onClick={() => setGestionTab("familles")}
                className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors relative ${
                  gestionTab === "familles"
                    ? "text-accent-light border-b-2 border-accent-light"
                    : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                }`}
              >
                <Layers size={18} />
                Familles & Images ({familles.length})
              </button>

              <button
                onClick={() => setGestionTab("categories")}
                className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors relative ${
                  gestionTab === "categories"
                    ? "text-accent-light border-b-2 border-accent-light"
                    : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                }`}
              >
                <Sparkles size={18} />
                Catégories ({categories.length})
              </button>

              <button
                onClick={() => setGestionTab("repas")}
                className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors relative ${
                  gestionTab === "repas"
                    ? "text-accent-light border-b-2 border-accent-light"
                    : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                }`}
              >
                <Utensils size={18} />
                Repas du Menu ({menuRepasItems.length})
              </button>

              <button
                onClick={() => setGestionTab("boissons")}
                className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors relative ${
                  gestionTab === "boissons"
                    ? "text-accent-light border-b-2 border-accent-light"
                    : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                }`}
              >
                <Wine size={18} />
                Boissons ({menuBoissonItems.length})
              </button>
            </div>

            {/* Contextual Action Button */}
            <div>
              {gestionTab === "familles" && (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setEditingFamille(null);
                      setFamilleNom("");
                      setFamilleOrdre(0);
                      setIsFamilleModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent-light hover:bg-accent-dark text-white rounded-xl font-bold text-sm transition-all shadow-md active:scale-[0.98]"
                  >
                    <FolderPlus size={16} />
                    Ajouter une famille
                  </button>
                  <button
                    onClick={() => {
                      setSelectedFamilleForUpload(familles[0]?.id || "");
                      setUploadFile(null);
                      setUploadOrdre(0);
                      setIsUploadModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 glass-capsule border border-accent-light/30 text-accent-light hover:bg-accent-light/10 rounded-xl font-bold text-sm transition-all active:scale-[0.98]"
                  >
                    <Upload size={16} />
                    Ajouter une image
                  </button>
                </div>
              )}

              {gestionTab === "categories" && (
                <button
                  onClick={() => {
                    setEditingCategorie(null);
                    setCategorieNom("");
                    setCategorieOrdre(0);
                    setCategorieFamilleId(familles[0]?.id || "");
                    void fetchCategoryNoms();
                    setIsCategorieModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent-light hover:bg-accent-dark text-white rounded-xl font-bold text-sm transition-all shadow-md active:scale-[0.98]"
                >
                  <Plus size={16} />
                  Ajouter une catégorie
                </button>
              )}

              {gestionTab === "repas" && (
                <button
                  onClick={() => {
                    setEditingMenuRepas(null);
                    setSelectedRepasId("");
                    setSelectedCategorieId(getDefaultCategoryId());
                    setRepasOrdre(0);
                    setIsRepasModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent-light hover:bg-accent-dark text-white rounded-xl font-bold text-sm transition-all shadow-md active:scale-[0.98]"
                >
                  <Plus size={16} />
                  Ajouter un plat au menu
                </button>
              )}

              {gestionTab === "boissons" && (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setEditingBoissonFamille(null);
                      setBoissonFamilleNom("");
                      setIsBoissonFamilleModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent-light hover:bg-accent-dark text-white rounded-xl font-bold text-sm transition-all shadow-md active:scale-[0.98]"
                  >
                    <FolderPlus size={16} />
                    Créer une famille de boissons
                  </button>
                  {boissonFamilles.length > 0 && (
                    <button
                      onClick={() => {
                        setEditingMenuBoisson(null);
                        setSelectedBoissonFamilleId(boissonFamilles[0]?.id || "");
                        setSelectedBoissonId("");
                        setBoissonImageUrl("");
                        setBoissonOrdre(0);
                        setIsBoissonModalOpen(true);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 glass-capsule border border-accent-light/30 text-accent-light hover:bg-accent-light/10 rounded-xl font-bold text-sm transition-all active:scale-[0.98]"
                    >
                      <Plus size={16} />
                      Ajouter une boisson
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {gestionTab === "familles" && (
            <MenuFamillesTab
              familles={familles}
              onOpenUploadImage={(familleId) => {
                setSelectedFamilleForUpload(familleId);
                setUploadFile(null);
                setUploadOrdre(0);
                setIsUploadModalOpen(true);
              }}
              onOpenEditImage={(img) => {
                setEditingImage(img);
                setEditImageFile(null);
                setEditImageOrdre(img.ordre || 0);
                setIsEditImageModalOpen(true);
              }}
              onDeleteImage={handleDeleteImage}
              onOpenEditFamille={(famille) => {
                setEditingFamille(famille);
                setFamilleNom(famille.nom);
                setFamilleOrdre(famille.ordre);
                setIsFamilleModalOpen(true);
              }}
              onDeleteFamille={handleDeleteFamille}
            />
          )}

          {gestionTab === "categories" && (
            <MenuCategoriesTab
              categories={categories}
              familles={familles}
              onSelectCategoryForRepas={(catLabel) => {
                setSelectedCategoryFilter(catLabel);
                setGestionTab("repas");
              }}
              onEditCategorie={(cat) => {
                setEditingCategorie(cat);
                setCategorieNom(cat.nom);
                setCategorieOrdre(cat.ordre || 0);
                setCategorieFamilleId(cat.menuFamilleId || familles[0]?.id || "");
                void fetchCategoryNoms();
                setIsCategorieModalOpen(true);
              }}
              onDeleteCategorie={handleDeleteCategorie}
            />
          )}

          {gestionTab === "repas" && (
            <MenuRepasTab
              categories={categories}
              menuRepasItems={menuRepasItems}
              allRestaurantRepas={allRestaurantRepas}
              selectedCategoryFilter={selectedCategoryFilter}
              onFilterChange={setSelectedCategoryFilter}
              onEditMenuRepas={(item) => {
                setEditingMenuRepas(item);
                setSelectedRepasId(item.repasId);
                setSelectedCategorieId(item.menuCategorieId || getDefaultCategoryId());
                setRepasOrdre(item.ordre || 0);
                setIsRepasModalOpen(true);
              }}
              onDeleteMenuRepas={handleDeleteMenuRepas}
            />
          )}

          {gestionTab === "boissons" && (
            <MenuBoissonsTab
              boissonFamilles={boissonFamilles}
              menuBoissonItems={menuBoissonItems}
              allRestaurantBoissons={allRestaurantBoissons}
              onOpenCreateBoissonFamille={() => {
                setEditingBoissonFamille(null);
                setBoissonFamilleNom("");
                setIsBoissonFamilleModalOpen(true);
              }}
              onOpenEditBoissonFamille={(famille) => {
                setEditingBoissonFamille(famille);
                setBoissonFamilleNom(famille.nom);
                setIsBoissonFamilleModalOpen(true);
              }}
              onDeleteBoissonFamille={handleDeleteBoissonFamille}
              onOpenUploadBoissonImage={(familleId) => {
                setSelectedBoissonFamilleForUpload(familleId);
                setBoissonImageFile(null);
                setIsBoissonImageUploadModalOpen(true);
              }}
              onDeleteBoissonImage={handleDeleteBoissonFamilleImage}
              onOpenAddBoisson={(familleId) => {
                setEditingMenuBoisson(null);
                setSelectedBoissonFamilleId(familleId);
                setSelectedBoissonId("");
                setBoissonImageUrl("");
                setBoissonOrdre(0);
                setIsBoissonModalOpen(true);
              }}
              onOpenEditBoisson={(familleId, item) => {
                setEditingMenuBoisson(item);
                setSelectedBoissonFamilleId(familleId);
                setSelectedBoissonId(item.boissonId);
                setBoissonImageUrl(item.imageUrl || "");
                setBoissonOrdre(item.ordre || 0);
                setIsBoissonModalOpen(true);
              }}
              onDeleteMenuBoisson={handleDeleteMenuBoisson}
            />
          )}
        </div>
      ) : (
        <MenuPreviewTab displayRestaurant={displayRestaurant} onRefresh={fetchData} />
      )}

      {/* ==================== MODALS ==================== */}
      <FamilleModal
        isOpen={isFamilleModalOpen}
        onClose={() => setIsFamilleModalOpen(false)}
        editingFamille={editingFamille}
        familleNom={familleNom}
        setFamilleNom={setFamilleNom}
        familleOrdre={familleOrdre}
        setFamilleOrdre={setFamilleOrdre}
        submitting={submitting}
        onSubmit={handleSaveFamille}
      />

      <UploadImageModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        familles={familles}
        selectedFamilleForUpload={selectedFamilleForUpload}
        setSelectedFamilleForUpload={setSelectedFamilleForUpload}
        setUploadFile={setUploadFile}
        uploadOrdre={uploadOrdre}
        setUploadOrdre={setUploadOrdre}
        submitting={submitting}
        onSubmit={handleUploadImage}
      />

      <EditImageModal
        isOpen={isEditImageModalOpen}
        editingImage={editingImage}
        onClose={() => setIsEditImageModalOpen(false)}
        setEditImageFile={setEditImageFile}
        editImageOrdre={editImageOrdre}
        setEditImageOrdre={setEditImageOrdre}
        submitting={submitting}
        onSubmit={handleEditImage}
      />

      <CategorieModal
        isOpen={isCategorieModalOpen}
        onClose={() => setIsCategorieModalOpen(false)}
        editingCategorie={editingCategorie}
        categorieNom={categorieNom}
        setCategorieNom={setCategorieNom}
        categorieFamilleId={categorieFamilleId}
        setCategorieFamilleId={setCategorieFamilleId}
        categorieOrdre={categorieOrdre}
        setCategorieOrdre={setCategorieOrdre}
        loadingCategoryNoms={loadingCategoryNoms}
        categoryNoms={categoryNoms}
        familles={familles}
        submitting={submitting}
        onSubmit={handleSaveCategorie}
      />

      <MenuRepasModal
        isOpen={isRepasModalOpen}
        onClose={() => setIsRepasModalOpen(false)}
        editingMenuRepas={editingMenuRepas}
        selectedRepasId={selectedRepasId}
        setSelectedRepasId={setSelectedRepasId}
        selectedCategorieId={selectedCategorieId}
        setSelectedCategorieId={setSelectedCategorieId}
        repasOrdre={repasOrdre}
        setRepasOrdre={setRepasOrdre}
        allRestaurantRepas={allRestaurantRepas}
        categories={categories}
        familles={familles}
        submitting={submitting}
        onSubmit={handleSaveMenuRepas}
      />

      <BoissonFamilleModal
        isOpen={isBoissonFamilleModalOpen}
        onClose={() => setIsBoissonFamilleModalOpen(false)}
        editingBoissonFamille={editingBoissonFamille}
        boissonFamilleNom={boissonFamilleNom}
        setBoissonFamilleNom={setBoissonFamilleNom}
        submitting={submitting}
        onSubmit={handleSaveBoissonFamille}
      />

      <BoissonImageUploadModal
        isOpen={isBoissonImageUploadModalOpen}
        onClose={() => setIsBoissonImageUploadModalOpen(false)}
        boissonFamilles={boissonFamilles}
        selectedBoissonFamilleForUpload={selectedBoissonFamilleForUpload}
        setSelectedBoissonFamilleForUpload={setSelectedBoissonFamilleForUpload}
        setBoissonImageFile={setBoissonImageFile}
        submitting={submitting}
        onSubmit={handleUploadBoissonFamilleImage}
      />

      <MenuBoissonModal
        isOpen={isBoissonModalOpen}
        onClose={() => setIsBoissonModalOpen(false)}
        editingMenuBoisson={editingMenuBoisson}
        selectedBoissonFamilleId={selectedBoissonFamilleId}
        setSelectedBoissonFamilleId={setSelectedBoissonFamilleId}
        selectedBoissonId={selectedBoissonId}
        setSelectedBoissonId={setSelectedBoissonId}
        boissonFamilles={boissonFamilles}
        allRestaurantBoissons={allRestaurantBoissons}
        submitting={submitting}
        onSubmit={handleSaveMenuBoisson}
      />
    </div>
  );
};
