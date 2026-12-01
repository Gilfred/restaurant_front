import React from "react";
import { Edit2, Loader2, Sparkles, Upload } from "lucide-react";
import type { MenuFamille, MenuFamilleImage } from "../../../../types/menu";
import { MenuModalShell } from "./MenuModalShell";

interface FamilleModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingFamille: MenuFamille | null;
  familleNom: string;
  setFamilleNom: (val: string) => void;
  familleOrdre: number;
  setFamilleOrdre: (val: number) => void;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const FamilleModal: React.FC<FamilleModalProps> = ({
  isOpen,
  onClose,
  editingFamille,
  familleNom,
  setFamilleNom,
  familleOrdre,
  setFamilleOrdre,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title={editingFamille ? "Modifier la Famille" : "Nouvelle Famille"}
    icon={<Sparkles className="w-5 h-5 text-accent-light animate-pulse" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Nom de la famille
        </label>
        <input
          type="text"
          value={familleNom}
          onChange={(e) => setFamilleNom(e.target.value)}
          required
          placeholder="Entrées, Plats, Desserts, Cocktails..."
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Ordre d'affichage
        </label>
        <input
          type="number"
          value={familleOrdre}
          onChange={(e) => setFamilleOrdre(parseInt(e.target.value) || 0)}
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

interface UploadImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  familles: MenuFamille[];
  selectedFamilleForUpload: string;
  setSelectedFamilleForUpload: (val: string) => void;
  setUploadFile: (file: File | null) => void;
  uploadOrdre: number;
  setUploadOrdre: (val: number) => void;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const UploadImageModal: React.FC<UploadImageModalProps> = ({
  isOpen,
  onClose,
  familles,
  selectedFamilleForUpload,
  setSelectedFamilleForUpload,
  setUploadFile,
  uploadOrdre,
  setUploadOrdre,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen}
    onClose={onClose}
    title="Ajouter une Image"
    icon={<Upload className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Sélectionner la Famille
        </label>
        <select
          value={selectedFamilleForUpload}
          onChange={(e) => setSelectedFamilleForUpload(e.target.value)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        >
          <option value="" className="bg-slate-900 text-white">-- Choisir une famille --</option>
          {familles.map((f) => (
            <option key={f.id} value={f.id} className="bg-slate-900 text-white">
              {f.nom}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Fichier Image (Fichier local)
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
          required
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Ordre
        </label>
        <input
          type="number"
          value={uploadOrdre}
          onChange={(e) => setUploadOrdre(parseInt(e.target.value) || 0)}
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
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Téléverser"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);

interface EditImageModalProps {
  isOpen: boolean;
  editingImage: MenuFamilleImage | null;
  onClose: () => void;
  setEditImageFile: (file: File | null) => void;
  editImageOrdre: number;
  setEditImageOrdre: (val: number) => void;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const EditImageModal: React.FC<EditImageModalProps> = ({
  isOpen,
  editingImage,
  onClose,
  setEditImageFile,
  editImageOrdre,
  setEditImageOrdre,
  submitting,
  onSubmit,
}) => (
  <MenuModalShell
    isOpen={isOpen && Boolean(editingImage)}
    onClose={onClose}
    title="Modifier / Remplacer L'Image"
    icon={<Edit2 className="w-5 h-5 text-accent-light" />}
  >
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Nouveau Fichier Image (Optionnel - Laisser vide pour conserver l'image)
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setEditImageFile(e.target.files?.[0] || null)}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-light/50 focus:border-accent-light transition-all text-text-primary-light dark:text-text-primary-dark text-sm"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-semibold text-text-primary-light dark:text-text-primary-dark uppercase tracking-wider ml-1">
          Ordre
        </label>
        <input
          type="number"
          value={editImageOrdre}
          onChange={(e) => setEditImageOrdre(parseInt(e.target.value) || 0)}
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
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Mettre à jour"}
        </button>
      </div>
    </form>
  </MenuModalShell>
);
