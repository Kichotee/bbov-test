import { useContext } from "react";
import { DealContext } from "@/provider/deals-context";

export const useDeals = () => {
  const { projects, editProject, removeProject, addProject } = useContext(DealContext);
  return { projects, editProject, removeProject, addProject };
};
