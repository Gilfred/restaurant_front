import { api } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type {
  RestaurantCreate,
  RestaurantResponse,
  StaffResponse,
  RestaurantActivationHistoryResponse,
  UserRolesUpdate,
  RestaurantUserJoinResponse,
  ApproveRequestPayload,
  MeRestaurantResponse,
  Role,
  Permission,
  CondimentResponse,
  ApproResponse,
  ApproCreate,
  UniteResponse,
} from "../types/restaurant";

export const createRestaurant = (data: RestaurantCreate) => {
  return api.post<RestaurantResponse>(ENDPOINTS.RESTAURANTS.BASE, data);
};

export const listRestaurants = () => {
  return api.get<RestaurantResponse[]>(ENDPOINTS.RESTAURANTS.BASE);
};

export const listInactiveRestaurants = () => {
  return api.get<RestaurantResponse[]>(ENDPOINTS.RESTAURANTS.INACTIVE);
};

export const activateRestaurant = (restaurantId: string) => {
  return api.post<RestaurantResponse>(ENDPOINTS.RESTAURANTS.ACTIVATE(restaurantId));
};

export const getActivationHistory = () => {
  return api.get<RestaurantActivationHistoryResponse[]>(ENDPOINTS.RESTAURANTS.ACTIVATION_HISTORY);
};

export const getRestaurantStaff = () => {
  return api.get<StaffResponse[]>(ENDPOINTS.RESTAURANTS.STAFF);
};

export const updateEmployeeRoles = (employeeId: string, data: UserRolesUpdate) => {
  return api.put<StaffResponse>(ENDPOINTS.RESTAURANTS.STAFF_ROLES(employeeId), data);
};

export const joinRestaurant = (restaurantId: string) => {
  return api.post<RestaurantUserJoinResponse>(ENDPOINTS.RESTAURANT_USERS.JOIN(restaurantId));
};

export const approveJoinRequest = (userId: string, data: ApproveRequestPayload) => {
  return api.post<RestaurantUserJoinResponse>(ENDPOINTS.RESTAURANT_USERS.APPROVE_JOIN(userId), data);
};

export const rejectJoinRequest = (userId: string) => {
  return api.post<RestaurantUserJoinResponse>(ENDPOINTS.RESTAURANT_USERS.REJECT_JOIN(userId));
};

export const getMeRestaurant = () => {
  return api.get<MeRestaurantResponse>(ENDPOINTS.RESTAURANT_USERS.ME_RESTAURANT);
};

export const leaveRestaurant = () => {
  return api.post<string>(ENDPOINTS.RESTAURANT_USERS.LEAVE_RESTAURANT);
};

export const getEmployees = () => {
  return api.get<StaffResponse[]>(ENDPOINTS.RESTAURANT_USERS.EMPLOYEES);
};

export const updateEmployeeRole = (userId: string, data: { roleId: string }) => {
  return api.patch<RestaurantUserJoinResponse>(ENDPOINTS.RESTAURANT_USERS.EMPLOYEE_ROLE(userId), data);
};

export const listRoles = () => {
  return api.get<Role[]>(ENDPOINTS.ROLES.BASE);
};

export const listPermissions = () => {
  return api.get<Permission[]>(ENDPOINTS.PERMISSIONS.BASE);
};

export const listCondiments = () => {
  return api.get<CondimentResponse[]>(ENDPOINTS.CONDIMENTS.BASE);
};

export const createCondiment = (data: { nomcondiment: string }) => {
  return api.post<CondimentResponse>(ENDPOINTS.CONDIMENTS.BASE, data);
};

export const getCondiment = (condimentId: string) => {
  return api.get<CondimentResponse>(ENDPOINTS.CONDIMENTS.BY_ID(condimentId));
};

export const updateCondiment = (condimentId: string, data: { nomcondiment: string }) => {
  return api.put<CondimentResponse>(ENDPOINTS.CONDIMENTS.BY_ID(condimentId), data);
};

export const deleteCondiment = (condimentId: string) => {
  return api.delete<string>(ENDPOINTS.CONDIMENTS.BY_ID(condimentId));
};

export const listAppros = () => {
  return api.get<ApproResponse[]>(ENDPOINTS.APPRO_CUISINE.BASE);
};

export const createAppro = (data: ApproCreate) => {
  return api.post<ApproResponse>(ENDPOINTS.APPRO_CUISINE.BASE, data);
};

export const getAppro = (approId: string) => {
  return api.get<ApproResponse>(ENDPOINTS.APPRO_CUISINE.BY_ID(approId));
};

export const listUnites = () => {
  return api.get<UniteResponse[]>(ENDPOINTS.UNITES.BASE);
};

export const createUnite = (data: { unite: string }) => {
  return api.post<UniteResponse>(ENDPOINTS.UNITES.BASE, data);
};
