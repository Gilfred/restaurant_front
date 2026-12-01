import { api } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type {
  CommandeCreate,
  CommandeUpdate,
  CommandeResponse,
  WaiterResponse,
} from "../types/commande";

/**
 * List current restaurant commandes.
 * GET /commandes/
 */
export const listCommandes = () => {
  return api.get<CommandeResponse[]>(ENDPOINTS.COMMANDES.BASE);
};

/**
 * Create a new commande.
 * POST /commandes/
 */
export const createCommande = (data: CommandeCreate) => {
  return api.post<CommandeResponse>(ENDPOINTS.COMMANDES.BASE, data);
};

/**
 * List restaurant waiters (serveuses).
 * GET /commandes/serveuses
 */
export const listWaiters = () => {
  return api.get<WaiterResponse[]>(ENDPOINTS.COMMANDES.WAITERS);
};

/**
 * List my commandes.
 * GET /commandes/me
 */
export const listMyCommandes = () => {
  return api.get<CommandeResponse[]>(ENDPOINTS.COMMANDES.ME);
};

/**
 * Get a specific commande by ID.
 * GET /commandes/{commande_id}
 */
export const getCommande = (commandeId: string) => {
  return api.get<CommandeResponse>(ENDPOINTS.COMMANDES.BY_ID(commandeId));
};

/**
 * Update a specific commande by ID.
 * PATCH /commandes/{commande_id}
 */
export const updateCommande = (commandeId: string, data: CommandeUpdate) => {
  return api.patch<CommandeResponse>(ENDPOINTS.COMMANDES.BY_ID(commandeId), data);
};

/**
 * Delete a specific commande by ID.
 * DELETE /commandes/{commande_id}
 */
export const deleteCommande = (commandeId: string) => {
  return api.delete<string | void>(ENDPOINTS.COMMANDES.BY_ID(commandeId));
};
