import React from "react";
import { motion } from "framer-motion";
import { Building2, Eye, MapPin, RefreshCw, Star, UtensilsCrossed, Wine } from "lucide-react";
import type { BoissonDisplay, RestaurantDisplay } from "../../../PublicMenu/PublicMenu.types";

interface MenuPreviewTabProps {
  displayRestaurant: RestaurantDisplay | null;
  onRefresh: () => void;
}

const BoissonPreviewCard: React.FC<{ boisson: BoissonDisplay }> = ({ boisson }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="glass-card-premium p-6 hover:bg-white/50 dark:hover:bg-slate-800/60 transition-colors group flex items-center gap-4"
  >
    {boisson.imageUrl ? (
      <img
        src={boisson.imageUrl}
        alt={boisson.nom}
        className="w-20 h-20 object-cover rounded-2xl border border-white/10 flex-shrink-0"
      />
    ) : (
      <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center text-text-secondary-light dark:text-text-secondary-dark flex-shrink-0">
        <Wine size={28} className="opacity-30" />
      </div>
    )}
    <div className="flex-1 space-y-1 min-w-0">
      <h5 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark group-hover:text-accent-light transition-colors truncate">
        {boisson.nom}
      </h5>
      {boisson.formattedPrice && (
        <p className="text-accent-light font-bold text-base">
          {boisson.formattedPrice}
        </p>
      )}
      {boisson.description && (
        <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark line-clamp-2">
          {boisson.description}
        </p>
      )}
    </div>
  </motion.div>
);

export const MenuPreviewTab: React.FC<MenuPreviewTabProps> = ({
  displayRestaurant,
  onRefresh,
}) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark flex items-center gap-2">
          <Eye className="text-accent-light" />
          Aperçu du Menu Public
        </h3>
        <button
          onClick={onRefresh}
          className="inline-flex items-center gap-2 px-4 py-2 glass-capsule text-xs font-bold text-text-primary-light dark:text-text-primary-dark hover:bg-white/10 rounded-xl transition-all"
        >
          <RefreshCw size={14} />
          Actualiser l'aperçu
        </button>
      </div>

      {displayRestaurant ? (
        <div className="space-y-8">
          {/* Restaurant Header Card - Strict Rule 1: Only displayRestaurant.image */}
          <div className="glass-card-premium p-8 flex flex-col md:flex-row gap-8 items-center border border-accent-light/20">
            <div className="w-full md:w-56 h-56 rounded-3xl overflow-hidden bg-gradient-to-tr from-slate-800 to-slate-950 flex items-center justify-center shadow-inner">
              {displayRestaurant.image ? (
                <img src={displayRestaurant.image} alt={displayRestaurant.name} className="w-full h-full object-cover" />
              ) : (
                <Building2 className="w-16 h-16 text-white/20" />
              )}
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-extrabold text-text-primary-light dark:text-text-primary-dark">
                  {displayRestaurant.name}
                </h2>
                {displayRestaurant.rating !== undefined && displayRestaurant.rating !== null && (
                  <div className="px-3 py-1 bg-accent-light/10 text-accent-light rounded-full text-sm font-bold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-current" />
                    {displayRestaurant.rating}
                  </div>
                )}
              </div>
              {displayRestaurant.description && (
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm max-w-2xl">
                  {displayRestaurant.description}
                </p>
              )}
              <div className="flex flex-wrap gap-4 pt-2">
                {displayRestaurant.cuisine && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent-light bg-accent-light/10 px-3 py-1.5 rounded-full">
                    <UtensilsCrossed size={14} />
                    <span>{displayRestaurant.cuisine}</span>
                  </div>
                )}
                {displayRestaurant.address && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark bg-white/5 px-3 py-1.5 rounded-full">
                    <MapPin size={14} />
                    <span>{displayRestaurant.address}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Strict Hierarchical Menu Rendering */}
          <div className="space-y-12">
            {displayRestaurant.familles.map((famille) => (
              <div key={famille.id} className="space-y-6 glass-card-premium p-6 sm:p-8 rounded-3xl">
                <div className="flex items-center gap-4 border-b border-black/10 dark:border-white/10 pb-4">
                  <h3 className="text-3xl font-extrabold text-text-primary-light dark:text-text-primary-dark tracking-tight">
                    {famille.nom}
                  </h3>
                </div>

                {famille.images && famille.images.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-4">
                    {famille.images.map((img) => (
                      <div key={img.id} className="h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-md">
                        <img src={img.imageUrl} alt={famille.nom} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-8 pt-2">
                  {famille.categories.map((cat) => (
                    <div key={cat.id} className="space-y-4">
                      <h4 className="text-xl font-bold text-accent-light border-l-4 border-accent-light pl-3 py-0.5">
                        {cat.nom}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cat.repasList.map((repas) => (
                          <motion.div
                            key={repas.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="glass-card-premium p-6 hover:bg-white/50 dark:hover:bg-slate-800/60 transition-colors group flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex justify-between items-start mb-2 gap-2">
                                <h5 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark group-hover:text-accent-light transition-colors">
                                  {repas.nom}
                                </h5>
                                {repas.formattedPrice && (
                                  <span className="text-accent-light font-bold text-lg whitespace-nowrap">
                                    {repas.formattedPrice}
                                  </span>
                                )}
                              </div>
                              {repas.description && (
                                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                                  {repas.description}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Boissons Section */}
            {displayRestaurant.boissonFamilles && displayRestaurant.boissonFamilles.length > 0 ? (
              displayRestaurant.boissonFamilles.map((bfam) => (
                <div key={bfam.id} className="space-y-6 glass-card-premium p-6 sm:p-8 rounded-3xl">
                  <div className="flex items-center gap-3 border-b border-black/10 dark:border-white/10 pb-4">
                    <Wine className="w-7 h-7 text-accent-light" />
                    <h3 className="text-3xl font-extrabold text-text-primary-light dark:text-text-primary-dark tracking-tight">
                      {bfam.nom}
                    </h3>
                  </div>

                  {bfam.images && bfam.images.length > 0 && (
                    <div
                      className={`grid gap-4 my-4 ${
                        bfam.images.length === 1
                          ? "grid-cols-1"
                          : bfam.images.length === 2
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-3"
                      }`}
                    >
                      {bfam.images.map((img) => (
                        <div
                          key={img.id}
                          className={`${
                            bfam.images.length === 1
                              ? "h-56 sm:h-64"
                              : bfam.images.length === 2
                              ? "h-48 sm:h-56"
                              : "h-40 sm:h-48"
                          } rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-md`}
                        >
                          <img src={img.imageUrl} alt={bfam.nom} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bfam.boissons.map((boisson) => (
                      <BoissonPreviewCard key={boisson.id} boisson={boisson} />
                    ))}
                  </div>
                </div>
              ))
            ) : displayRestaurant.boissons.length > 0 ? (
              <div className="space-y-6 glass-card-premium p-6 sm:p-8 rounded-3xl">
                <div className="flex items-center gap-3 border-b border-black/10 dark:border-white/10 pb-4">
                  <Wine className="w-7 h-7 text-accent-light" />
                  <h3 className="text-3xl font-extrabold text-text-primary-light dark:text-text-primary-dark tracking-tight">
                    Boissons
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayRestaurant.boissons.map((boisson) => (
                    <BoissonPreviewCard key={boisson.id} boisson={boisson} />
                  ))}
                </div>
              </div>
            ) : null}

            {displayRestaurant.familles.length === 0 && displayRestaurant.boissons.length === 0 && (
              <div className="glass-card-premium p-12 text-center text-text-secondary-light dark:text-text-secondary-dark">
                Aucun plat ou boisson au menu pour ce restaurant.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="glass-card-premium p-12 text-center text-text-secondary-light dark:text-text-secondary-dark">
          Aucun restaurant n'a pu être chargé pour l'aperçu public.
        </div>
      )}
    </div>
  );
};
