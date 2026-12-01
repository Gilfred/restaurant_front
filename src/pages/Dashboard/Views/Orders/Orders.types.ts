export interface OrderArticleForm {
  selectedKey: string; // "boisson:<id>" or "repas:<id>"
  boissonId: string | null;
  repasId: string | null;
  qte: number;
}

export interface OrderApiError {
  response?: {
    status?: number;
    data?: {
      detail?: string | Array<{ msg?: string }>;
      message?: string;
    };
  };
}

export const getOrderStatusBadgeProps = (statut: string): { label: string; className: string } => {
  switch (statut?.toLowerCase()) {
    case "pending":
    case "en attente":
      return { label: "En attente", className: "bg-warning-light/10 text-warning-light" };
    case "completed":
    case "terminee":
    case "servie":
      return { label: "Terminée", className: "bg-success-light/10 text-success-light" };
    case "cancelled":
    case "annulee":
      return { label: "Annulée", className: "bg-danger-light/10 text-danger-light" };
    default:
      return { label: statut, className: "bg-slate-500/10 text-slate-400" };
  }
};
