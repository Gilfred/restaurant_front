import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Edit2, Info, Loader2, Plus, Sparkles, Trash2, UtensilsCrossed, Wine, X } from "lucide-react";
import type { User } from "../../../../contexts/AuthContext";
import type { BoissonResponse } from "../../../../types/boisson";
import type { CommandeArticle, CommandeResponse, WaiterResponse } from "../../../../types/commande";
import type { RepasResponse } from "../../../../types/repas";
import type { OrderArticleForm } from "./Orders.types";
import { OrderStatusBadge } from "./OrdersTableList";
import { ProductSelect } from "./ProductSelect";

interface CreateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  waiters: WaiterResponse[];
  selectedUserId: string;
  setSelectedUserId: (id: string) => void;
  articles: OrderArticleForm[];
  boissons: BoissonResponse[];
  repasList: RepasResponse[];
  loadingProducts: boolean;
  calculatedTotal: number;
  submitting: boolean;
  getItemDetails: (art: OrderArticleForm) => { name: string; price: number } | null;
  onProductChange: (index: number, value: string) => void;
  onQuantityChange: (index: number, qte: number) => void;
  onAddRow: () => void;
  onRemoveRow: (index: number) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CreateOrderModal: React.FC<CreateOrderModalProps> = ({
  isOpen,
  onClose,
  user,
  waiters,
  selectedUserId,
  setSelectedUserId,
  articles,
  boissons,
  repasList,
  loadingProducts,
  calculatedTotal,
  submitting,
  getItemDetails,
  onProductChange,
  onQuantityChange,
  onAddRow,
  onRemoveRow,
  onSubmit,
}) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="glass-card-premium w-full max-w-lg p-8 relative overflow-hidden border border-white/20 dark:border-white/5 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent-light animate-pulse" />
              <h3 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
                Nouvelle Commande
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-text-secondary-light transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
                Serveur / Serveuse
              </label>
              {waiters.length > 0 ? (
                <select
                  value={selectedUserId || String(user?.id || "")}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-white/5 dark:bg-slate-900 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 text-text-primary-light dark:text-text-primary-dark text-sm font-semibold"
                >
                  <option value="" disabled className="dark:bg-slate-900 text-text-secondary-light">
                    Sélectionner le membre de l'équipe...
                  </option>
                  {waiters.map((w) => (
                    <option key={w.id} value={w.id} className="dark:bg-slate-900 text-text-primary-light font-semibold">
                      {w.name} ({w.email})
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  readOnly
                  value={user ? `${user.name} (${user.email})` : "Utilisateur connecté"}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-text-primary-light dark:text-text-primary-dark text-sm font-semibold opacity-80 cursor-not-allowed"
                />
              )}
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
                  Articles de la commande
                </label>
              </div>

              {articles.map((art, idx) => {
                const details = getItemDetails(art);
                return (
                  <div
                    key={idx}
                    className="p-3.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/5 rounded-2xl space-y-2 relative"
                  >
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <div className="flex-1">
                        <ProductSelect
                          value={art.selectedKey}
                          onChange={(value) => onProductChange(idx, value)}
                          boissons={boissons}
                          repasList={repasList}
                          loading={loadingProducts}
                        />
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          type="number"
                          min={1}
                          placeholder="Qté"
                          value={art.qte}
                          onChange={(e) => onQuantityChange(idx, Number(e.target.value))}
                          required
                          className="w-20 px-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/10 rounded-xl text-xs font-bold text-slate-900 dark:text-slate-100 text-center"
                        />
                        {articles.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onRemoveRow(idx)}
                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                            title="Supprimer cet article"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </div>

                    {details && (
                      <div className="flex justify-between items-center px-1 pt-1 text-[11px] font-semibold text-text-secondary-light dark:text-text-secondary-dark border-t border-black/5 dark:border-white/5">
                        <span>Prix unit: {details.price.toLocaleString()} F CFA</span>
                        <span className="text-accent-light font-extrabold">
                          Sous-total: {(details.price * art.qte).toLocaleString()} F CFA
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={onAddRow}
                  className="w-full py-2.5 px-4 bg-accent-light/10 hover:bg-accent-light/20 border border-accent-light/30 rounded-xl text-xs font-bold text-accent-light flex items-center justify-center gap-1.5 transition-all"
                >
                  <Plus size={16} /> Ajouter un article
                </button>
              </div>
            </div>

            {calculatedTotal > 0 && (
              <div className="p-4 rounded-2xl bg-accent-light/10 border border-accent-light/20 flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-text-primary-light dark:text-text-primary-dark">
                  Total estimé
                </span>
                <span className="text-lg font-extrabold text-accent-light">
                  {calculatedTotal.toLocaleString()} F CFA
                </span>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
              >
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Créer la commande"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

interface InspectOrderModalProps {
  isOpen: boolean;
  commande: CommandeResponse | null;
  onClose: () => void;
}

export const InspectOrderModal: React.FC<InspectOrderModalProps> = ({
  isOpen,
  commande,
  onClose,
}) => (
  <AnimatePresence>
    {isOpen && commande && (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="glass-card-premium w-full max-w-lg p-8 relative overflow-hidden border border-white/20 dark:border-white/5 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-accent-light" />
              <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
                Détails de la Commande
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-text-secondary-light transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/5 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-text-secondary-light uppercase tracking-widest block">
                  N° Commande
                </span>
                <span className="text-base font-extrabold text-accent-light">{commande.numeroCommande}</span>
              </div>
              <div>
                <OrderStatusBadge statut={commande.statut} />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/5 space-y-1">
              <span className="text-[10px] font-bold text-text-secondary-light uppercase tracking-widest block">
                Serveur / Serveuse
              </span>
              <span className="font-bold text-text-primary-light dark:text-text-primary-dark">
                {commande.user?.name} ({commande.user?.email})
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/5 space-y-2">
              <span className="text-[10px] font-bold text-text-secondary-light uppercase tracking-widest block">
                Articles Commandés
              </span>
              {commande.articles?.map((art: CommandeArticle, i: number) => (
                <div
                  key={i}
                  className="flex justify-between items-center text-xs border-b border-black/5 dark:border-white/5 pb-2 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-2">
                    {art.boisson?.nomBoisson ? (
                      <Wine size={14} className="text-amber-400" />
                    ) : (
                      <UtensilsCrossed size={14} className="text-accent-light" />
                    )}
                    <span className="font-bold text-text-primary-light dark:text-text-primary-dark">
                      {art.boisson?.nomBoisson || art.repas?.nomRepas || "Article"}
                    </span>
                    <span className="text-text-secondary-light font-semibold">x{art.qte}</span>
                  </div>
                  <span className="font-semibold text-text-primary-light dark:text-text-primary-dark">
                    {art.sousTotal ? art.sousTotal.toLocaleString() : 0} F CFA
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/5 flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-text-secondary-light">
                Total Général
              </span>
              <span className="text-lg font-extrabold text-success-light">
                {commande.total ? commande.total.toLocaleString() : 0} F CFA
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 mt-6 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark transition-all"
          >
            Fermer
          </button>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

interface EditOrderModalProps {
  isOpen: boolean;
  commande: CommandeResponse | null;
  editStatut: string;
  setEditStatut: (statut: string) => void;
  editTotal: number;
  setEditTotal: (total: number) => void;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const EditOrderModal: React.FC<EditOrderModalProps> = ({
  isOpen,
  commande,
  editStatut,
  setEditStatut,
  editTotal,
  setEditTotal,
  submitting,
  onClose,
  onSubmit,
}) => (
  <AnimatePresence>
    {isOpen && commande && (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="glass-card-premium w-full max-w-md p-8 relative overflow-hidden border border-white/20 dark:border-white/5"
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Edit2 className="w-5 h-5 text-accent-light" />
              <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
                Mettre à jour la Commande
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 text-text-secondary-light transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
                Statut
              </label>
              <select
                value={editStatut}
                onChange={(e) => setEditStatut(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 dark:bg-slate-900 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 text-text-primary-light dark:text-text-primary-dark text-sm font-semibold"
              >
                <option value="pending" className="dark:bg-slate-900">En attente (pending)</option>
                <option value="completed" className="dark:bg-slate-900">Terminée (completed)</option>
                <option value="cancelled" className="dark:bg-slate-900">Annulée (cancelled)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
                Total (F CFA)
              </label>
              <input
                type="number"
                value={editTotal}
                onChange={(e) => setEditTotal(Number(e.target.value))}
                min={0}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 text-text-primary-light dark:text-text-primary-dark text-sm font-semibold"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
              >
                {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sauvegarder"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
