import React from "react";
import { motion } from "framer-motion";
import { Edit2, Sparkles, Trash2, Utensils } from "lucide-react";
import type { MenuCategorie, MenuFamille } from "../../../../types/menu";
import { toMenuCategorie, type CategoryItem } from "./Menu.types";

interface MenuCategoriesTabProps {
  categories: CategoryItem[];
  familles: MenuFamille[];
  onSelectCategoryForRepas: (categoryLabel: string) => void;
  onEditCategorie: (categorie: MenuCategorie) => void;
  onDeleteCategorie: (categorieId: string) => void;
}

export const MenuCategoriesTab: React.FC<MenuCategoriesTabProps> = ({
  categories,
  familles,
  onSelectCategoryForRepas,
  onEditCategorie,
  onDeleteCategorie,
}) => {
  return (
    <div className="space-y-6">
      <div className="glass-card-premium p-8 space-y-6">
        <div className="flex justify-between items-center border-b border-black/5 dark:border-white/5 pb-4">
          <div>
            <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent-light" />
              Catégories de Menu Disponibles
            </h3>
            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
              Catégories officielles renvoyées dynamiquement par le serveur API (`enum MenuCategorieNom`).
            </p>
          </div>
          <span className="px-3 py-1 bg-accent-light/10 text-accent-light border border-accent-light/20 rounded-full text-xs font-extrabold">
            {categories.length} Catégorie(s)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => {
            const catLabel =
              typeof cat === "string"
                ? cat
                : cat?.nom || cat?.name || cat?.id || `Catégorie ${idx + 1}`;
            const catObj = typeof cat === "object" && cat !== null ? cat : null;
            const catId = catObj?.id;

            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="p-5 glass-card-premium border border-white/10 flex items-center justify-between group"
              >
                <div
                  className="flex items-center gap-3 flex-1 cursor-pointer"
                  onClick={() => onSelectCategoryForRepas(catLabel)}
                >
                  <div className="p-2.5 rounded-xl bg-accent-light/10 text-accent-light group-hover:bg-accent-light group-hover:text-white transition-colors">
                    <Utensils size={18} />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-text-primary-light dark:text-text-primary-dark block">
                      {catLabel}
                    </span>
                    {catObj?.menuFamilleId && (
                      <span className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark">
                        Famille: {familles.find((f) => f.id === catObj.menuFamilleId)?.nom || catObj.menuFamilleId}
                      </span>
                    )}
                  </div>
                </div>

                {catId && catObj ? (
                  <div className="flex items-center gap-1 ml-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditCategorie(toMenuCategorie(catObj, catLabel));
                      }}
                      className="p-1.5 rounded-lg glass-capsule text-text-primary-light dark:text-text-primary-dark hover:bg-white/10 transition-colors"
                      title="Modifier la catégorie"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteCategorie(catId);
                      }}
                      className="p-1.5 rounded-lg glass-capsule text-red-500 hover:bg-red-500/10 transition-colors"
                      title="Supprimer la catégorie"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ) : (
                  <span
                    className="text-[10px] font-bold text-accent-light group-hover:underline cursor-pointer"
                    onClick={() => onSelectCategoryForRepas(catLabel)}
                  >
                    Voir les plats →
                  </span>
                )}
              </motion.div>
            );
          })}

          {categories.length === 0 && (
            <div className="col-span-full p-8 text-center text-text-secondary-light dark:text-text-secondary-dark italic">
              Aucune catégorie disponible sur le serveur. Vous pouvez utiliser le bouton "+ Ajouter un plat au menu" pour associer un plat à une catégorie en entrant son identifiant.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
