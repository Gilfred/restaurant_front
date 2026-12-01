import React from "react";
import { Edit2, Trash2 } from "lucide-react";
import type { RepasResponse } from "../../../../types/repas";
import type { CategoryItem, MenuRepasExtended } from "./Menu.types";

interface MenuRepasTabProps {
  categories: CategoryItem[];
  menuRepasItems: MenuRepasExtended[];
  allRestaurantRepas: RepasResponse[];
  selectedCategoryFilter: string;
  onFilterChange: (category: string) => void;
  onEditMenuRepas: (item: MenuRepasExtended) => void;
  onDeleteMenuRepas: (id: string) => void;
}

export const MenuRepasTab: React.FC<MenuRepasTabProps> = ({
  categories,
  menuRepasItems,
  allRestaurantRepas,
  selectedCategoryFilter,
  onFilterChange,
  onEditMenuRepas,
  onDeleteMenuRepas,
}) => {
  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="glass-card-premium p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider mr-2">
            Filtrer par catégorie:
          </span>
          <button
            onClick={() => onFilterChange("")}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              selectedCategoryFilter === ""
                ? "bg-accent-light text-white shadow-md shadow-accent-light/20"
                : "glass-capsule text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light"
            }`}
          >
            Toutes ({menuRepasItems.length})
          </button>
          {categories.map((cat, idx) => {
            const catVal =
              typeof cat === "string"
                ? cat
                : cat?.id || cat?.nom || cat?.name || `cat-${idx}`;
            const catLabel =
              typeof cat === "string"
                ? cat
                : cat?.nom || cat?.name || cat?.id || `Catégorie ${idx + 1}`;
            const count = menuRepasItems.filter((item) => {
              const itemCat = String(item.menuCategorieId || item.categorie || "");
              return itemCat === catVal || itemCat === catLabel;
            }).length;

            return (
              <button
                key={idx}
                onClick={() => onFilterChange(catLabel)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCategoryFilter === catLabel
                    ? "bg-accent-light text-white shadow-md shadow-accent-light/20"
                    : "glass-capsule text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light"
                }`}
              >
                {catLabel} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Table / List of Menu Repas */}
      <div className="glass-card-premium overflow-hidden">
        <div className="p-6 border-b border-black/5 dark:border-white/5 flex justify-between items-center">
          <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
            Plats actuellement au Menu
          </h3>
          <span className="text-xs font-semibold px-3 py-1 bg-white/10 rounded-full text-text-secondary-light dark:text-text-secondary-dark">
            {menuRepasItems.length} plat(s)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 text-xs text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                <th className="p-4">Plat</th>
                <th className="p-4">Catégorie ID / Nom</th>
                <th className="p-4">Ordre</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5 text-sm">
              {menuRepasItems
                .filter((item) => {
                  if (!selectedCategoryFilter) return true;
                  const catLabel = String(item.menuCategorieId || item.categorie || "");
                  return catLabel === selectedCategoryFilter;
                })
                .map((item) => {
                  const matchedRepas = allRestaurantRepas.find((r) => r.id === item.repasId);
                  const displayName = String(
                    item.nomRepas || item.nom || matchedRepas?.nomRepas || item.repasId
                  );
                  const displayPrice = item.prix || matchedRepas?.prix;
                  const catLabel = String(item.menuCategorieId || item.categorie || "N/A");

                  return (
                    <tr key={item.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                      <td className="p-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
                        <div>{displayName}</div>
                        {displayPrice && (
                          <div className="text-xs font-bold text-accent-light">
                            {Number(displayPrice).toLocaleString()} F CFA
                          </div>
                        )}
                      </td>
                      <td className="p-4 text-text-secondary-light dark:text-text-secondary-dark font-medium">
                        {catLabel}
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-white/10 rounded-full text-xs font-bold">
                          {item.ordre}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => onEditMenuRepas(item)}
                          className="p-2 rounded-xl glass-capsule text-text-primary-light dark:text-text-primary-dark hover:bg-white/10 transition-colors"
                          title="Modifier l'association / l'ordre"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => onDeleteMenuRepas(item.id)}
                          className="p-2 rounded-xl glass-capsule text-red-500 hover:bg-red-500/10 transition-colors"
                          title="Retirer du menu"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}

              {menuRepasItems.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-text-secondary-light dark:text-text-secondary-dark">
                    Aucun plat figurant dans le menu actuellement. Cliquez sur "+ Ajouter un plat au menu" pour associer un repas existant.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
