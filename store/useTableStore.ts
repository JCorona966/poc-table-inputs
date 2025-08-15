// store/useTableStore.ts
import { DatatableSchema } from "@/features/table/table";
import { create } from "zustand";

interface TableState {
  rows: DatatableSchema[];
  updateRow: (payload: DatatableSchema) => void;
  updateTable: (rows: DatatableSchema[]) => void;
}

export const useTableStore = create<TableState>((set, get) => ({
  rows: [
    { id: "1", name: "Juan", age: 39, isChecked: false },
    { id: "2", name: "María", age: 20, isChecked: false },
    { id: "3", name: "Pedro", age: 44, isChecked: false },
  ],
  updateRow: (payload) => {
    const rows = get().rows;
    const rowIndex = rows.findIndex((row) => row.id === payload.id);
    if (rowIndex === -1) return;
    rows[rowIndex] = payload;
    set((state) => ({ ...state, rows: rows }));
  },
  updateTable: (rows) => {
    console.log("Values submited: ", rows);
    set((state) => ({ ...state, rows: rows }));
  },
}));
