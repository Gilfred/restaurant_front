import React from "react";
import { Edit2, Eye, Trash2, UtensilsCrossed, Wine } from "lucide-react";
import type { CommandeArticle, CommandeResponse } from "../../../../types/commande";
import { getOrderStatusBadgeProps } from "./Orders.types";

interface OrdersTableListProps {
  commandes: CommandeResponse[];
  isServeuse: boolean;
  onInspect: (id: string) => void;
  onEdit: (cmd: CommandeResponse) => void;
  onDelete: (id: string, numero: string) => void;
}

export const OrderStatusBadge: React.FC<{ statut: string }> = ({ statut }) => {
  const { label, className } = getOrderStatusBadgeProps(statut);
  return <span className={`px-3 py-1 rounded-full text-xs font-bold ${className}`}>{label}</span>;
};

const renderArticlesSummary = (cmdArticles?: CommandeArticle[]) => {
  if (!cmdArticles || cmdArticles.length === 0) {
    return (
      <span className="text-text-secondary-light dark:text-text-secondary-dark italic">
        Aucun article
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-1 max-w-xs">
      {cmdArticles.map((art, idx) => {
        const name = art.boisson?.nomBoisson || art.repas?.nomRepas || "Article";
        const isBoisson = Boolean(art.boisson?.nomBoisson);
        return (
          <div key={idx} className="flex items-center gap-1.5 text-xs">
            {isBoisson ? (
              <Wine size={12} className="text-amber-400 shrink-0" />
            ) : (
              <UtensilsCrossed size={12} className="text-accent-light shrink-0" />
            )}
            <span className="font-semibold text-text-primary-light dark:text-text-primary-dark truncate">
              {name}
            </span>
            <span className="font-extrabold text-accent-light text-[10px] bg-accent-light/10 px-1.5 py-0.5 rounded-md ml-auto shrink-0">
              x{art.qte}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const OrdersTableList: React.FC<OrdersTableListProps> = ({
  commandes,
  isServeuse,
  onInspect,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="glass-card-premium overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-black/5 dark:border-white/5">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest">
                N° Commande
              </th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest">
                Serveur / Serveuse
              </th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest">
                Articles Commandés (Pris)
              </th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest">
                Total
              </th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest">
                Statut
              </th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest">
                Date
              </th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/5">
            {commandes.map((cmd) => (
              <tr key={cmd.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 font-bold text-sm text-accent-light dark:text-accent-dark">
                  {cmd.numeroCommande}
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                  {cmd.user?.name || "N/A"}
                </td>
                <td className="px-6 py-4">{renderArticlesSummary(cmd.articles)}</td>
                <td className="px-6 py-4 text-sm font-extrabold text-success-light">
                  {cmd.total ? `${cmd.total.toLocaleString()} F CFA` : "0 F CFA"}
                </td>
                <td className="px-6 py-4">
                  <OrderStatusBadge statut={cmd.statut} />
                </td>
                <td className="px-6 py-4 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  {cmd.createdAt ? new Date(cmd.createdAt).toLocaleString() : "N/A"}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onInspect(cmd.id)}
                      className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-text-secondary-light hover:text-accent-light transition-colors"
                      title="Détails"
                    >
                      <Eye size={16} />
                    </button>
                    {!isServeuse && (
                      <>
                        <button
                          onClick={() => onEdit(cmd)}
                          className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-text-secondary-light hover:text-blue-400 transition-colors"
                          title="Modifier"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => onDelete(cmd.id, cmd.numeroCommande)}
                          className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-text-secondary-light hover:text-red-400 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}

            {commandes.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-12 text-center text-text-secondary-light dark:text-text-secondary-dark font-medium"
                >
                  Aucune commande trouvée.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
