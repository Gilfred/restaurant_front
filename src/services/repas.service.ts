import { api } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type {
  RepasResponse,
  RepasCreate,
  RepasUpdate
} from "../types/repas";

/**
 * List available meals (repas).
 * GET /repas/
 */
export const listRepas = () => {
  return api.get<RepasResponse[]>(ENDPOINTS.REPAS.BASE);
};

/**
 * Create a new meal.
 * POST /repas/
 */
export const createRepas = (data: RepasCreate) => {
  return api.post<RepasResponse>(ENDPOINTS.REPAS.BASE, data);
};

/**
 * Get details for a single meal.
 * GET /repas/{repas_id}
 */
export const getRepas = (repasId: string) => {
  return api.get<RepasResponse>(ENDPOINTS.REPAS.BY_ID(repasId));
};

/**
 * Update a meal.
 * PATCH /repas/{repas_id}
 */
export const updateRepas = (repasId: string, data: RepasUpdate) => {
  return api.patch<RepasResponse>(ENDPOINTS.REPAS.BY_ID(repasId), data);
};

/**
 * Delete a meal.
 * DELETE /repas/{repas_id}
 */
export const deleteRepas = (repasId: string) => {
  return api.delete(ENDPOINTS.REPAS.BY_ID(repasId));
};
