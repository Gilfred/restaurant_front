import React from "react";
import { Edit2, FolderPlus, Image as ImageIcon, Plus, Trash2, Upload, Wine } from "lucide-react";
import type { BoissonResponse } from "../../../../types/boisson";
import type { MenuBoissonFamille } from "../../../../types/menu";
import {
  normalizeBoissonFamilleImages,
  type MenuBoissonExtended,
  type MenuBoissonFamilleExtended,
} from "./Menu.types";

interface MenuBoissonsTabProps {
  boissonFamilles: MenuBoissonFamille[];
  menuBoissonItems: MenuBoissonExtended[];
  allRestaurantBoissons: BoissonResponse[];
  onOpenCreateBoissonFamille: () => void;
  onOpenEditBoissonFamille: (famille: MenuBoissonFamille) => void;
  onDeleteBoissonFamille: (familleId: string) => void;
  onOpenUploadBoissonImage: (familleId: string) => void;
  onDeleteBoissonImage: (imageId: string) => void;
  onOpenAddBoisson: (familleId: string) => void;
  onOpenEditBoisson: (familleId: string, item: MenuBoissonExtended) => void;
  onDeleteMenuBoisson: (id: string) => void;
}

export const MenuBoissonsTab: React.FC<MenuBoissonsTabProps> = ({
  boissonFamilles,
  menuBoissonItems,
  allRestaurantBoissons,
  onOpenCreateBoissonFamille,
  onOpenEditBoissonFamille,
  onDeleteBoissonFamille,
  onOpenUploadBoissonImage,
  onDeleteBoissonImage,
  onOpenAddBoisson,
  onOpenEditBoisson,
  onDeleteMenuBoisson,
}) => {
  return (
    <div className="space-y-8">
      {boissonFamilles.map((famille) => {
        const extFamille = famille as MenuBoissonFamilleExtended;
        const images = normalizeBoissonFamilleImages(extFamille);
        const maxImagesReached = images.length >= 3;

        const itemsFromState = menuBoissonItems.filter((item) => {
          const famId = String(
            item.menuBoissonFamilleId ||
              item.familleId ||
              item.menu_boisson_famille_id ||
              item.menuBoissonFamille?.id ||
              ""
          );
          return famId === String(famille.id);
        });
        const itemsFromFamille = extFamille.boissons || extFamille.boissonList || [];
        const associatedBoissons: MenuBoissonExtended[] =
          itemsFromState.length > 0 ? itemsFromState : itemsFromFamille;

        return (
          <div key={famille.id} className="glass-card-premium p-6 sm:p-8 space-y-6">
            {/* Header of Beverage Family */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-2xl font-extrabold text-text-primary-light dark:text-text-primary-dark">
                  {famille.nom}
                </h3>
                <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
                  {associatedBoissons.length} boisson(s) dans cette famille • {images.length}/3 image(s)
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!maxImagesReached ? (
                  <button
                    onClick={() => onOpenUploadBoissonImage(famille.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-capsule text-xs font-bold text-accent-light hover:bg-accent-light/10 transition-colors"
                  >
                    <Upload size={14} />
                    Ajouter une image
                  </button>
                ) : (
                  <span className="text-xs px-3 py-1.5 bg-white/5 rounded-xl text-text-secondary-light dark:text-text-secondary-dark italic">
                    Max 3 images
                  </span>
                )}

                <button
                  onClick={() => onOpenAddBoisson(famille.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent-light hover:bg-accent-dark text-white text-xs font-bold transition-all shadow-sm"
                >
                  <Plus size={14} />
                  Ajouter une boisson
                </button>

                <button
                  onClick={() => onOpenEditBoissonFamille(famille)}
                  className="p-2 rounded-xl glass-capsule text-text-primary-light dark:text-text-primary-dark hover:bg-white/10 transition-colors"
                  title="Modifier le nom de la famille"
                >
                  <Edit2 size={16} />
                </button>

                <button
                  onClick={() => onDeleteBoissonFamille(famille.id)}
                  className="p-2 rounded-xl glass-capsule text-red-500 hover:bg-red-500/10 transition-colors"
                  title="Supprimer la famille de boissons"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {/* Images of Beverage Family (Max 3, dynamic space allocation) */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">
                Images de la famille ({images.length}/3)
              </h4>
              {images.length > 0 ? (
                <div
                  className={`grid gap-4 w-full ${
                    images.length === 1
                      ? "grid-cols-1"
                      : images.length === 2
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-3"
                  }`}
                >
                  {images.map((img) => (
                    <div
                      key={img.id}
                      className={`${
                        images.length === 1
                          ? "h-56 sm:h-64"
                          : images.length === 2
                          ? "h-48 sm:h-56"
                          : "h-40 sm:h-48"
                      } rounded-2xl overflow-hidden relative group border border-white/10 bg-black/20 w-full`}
                    >
                      <img src={img.url} alt={famille.nom} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          onClick={() => onDeleteBoissonImage(img.id)}
                          className="p-2 bg-red-500 text-white rounded-xl hover:scale-110 transition-transform flex items-center gap-1 text-xs font-bold"
                          title="Supprimer l'image"
                        >
                          <Trash2 size={14} />
                          Supprimer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-2xl border border-dashed border-white/10 text-center text-xs text-text-secondary-light dark:text-text-secondary-dark flex items-center justify-center gap-2">
                  <ImageIcon size={16} className="opacity-40" />
                  <span>Aucune image pour cette famille de boissons.</span>
                </div>
              )}
            </div>

            {/* Drinks List in Beverage Family */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">
                Boissons incluses
              </h4>

              {associatedBoissons.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {associatedBoissons.map((item) => {
                    const matchedBoisson = allRestaurantBoissons.find((b) => b.id === item.boissonId);
                    const displayName = String(
                      item.nomBoisson || item.nom || matchedBoisson?.nomBoisson || item.boissonId
                    );
                    const rawPrice = item.prix || (matchedBoisson as { prix?: number; prixVente?: number } | undefined)?.prix || (matchedBoisson as { prix?: number; prixVente?: number } | undefined)?.prixVente;
                    const displayPrice = rawPrice ? Number(rawPrice) : null;

                    return (
                      <div
                        key={item.id}
                        className="p-3.5 glass-card-premium border border-white/10 rounded-2xl flex items-center justify-between group"
                      >
                        <div className="space-y-0.5 min-w-0 pr-2">
                          <p className="font-bold text-sm text-text-primary-light dark:text-text-primary-dark truncate">
                            {displayName}
                          </p>
                          {displayPrice !== null && (
                            <p className="text-xs font-extrabold text-accent-light">
                              {displayPrice.toLocaleString()} F CFA
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onOpenEditBoisson(famille.id, item)}
                            className="p-1.5 rounded-lg glass-capsule text-text-primary-light dark:text-text-primary-dark hover:bg-white/10 transition-colors"
                            title="Changer de famille / modifier"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => onDeleteMenuBoisson(item.id)}
                            className="p-1.5 rounded-lg glass-capsule text-red-500 hover:bg-red-500/10 transition-colors"
                            title="Retirer la boisson"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-white/5 text-center text-xs text-text-secondary-light dark:text-text-secondary-dark italic">
                  Aucune boisson dans cette famille. Cliquez sur "Ajouter une boisson" pour lui en associer une.
                </div>
              )}
            </div>
          </div>
        );
      })}

      {boissonFamilles.length === 0 && (
        <div className="glass-card-premium p-12 text-center col-span-full space-y-4">
          <Wine className="w-12 h-12 text-text-secondary-light dark:text-text-secondary-dark mx-auto opacity-50" />
          <div>
            <p className="text-text-primary-light dark:text-text-primary-dark font-bold text-lg">
              Aucune famille de boissons
            </p>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1">
              Commencez par créer une famille de boissons (ex: "Nos boissons en bouteille", "Nos boissons importées", "Nos liqueurs").
            </p>
          </div>
          <button
            onClick={onOpenCreateBoissonFamille}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-light text-white rounded-xl font-bold text-sm shadow-md hover:bg-accent-dark transition-all"
          >
            <FolderPlus size={16} />
            Créer une famille de boissons
          </button>
        </div>
      )}
    </div>
  );
};
