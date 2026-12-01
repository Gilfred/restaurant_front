import React, { useState, useEffect, useCallback } from "react";
import { Search, ShoppingBag, Plus, CheckCircle2 } from "lucide-react";
import {
  listCommandes,
  listMyCommandes,
  listWaiters,
  createCommande,
  getCommande,
  updateCommande,
  deleteCommande,
  listBoissons,
  listRepas,
} from "../../../services";
import type { CommandeResponse, WaiterResponse } from "../../../types/commande";
import type { BoissonResponse } from "../../../types/boisson";
import type { RepasResponse } from "../../../types/repas";
import { AccessDenied } from "../../../components/AccessDenied";
import { RestaurantSkeleton } from "../../../components/RestoSkeletons";
import { useAuth } from "../../../contexts/AuthContext";
import { cn } from "../../../utils/cn";
import type { OrderApiError, OrderArticleForm } from "./Orders/Orders.types";
import { OrdersTableList } from "./Orders/OrdersTableList";
import { CreateOrderModal, EditOrderModal, InspectOrderModal } from "./Orders/OrderModals";

export const OrdersView: React.FC = () => {
  const { user } = useAuth();
  const [commandes, setCommandes] = useState<CommandeResponse[]>([]);
  const [waiters, setWaiters] = useState<WaiterResponse[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "me">("all");

  const [boissons, setBoissons] = useState<BoissonResponse[]>([]);
  const [repasList, setRepasList] = useState<RepasResponse[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const [loading, setLoading] = useState(true);
  const [isDenied, setIsDenied] = useState(false);
  const [search, setSearch] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isServeuse = Boolean(
    user?.roles?.some(
      (r) =>
        r.name.toLowerCase().includes("serveu") ||
        r.name.toLowerCase().includes("waiter")
    ) || activeTab === "me"
  );

  // Modal create states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [articles, setArticles] = useState<OrderArticleForm[]>([
    { selectedKey: "", boissonId: null, repasId: null, qte: 1 },
  ]);
  const [submitting, setSubmitting] = useState(false);

  // Modal inspect / edit states
  const [selectedCommande, setSelectedCommande] = useState<CommandeResponse | null>(null);
  const [isInspectOpen, setIsInspectOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editStatut, setEditStatut] = useState("pending");
  const [editTotal, setEditTotal] = useState<number>(0);

  const loadProducts = useCallback(async () => {
    try {
      const [boissonsRes, repasRes] = await Promise.all([
        listBoissons().catch(() => ({ data: [] as BoissonResponse[] })),
        listRepas().catch(() => ({ data: [] as RepasResponse[] })),
      ]);
      setBoissons(boissonsRes.data || []);
      setRepasList(repasRes.data || []);
    } catch (err) {
      console.error("Erreur lors de la récupération des produits:", err);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoadingProducts(true);
    await loadProducts();
  }, [loadProducts]);

  const loadOrders = useCallback(async (tab: "all" | "me") => {
    try {
      setIsDenied(false);

      if (tab === "all") {
        try {
          const [cmdRes, waiterRes] = await Promise.all([
            listCommandes(),
            listWaiters().catch(() => ({ data: [] as WaiterResponse[] })),
          ]);
          setCommandes(cmdRes.data || []);
          setWaiters(waiterRes.data || []);
        } catch (err) {
          const apiErr = err as OrderApiError;
          if (apiErr.response?.status === 403) {
            try {
              const [myCmdRes, waiterRes] = await Promise.all([
                listMyCommandes(),
                listWaiters().catch(() => ({ data: [] as WaiterResponse[] })),
              ]);
              setCommandes(myCmdRes.data || []);
              setWaiters(waiterRes.data || []);
              setActiveTab("me");
            } catch (fallbackErr) {
              const fbErr = fallbackErr as OrderApiError;
              if (fbErr.response?.status === 403) {
                setIsDenied(true);
              }
            }
          } else {
            setError("Impossible de charger les commandes.");
          }
        }
      } else {
        try {
          const [myCmdRes, waiterRes] = await Promise.all([
            listMyCommandes(),
            listWaiters().catch(() => ({ data: [] as WaiterResponse[] })),
          ]);
          setCommandes(myCmdRes.data || []);
          setWaiters(waiterRes.data || []);
        } catch (err) {
          const apiErr = err as OrderApiError;
          if (apiErr.response?.status === 403) {
            setIsDenied(true);
          } else {
            setError("Impossible de charger vos commandes.");
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    await loadOrders(activeTab);
  }, [activeTab, loadOrders]);

  useEffect(() => {
    void loadOrders(activeTab);
    void loadProducts();
  }, [activeTab, loadOrders, loadProducts]);

  const handleTabChange = (tab: "all" | "me") => {
    if (tab !== activeTab) {
      setLoading(true);
      setActiveTab(tab);
    }
  };

  const handleProductSelectChange = (index: number, value: string) => {
    const updated = [...articles];
    let boissonId: string | null = null;
    let repasId: string | null = null;

    if (value.startsWith("boisson:")) {
      boissonId = value.replace("boisson:", "");
    } else if (value.startsWith("repas:")) {
      repasId = value.replace("repas:", "");
    }

    updated[index] = {
      ...updated[index],
      selectedKey: value,
      boissonId,
      repasId,
    };
    setArticles(updated);
  };

  const handleQuantityChange = (index: number, qte: number) => {
    const updated = [...articles];
    updated[index] = { ...updated[index], qte: Math.max(1, qte) };
    setArticles(updated);
  };

  const addArticleRow = () => {
    setArticles([...articles, { selectedKey: "", boissonId: null, repasId: null, qte: 1 }]);
  };

  const removeArticleRow = (index: number) => {
    if (articles.length === 1) return;
    setArticles(articles.filter((_, i) => i !== index));
  };

  const getItemDetails = (art: OrderArticleForm) => {
    if (art.boissonId) {
      const b = boissons.find((item) => item.id === art.boissonId);
      if (b) return { name: b.nomBoisson, price: b.prixVente ?? 0 };
    }
    if (art.repasId) {
      const r = repasList.find((item) => item.id === art.repasId);
      if (r) return { name: r.nomRepas, price: r.prix ?? 0 };
    }
    return null;
  };

  const calculatedTotal = articles.reduce((sum, art) => {
    const details = getItemDetails(art);
    return sum + (details ? details.price * art.qte : 0);
  }, 0);

  const handleCreateCommande = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);

    const targetUserId = selectedUserId || String(user?.id || "");
    if (!targetUserId) {
      setError("Veuillez sélectionner un(e) serveuse/serveur.");
      return;
    }

    const invalid = articles.some((art) => !art.boissonId && !art.repasId);
    if (invalid) {
      setError("Veuillez sélectionner un produit pour chaque article de la commande.");
      return;
    }

    const cleanedArticles = articles.map((art) => ({
      boissonId: art.boissonId ? art.boissonId : null,
      repasId: art.repasId ? art.repasId : null,
      qte: Number(art.qte) || 1,
    }));

    setSubmitting(true);
    try {
      await createCommande({
        userId: targetUserId,
        articles: cleanedArticles,
      });
      setSuccess("Commande créée avec succès !");
      setIsCreateOpen(false);
      setArticles([{ selectedKey: "", boissonId: null, repasId: null, qte: 1 }]);
      await fetchData();
    } catch (err) {
      console.error(err);
      const apiErr = err as OrderApiError;
      const detail = apiErr.response?.data?.detail;
      const detailMessage = Array.isArray(detail) ? detail[0]?.msg : detail;
      setError(detailMessage || "Échec de la création de la commande.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleInspect = async (id: string) => {
    setError(null);
    try {
      const res = await getCommande(id);
      setSelectedCommande(res.data);
      setIsInspectOpen(true);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les détails de cette commande.");
    }
  };

  const openEditModal = (cmd: CommandeResponse) => {
    setSelectedCommande(cmd);
    setEditStatut(cmd.statut || "pending");
    setEditTotal(cmd.total || 0);
    setIsEditOpen(true);
  };

  const handleUpdateCommande = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCommande) return;
    setSubmitting(true);
    setError(null);
    try {
      await updateCommande(selectedCommande.id, {
        statut: editStatut,
        total: Number(editTotal),
      });
      setSuccess(`Commande #${selectedCommande.numeroCommande} mise à jour avec succès !`);
      setIsEditOpen(false);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError("Échec de la mise à jour de la commande.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCommande = async (id: string, numero: string) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer la commande ${numero} ?`)) return;
    setError(null);
    try {
      await deleteCommande(id);
      setSuccess(`Commande ${numero} supprimée avec succès.`);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError("Impossible de supprimer cette commande.");
    }
  };

  const filteredCommandes = commandes.filter((cmd) => {
    const term = search.toLowerCase();
    const num = cmd.numeroCommande?.toLowerCase() || "";
    const userName = cmd.user?.name?.toLowerCase() || "";
    const statut = cmd.statut?.toLowerCase() || "";
    const articleMatch = cmd.articles?.some(
      (a) =>
        (a.boisson?.nomBoisson?.toLowerCase() || "").includes(term) ||
        (a.repas?.nomRepas?.toLowerCase() || "").includes(term)
    );
    return num.includes(term) || userName.includes(term) || statut.includes(term) || articleMatch;
  });

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="space-y-2 w-1/3">
            <div className="h-8 bg-black/10 dark:bg-white/5 rounded-xl animate-pulse" />
            <div className="h-4 bg-black/10 dark:bg-white/5 rounded-lg animate-pulse w-2/3" />
          </div>
          <div className="h-12 w-60 bg-black/10 dark:bg-white/5 rounded-2xl animate-pulse" />
        </div>
        <RestaurantSkeleton />
      </div>
    );
  }

  if (isDenied) {
    return (
      <AccessDenied
        requiredRole="STAFF RESTAURANT"
        description="L'accès aux commandes nécessite un rôle de serveur, cuisinier ou administrateur dans un restaurant actif."
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-text-primary-light dark:text-text-primary-dark tracking-tight flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-accent-light" />
            Gestion des Commandes
          </h2>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Consultez et suivez l'état des commandes de votre établissement.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="p-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl flex">
            <button
              onClick={() => handleTabChange("all")}
              className={cn(
                "px-4 py-2 text-xs font-bold rounded-xl transition-all",
                activeTab === "all"
                  ? "bg-accent-light text-white shadow-md"
                  : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light"
              )}
            >
              Toutes les commandes
            </button>
            <button
              onClick={() => handleTabChange("me")}
              className={cn(
                "px-4 py-2 text-xs font-bold rounded-xl transition-all",
                activeTab === "me"
                  ? "bg-accent-light text-white shadow-md"
                  : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light"
              )}
            >
              Mes commandes
            </button>
          </div>

          <div className="relative group min-w-[200px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary-light group-focus-within:text-accent-light transition-colors" />
            <input
              type="text"
              placeholder="Rechercher (N°, article...)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 text-text-primary-light dark:text-text-primary-dark text-xs font-medium"
            />
          </div>

          {!isServeuse && (
            <button
              onClick={() => {
                setIsCreateOpen(true);
                void fetchProducts();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-xs transition-all shadow-lg hover:shadow-accent-light/20 active:scale-[0.98]"
            >
              <Plus size={18} />
              Nouvelle Commande
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-sm font-medium">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-500 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      <OrdersTableList
        commandes={filteredCommandes}
        isServeuse={isServeuse}
        onInspect={handleInspect}
        onEdit={openEditModal}
        onDelete={handleDeleteCommande}
      />

      <CreateOrderModal
        isOpen={isCreateOpen && !isServeuse}
        onClose={() => setIsCreateOpen(false)}
        user={user}
        waiters={waiters}
        selectedUserId={selectedUserId}
        setSelectedUserId={setSelectedUserId}
        articles={articles}
        boissons={boissons}
        repasList={repasList}
        loadingProducts={loadingProducts}
        calculatedTotal={calculatedTotal}
        submitting={submitting}
        getItemDetails={getItemDetails}
        onProductChange={handleProductSelectChange}
        onQuantityChange={handleQuantityChange}
        onAddRow={addArticleRow}
        onRemoveRow={removeArticleRow}
        onSubmit={handleCreateCommande}
      />

      <InspectOrderModal
        isOpen={isInspectOpen}
        commande={selectedCommande}
        onClose={() => setIsInspectOpen(false)}
      />

      <EditOrderModal
        isOpen={isEditOpen && !isServeuse}
        commande={selectedCommande}
        editStatut={editStatut}
        setEditStatut={setEditStatut}
        editTotal={editTotal}
        setEditTotal={setEditTotal}
        submitting={submitting}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleUpdateCommande}
      />
    </div>
  );
};
