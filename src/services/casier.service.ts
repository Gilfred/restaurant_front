import { api } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type { CasierResponse } from "../types/casier";

/**
 * List casiers.
 * GET /casiers/
 */
export const listCasiers = () => {
  return api.get<CasierResponse[]>(ENDPOINTS.CASIERS.BASE);
};
