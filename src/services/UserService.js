import apiClient from "./apiClient";

export const getUsers = () => {
  return apiClient.get("/users");
};