// Define base types for our SQL elements

export type Operator = '=' | '!=' | '>' | '<' | '>=' | '<=' | 'LIKE' | 'IN' | 'IS NULL' | 'IS NOT NULL';

export type Dialect = 'sql' | 'mysql' | 'postgresql' | 'sqlite';

export interface Snippet {
    id: string;
    name: string;
    sql: string;
    dialect: Dialect;
}

export interface Column {
    name: string;
    type: string;
    isPrimary?: boolean;
    hasIndex?: boolean;
}

export interface TableInfo {
    name: string;
    columns: Column[];
}

export interface Condition {
    id: string;
    column: string;
    operator: Operator;
    value: string;
}

export interface Join {
    id: string;
    type: 'INNER' | 'LEFT' | 'RIGHT' | 'FULL';
    table: string;
    condition: string; // e.g., "users.id = posts.user_id"
}

export interface QueryState {
    // Base table
    fromTable: string | null;
    // Selected columns (empty means SELECT *)
    selectColumns: string[];
    // Joins
    joins: Join[];
    // Where conditions (currently assumed ANDed together for simplicity)
    whereConditions: Condition[];
    // Advanced Query Capabilities
    groupBy: string[];
    orderBy: { column: string; direction: 'ASC' | 'DESC' }[];
    // Optional limits
    limit: number | null;
    // SQL Dialect
    dialect: Dialect;
    // Current Schema
    schema: TableInfo[];
    // Saved Snippets
    savedSnippets: Snippet[];

    // App visual state
    isGenerating: boolean;
}
