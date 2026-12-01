import React from "react";
import { FolderPlus, Loader2, Sparkles, Upload, Utensils, Wine } from "lucide-react";
import type { BoissonResponse } from "../../../../types/boisson";
import type {
  MenuBoisson,
  MenuBoissonFamille,
  MenuCategorie,
  MenuFamille,
  MenuRepas,
} from "../../../../types/menu";
import type { RepasResponse } from "../../../../types/repas";
import type { CategoryItem } from "./Menu.types";
import { MenuModalShell } from "./MenuModalShell";

interface CategorieModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingCategorie: MenuCategorie | null;
  categorieNom: string;
  setCategorieNom: (val: string) => void;
  categorieFamilleId: string;
  setCategorieFamilleId: (val: string) => void;
  categorieOrdre: number;
  setCategorieOrdre: (val: number) => void;
  loadingCategoryNoms: boolean;
  categoryNoms: string[];
  familles: MenuFamille[];
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const CategorieModal: React.FC<CategorieModalProps> = ({
  isOpen,
  onClose,
  editingCategorie,
  categorieNom,
  setCategorieNom,
  categorieFamilleId,
  setCategorieFamilleId,
  categorieOrdre,
  setCategorieOrdre,
  loadingCategoryNoms,
  categoryNoms,
  familles,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title={editingCategorie ? "Modifier la Catégorie" : "Nouvelle Catégorie"}
    icon={<Sparkles className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Nom de la catégorie
        </label>
        <select
          value={categorieNom}
          onChange={(e) => setCategorieNom(e.target.value)}
          required
          disabled={loadingCategoryNoms}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm disabled:opacity-50"
        >
          <option value="" className="bg-slate-900 text-white">
            {loadingCategoryNoms ? "Chargement des catégories..." : "-- Sélectionner une catégorie --"}
          </option>
          {Array.from(new Set(categoryNoms.filter(Boolean))).map((nomCat) => (
            <option key={nomCat} value={nomCat} className="bg-slate-900 text-white">
              {nomCat}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Famille de menu
        </label>
        <select
          value={categorieFamilleId}
          onChange={(e) => setCategorieFamilleId(e.target.value)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir parmi les familles existantes --</option>
          {familles.map((f) => (
            <option key={f.id} value={f.id} className="bg-slate-900 text-white">
              {f.nom}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Ordre d'affichage
        </label>
        <input
          type="number"
          value={categorieOrdre}
          onChange={(e) => setCategorieOrdre(parseInt(e.target.value) || 0)}
          placeholder="0"
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark hover:scale-[1.02] transition-all"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-accent-light/20 transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Enregistrer"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);

interface MenuRepasModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingMenuRepas: MenuRepas | null;
  selectedRepasId: string;
  setSelectedRepasId: (val: string) => void;
  selectedCategorieId: string;
  setSelectedCategorieId: (val: string) => void;
  repasOrdre: number;
  setRepasOrdre: (val: number) => void;
  allRestaurantRepas: RepasResponse[];
  categories: CategoryItem[];
  familles: MenuFamille[];
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const MenuRepasModal: React.FC<MenuRepasModalProps> = ({
  isOpen,
  onClose,
  editingMenuRepas,
  selectedRepasId,
  setSelectedRepasId,
  selectedCategorieId,
  setSelectedCategorieId,
  repasOrdre,
  setRepasOrdre,
  allRestaurantRepas,
  categories,
  familles,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title={editingMenuRepas ? "Modifier Plat du Menu" : "Ajouter un Plat au Menu"}
    icon={<Utensils className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Sélectionner un Repas existant
        </label>
        <select
          value={selectedRepasId}
          onChange={(e) => setSelectedRepasId(e.target.value)}
          required
          disabled={Boolean(editingMenuRepas)}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm disabled:opacity-60"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir parmi les repas du restaurant --</option>
          {allRestaurantRepas.map((r) => (
            <option key={r.id} value={r.id} className="bg-slate-900 text-white">
              {r.nomRepas} ({r.prix ? `${r.prix.toLocaleString()} F CFA` : "S/P"})
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Catégorie du Menu
        </label>
        <select
          value={selectedCategorieId}
          onChange={(e) => setSelectedCategorieId(e.target.value)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir dans les catégories de la liste --</option>
          {categories.map((cat, idx) => {
            const catId = typeof cat === "string" ? cat : cat?.id || cat?.nom || cat?.name || "";
            const catNom = typeof cat === "string" ? cat : cat?.nom || cat?.name || cat?.id || `Catégorie ${idx + 1}`;

            let familleNom = "";
            if (typeof cat === "object" && cat !== null) {
              familleNom =
                cat.familleNom ||
                cat.famille_nom ||
                (typeof cat.famille === "object" ? cat.famille?.nom : typeof cat.famille === "string" ? cat.famille : "") ||
                "";

              if (!familleNom) {
                const targetFamId = cat.familleId || cat.famille_id || cat.menuFamilleId || cat.menu_famille_id;
                const matchedFam = familles.find((f) => f.id === targetFamId);
                if (matchedFam) familleNom = matchedFam.nom;
              }
            }

            if (!familleNom) {
              const matchedFam = familles.find((f) => f.id === catId);
              if (matchedFam) familleNom = matchedFam.nom;
            }

            const displayText = familleNom ? `${catNom} — ${familleNom}` : catNom;

            return (
              <option key={catId || idx} value={catId} className="bg-slate-900 text-white">
                {displayText}
              </option>
            );
          })}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Ordre d'affichage
        </label>
        <input
          type="number"
          value={repasOrdre}
          onChange={(e) => setRepasOrdre(parseInt(e.target.value) || 0)}
          placeholder="0"
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark hover:scale-[1.02] transition-all"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-accent-light/20 transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Enregistrer"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);

interface BoissonFamilleModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingBoissonFamille: MenuBoissonFamille | null;
  boissonFamilleNom: string;
  setBoissonFamilleNom: (val: string) => void;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const BoissonFamilleModal: React.FC<BoissonFamilleModalProps> = ({
  isOpen,
  onClose,
  editingBoissonFamille,
  boissonFamilleNom,
  setBoissonFamilleNom,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title={editingBoissonFamille ? "Modifier Famille de Boissons" : "Nouvelle Famille de Boissons"}
    icon={<FolderPlus className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Nom de la famille de boissons
        </label>
        <input
          type="text"
          value={boissonFamilleNom}
          onChange={(e) => setBoissonFamilleNom(e.target.value)}
          required
          placeholder="Ex: Nos boissons en bouteille, Nos boissons importées..."
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark hover:scale-[1.02] transition-all"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-accent-light/20 transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Enregistrer"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);

interface BoissonImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  boissonFamilles: MenuBoissonFamille[];
  selectedBoissonFamilleForUpload: string;
  setSelectedBoissonFamilleForUpload: (val: string) => void;
  setBoissonImageFile: (file: File | null) => void;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const BoissonImageUploadModal: React.FC<BoissonImageUploadModalProps> = ({
  isOpen,
  onClose,
  boissonFamilles,
  selectedBoissonFamilleForUpload,
  setSelectedBoissonFamilleForUpload,
  setBoissonImageFile,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title="Ajouter une Image (Famille Boissons)"
    icon={<Upload className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Famille de Boissons
        </label>
        <select
          value={selectedBoissonFamilleForUpload}
          onChange={(e) => setSelectedBoissonFamilleForUpload(e.target.value)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir une famille --</option>
          {boissonFamilles.map((f) => (
            <option key={f.id} value={f.id} className="bg-slate-900 text-white">
              {f.nom} ({f.images?.length ?? 0}/3 images)
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Fichier Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setBoissonImageFile(e.target.files?.[0] || null)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark hover:scale-[1.02] transition-all"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-accent-light/20 transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Téléverser"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);

interface MenuBoissonModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingMenuBoisson: MenuBoisson | null;
  selectedBoissonFamilleId: string;
  setSelectedBoissonFamilleId: (val: string) => void;
  selectedBoissonId: string;
  setSelectedBoissonId: (val: string) => void;
  boissonFamilles: MenuBoissonFamille[];
  allRestaurantBoissons: BoissonResponse[];
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const MenuBoissonModal: React.FC<MenuBoissonModalProps> = ({
  isOpen,
  onClose,
  editingMenuBoisson,
  selectedBoissonFamilleId,
  setSelectedBoissonFamilleId,
  selectedBoissonId,
  setSelectedBoissonId,
  boissonFamilles,
  allRestaurantBoissons,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title={editingMenuBoisson ? "Modifier l'association de Boisson" : "Ajouter une Boisson à la famille"}
    icon={<Wine className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Famille de Boissons
        </label>
        <select
          value={selectedBoissonFamilleId}
          onChange={(e) => setSelectedBoissonFamilleId(e.target.value)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir la famille destination --</option>
          {boissonFamilles.map((f) => (
            <option key={f.id} value={f.id} className="bg-slate-900 text-white">
              {f.nom}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Sélectionner une Boisson existante
        </label>
        <select
          value={selectedBoissonId}
          onChange={(e) => setSelectedBoissonId(e.target.value)}
          required
          disabled={Boolean(editingMenuBoisson)}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm disabled:opacity-60"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir parmi les boissons du restaurant --</option>
          {allRestaurantBoissons.map((b) => (
            <option key={b.id} value={b.id} className="bg-slate-900 text-white">
              {b.nomBoisson} ({b.prix ? `${b.prix.toLocaleString()} F CFA` : "S/P"})
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3.5 glass-capsule rounded-2xl font-bold text-sm text-text-primary-light dark:text-text-primary-dark hover:scale-[1.02] transition-all"
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 py-3.5 bg-accent-light hover:bg-accent-dark text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-accent-light/20 transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Enregistrer"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);
