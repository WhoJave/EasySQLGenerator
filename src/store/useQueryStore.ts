import { create } from 'zustand';
import type { Condition, Join, QueryState, Dialect, Snippet } from '../types/sql';

interface QueryStore extends QueryState {
    setDialect: (dialect: Dialect) => void;
    saveSnippet: (snippet: Snippet) => void;
    removeSnippet: (id: string) => void;
    setFromTable: (table: string | null) => void;
    setSelectColumns: (columns: string[]) => void;
    addJoin: (join: Join) => void;
    removeJoin: (id: string) => void;
    addCondition: (condition: Condition) => void;
    removeCondition: (id: string) => void;
    updateCondition: (id: string, updates: Partial<Condition>) => void;
    setLimit: (limit: number | null) => void;
    clearQuery: () => void;
}

const initialState: QueryState = {
    fromTable: null,
    selectColumns: [],
    joins: [],
    whereConditions: [],
    limit: null,
    dialect: 'sql',
    savedSnippets: [],
    isGenerating: false,
};

export const useQueryStore = create<QueryStore>((set) => ({
    ...initialState,

    setFromTable: (table) => set({ fromTable: table }),

    setSelectColumns: (columns) => set({ selectColumns: columns }),

    addJoin: (join) => set((state) => ({ joins: [...state.joins, join] })),

    removeJoin: (id) => set((state) => ({ joins: state.joins.filter(j => j.id !== id) })),

    addCondition: (condition) => set((state) => ({ whereConditions: [...state.whereConditions, condition] })),

    removeCondition: (id) => set((state) => ({ whereConditions: state.whereConditions.filter(c => c.id !== id) })),

    updateCondition: (id, updates) => set((state) => ({
        whereConditions: state.whereConditions.map(c => c.id === id ? { ...c, ...updates } : c)
    })),

    setLimit: (limit) => set({ limit }),

    setDialect: (dialect) => set({ dialect }),

    saveSnippet: (snippet) => set((state) => ({ savedSnippets: [...state.savedSnippets, snippet] })),

    removeSnippet: (id) => set((state) => ({ savedSnippets: state.savedSnippets.filter(s => s.id !== id) })),

    clearQuery: () => set(initialState),
}));
