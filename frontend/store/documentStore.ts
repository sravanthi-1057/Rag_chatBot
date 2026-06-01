import { create } from "zustand";

interface DocumentStore {

  refreshKey: number;

  refresh: () => void;
}

export const useDocumentStore =
create<DocumentStore>((set) => ({

  refreshKey: 0,

  refresh: () =>
    set((state) => ({
      refreshKey:
        state.refreshKey + 1,
    })),

}));