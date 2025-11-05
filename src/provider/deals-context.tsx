/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-constructed-context-values */
import { createContext, useCallback, useState } from "react";
import { Projects, IChildren } from "@/types";


interface ProjectsContextProps {
  projects: Projects[] | null;
  addProject: (deal: Projects) => void;
  editProject: (deal: Projects) => void;
  removeProject: (deal: Projects) => void;
}

export const DealContext = createContext<ProjectsContextProps>({
  projects: [],
  addProject: (deal: Projects) => {},
  editProject: (deal: Projects) => {},
  removeProject: (deal: Projects) => {},
});

export const DealsProvider = ({ children }: IChildren) => {
  const [projects, setProjects] = useState<Projects[]>(JSON.parse(localStorage.getItem("Projects") as string) || [
    {
      id: 1,
      product: "Product 1",
      client: "Client 1",
      description: "This is a sample description for Product 1",
      tasks: [],
      stage: "Lead Generated",
      created: Date.now() as number,
    },
    {
      id: 2,
      product: "Product 2",
      client: "Client 2",
      description: "This is a sample description for Product 2",
      tasks: [],
      stage: "Contacted",
      created: Date.now() as number,
    },
    {
      id: 3,
      product: "Product 3",
      client: "Client 3",
      description: "This is a sample description for Product 3",
      tasks: [],
      stage: "Application Submitted",
      created: Date.now() as number,
    }
  ]);

 

  const pushDeal = (deal: Projects) => {
    setProjects((prev) => {
      return [deal, ...prev];
    });
    localStorage.setItem("Projects", JSON.stringify(projects));
  };
  const removeDeal = (oldDeal: Projects) => {
    setProjects((prev) => {
      return projects.filter((deal) => {
        return deal.id !== oldDeal.id;
      });
    });
    localStorage.setItem("Projects", JSON.stringify(projects));
  };
  const editDeal = (deal: Projects) => {
    setProjects((prev) => {
      // eslint-disable-next-line array-callback-return
      return prev.map((lead) => {
        // eslint-disable-next-line no-unused-expressions
        return lead.id === deal.id ? deal : lead;
      });
    });
    localStorage.setItem("Deals", JSON.stringify(projects));
  };

  const contextValue = {
    projects,
    addProject: useCallback((deal: Projects) => {
      return pushDeal(deal);
    }, []),
    removeProject: useCallback((deal: Projects) => {
      return removeDeal(deal);
    }, []),
    editProject: useCallback((deal: Projects) => {
      return editDeal(deal);
    }, []),
  };

  return <DealContext.Provider value={contextValue}>{children}</DealContext.Provider>;
};
