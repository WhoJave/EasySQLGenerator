import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Condition, Join, QueryState, Dialect, Snippet, TableInfo } from '../types/sql';
import { mockSchema } from '../utils/mockSchema';

interface QueryStore extends QueryState {
    setDialect: (dialect: Dialect) => void;
    saveSnippet: (snippet: Snippet) => void;
    removeSnippet: (id: string) => void;
    setFromTable: (table: string | null) => void;
    setSelectColumns: (columns: string[]) => void;
    addJoin: (join: Join) => void;
    removeJoin: (id: string) => void;
    updateJoin: (id: string, updates: Partial<Join>) => void;
    addCondition: (condition: Condition) => void;
    removeCondition: (id: string) => void;
    updateCondition: (id: string, updates: Partial<Condition>) => void;
    setLimit: (limit: number | null) => void;
    setGroupBy: (columns: string[]) => void;
    setOrderBy: (orderBy: { column: string; direction: 'ASC' | 'DESC' }[]) => void;
    addTableToSchema: (table: TableInfo) => void;
    updateTableInSchema: (tableName: string, newTable: TableInfo) => void;
    removeTableFromSchema: (tableName: string) => void;
    clearQuery: () => void;
}

const initialState: QueryState = {
    fromTable: null,
    selectColumns: [],
    joins: [],
    whereConditions: [],
    groupBy: [],
    orderBy: [],
    limit: null,
    dialect: 'sql',
    schema: mockSchema,
    savedSnippets: [],
    isGenerating: false,
};

export const useQueryStore = create<QueryStore>()(
    persist(
        (set) => ({
            ...initialState,

            setFromTable: (table) => set({ fromTable: table }),

            setSelectColumns: (columns) => set({ selectColumns: columns }),

            addJoin: (join) => set((state) => ({ joins: [...state.joins, join] })),

            removeJoin: (id) => set((state) => ({ joins: state.joins.filter(j => j.id !== id) })),

            updateJoin: (id, updates) => set((state) => ({
                joins: state.joins.map(j => j.id === id ? { ...j, ...updates } : j)
            })),

            addCondition: (condition) => set((state) => ({ whereConditions: [...state.whereConditions, condition] })),

            removeCondition: (id) => set((state) => ({ whereConditions: state.whereConditions.filter(c => c.id !== id) })),

            updateCondition: (id, updates) => set((state) => ({
                whereConditions: state.whereConditions.map(c => c.id === id ? { ...c, ...updates } : c)
            })),

            setLimit: (limit) => set({ limit }),

            setGroupBy: (groupBy) => set({ groupBy }),

            setOrderBy: (orderBy) => set({ orderBy }),

            addTableToSchema: (table) => set((state) => ({ schema: [...state.schema, table] })),

            updateTableInSchema: (tableName, newTable) => set((state) => ({
                schema: state.schema.map(t => t.name === tableName ? newTable : t)
            })),

            removeTableFromSchema: (tableName) => set((state) => ({
                schema: state.schema.filter(t => t.name !== tableName),
                fromTable: state.fromTable === tableName ? null : state.fromTable,
                selectColumns: state.fromTable === tableName ? [] : state.selectColumns
            })),

            setDialect: (dialect) => set({ dialect }),

            saveSnippet: (snippet) => set((state) => ({ savedSnippets: [...state.savedSnippets, snippet] })),

            removeSnippet: (id) => set((state) => ({ savedSnippets: state.savedSnippets.filter(s => s.id !== id) })),

            clearQuery: () => set(initialState),
        }),
        {
            name: 'easysql-storage',
            // Only persist saved snippets and dialect, so the workspace is fresh but library is kept
            // Alternatively persist everything. Let's persist everything for a full resume experience.
        }
    )
);
