import React from "react";
import { motion } from "framer-motion";
import { Edit2, Image as ImageIcon, Layers, Trash2, Upload } from "lucide-react";
import type { MenuFamille, MenuFamilleImage } from "../../../../types/menu";
import { normalizeFamilleImages, type MenuFamilleExtended } from "./Menu.types";

interface MenuFamillesTabProps {
  familles: MenuFamille[];
  onOpenUploadImage: (familleId: string) => void;
  onOpenEditImage: (image: MenuFamilleImage) => void;
  onDeleteImage: (imageId: string) => void;
  onOpenEditFamille: (famille: MenuFamille) => void;
  onDeleteFamille: (familleId: string) => void;
}

export const MenuFamillesTab: React.FC<MenuFamillesTabProps> = ({
  familles,
  onOpenUploadImage,
  onOpenEditImage,
  onDeleteImage,
  onOpenEditFamille,
  onDeleteFamille,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {familles.map((famille) => {
        const images = normalizeFamilleImages(famille as MenuFamilleExtended);

        return (
          <motion.div
            key={famille.id}
            whileHover={{ y: -4 }}
            className="glass-card-premium p-6 flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
                  {famille.nom}
                </h3>
                <span className="text-xs px-2.5 py-1 bg-white/10 rounded-full font-semibold text-text-secondary-light dark:text-text-secondary-dark">
                  Ordre: {famille.ordre}
                </span>
              </div>

              {images.length === 0 ? (
                <div className="h-36 my-4 rounded-xl border border-dashed border-white/10 text-center text-xs text-text-secondary-light dark:text-text-secondary-dark flex flex-col items-center justify-center gap-2 overflow-hidden">
                  <ImageIcon size={20} className="opacity-40" />
                  <span>Aucune image associée</span>
                </div>
              ) : images.length === 1 ? (
                <div className="h-36 my-4 rounded-xl border border-white/10 overflow-hidden relative group/img bg-black/20">
                  <img src={images[0].imageUrl} alt={famille.nom} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => onOpenEditImage(images[0])}
                      className="p-1.5 bg-accent-light text-white rounded-lg hover:scale-110 transition-transform"
                      title="Remplacer / Modifier"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => onDeleteImage(images[0].id)}
                      className="p-1.5 bg-red-500 text-white rounded-lg hover:scale-110 transition-transform"
                      title="Supprimer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <span className="absolute bottom-1 right-1 text-[10px] bg-black/60 px-1.5 py-0.5 rounded text-white pointer-events-none">
                    ord: {images[0].ordre}
                  </span>
                </div>
              ) : (
                <div className="h-36 my-4 rounded-xl border border-white/10 overflow-hidden flex flex-col divide-y divide-white/10 bg-black/20">
                  {images.slice(0, 2).map((img) => (
                    <div key={img.id} className="relative flex-1 h-1/2 group/img overflow-hidden">
                      <img src={img.imageUrl} alt={famille.nom} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                          onClick={() => onOpenEditImage(img)}
                          className="p-1 bg-accent-light text-white rounded hover:scale-110 transition-transform"
                          title="Remplacer / Modifier"
                        >
                          <Edit2 size={12} />
                        </button>
                        <button
                          onClick={() => onDeleteImage(img.id)}
                          className="p-1 bg-red-500 text-white rounded hover:scale-110 transition-transform"
                          title="Supprimer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <span className="absolute bottom-1 right-1 text-[9px] bg-black/60 px-1 py-0.2 rounded text-white pointer-events-none">
                        ord: {img.ordre}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/5">
              <button
                onClick={() => onOpenUploadImage(famille.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-capsule text-xs font-bold text-accent-light hover:bg-accent-light/10 transition-colors"
              >
                <Upload size={14} />
                Image
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenEditFamille(famille)}
                  className="p-2 rounded-xl glass-capsule text-text-primary-light dark:text-text-primary-dark hover:bg-white/10 transition-colors"
                  title="Modifier la famille"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => onDeleteFamille(famille.id)}
                  className="p-2 rounded-xl glass-capsule text-red-500 hover:bg-red-500/10 transition-colors"
                  title="Supprimer la famille"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}

      {familles.length === 0 && (
        <div className="glass-card-premium p-12 text-center col-span-full">
          <Layers className="w-12 h-12 text-text-secondary-light dark:text-text-secondary-dark mx-auto mb-4 opacity-50" />
          <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium">
            Aucune famille de menu configurée.
          </p>
        </div>
      )}
    </div>
  );
};
