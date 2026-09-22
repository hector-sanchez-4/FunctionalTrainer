import {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";

import { injuries as initialInjuries } from "../data/mockData";
import { Injury } from "../types/Injury";

interface InjuryFormData {
  name: string;
  description?: string;
  affectedMuscles: string[];
  affectedJoints: string[];
}

interface InjuriesContextType {
  injuries: Injury[];

  addInjury: (
    clientId: number,
    data: InjuryFormData
  ) => void;

  updateInjury: (
    injuryId: number,
    data: InjuryFormData
  ) => void;

  deleteInjury: (
    injuryId: number
  ) => void;
}

const InjuriesContext =
  createContext<InjuriesContextType | undefined>(
    undefined
  );

interface InjuriesProviderProps {
  children: ReactNode;
}

export function InjuriesProvider({
  children,
}: InjuriesProviderProps) {
  const [injuries, setInjuries] =
    useState<Injury[]>(initialInjuries);

  function addInjury(
    clientId: number,
    data: InjuryFormData
  ) {
    setInjuries((currentInjuries) => {
      const newId =
        Math.max(
          0,
          ...currentInjuries.map(
            (injury) => injury.id
          )
        ) + 1;

      const newInjury: Injury = {
        id: newId,
        clientId,
        name: data.name,
        description: data.description,

        muscles:
          data.affectedMuscles,

        joints:
          data.affectedJoints,
      };

      return [
        ...currentInjuries,
        newInjury,
      ];
    });
  }

  function updateInjury(
    injuryId: number,
    data: InjuryFormData
  ) {
    setInjuries((currentInjuries) =>
      currentInjuries.map((injury) => {
        if (injury.id !== injuryId) {
          return injury;
        }

        return {
          ...injury,
          name: data.name,
          description: data.description,

          muscles:
            data.affectedMuscles,

          joints:
            data.affectedJoints,
        };
      })
    );
  }

  function deleteInjury(
    injuryId: number
  ) {
    setInjuries((currentInjuries) =>
      currentInjuries.filter(
        (injury) =>
          injury.id !== injuryId
      )
    );
  }

  return (
    <InjuriesContext.Provider
      value={{
        injuries,
        addInjury,
        updateInjury,
        deleteInjury,
      }}
    >
      {children}
    </InjuriesContext.Provider>
  );
}

export function useInjuries() {
  const context =
    useContext(InjuriesContext);

  if (!context) {
    throw new Error(
      "useInjuries debe utilizarse dentro de InjuriesProvider"
    );
  }

  return context;
}