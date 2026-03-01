import { generateSQL } from './sqlGenerator';
import { analyzeQueryPerformance } from './performanceAnalyzer';
import type { QueryState } from '../types/sql';

const testState1: QueryState = {
    fromTable: 'users',
    selectColumns: [],
    joins: [],
    whereConditions: [
        { id: '1', column: 'email', operator: 'LIKE', value: '%gmail.com' }
    ],
    schema: [],
    groupBy: [],
    orderBy: [],
    limit: null,
    dialect: 'sql',
    savedSnippets: [],
    isGenerating: false,
};

console.log("--- Test 1: SELECT * with leading wildcard LIKE ---");
console.log("SQL Output:\n", generateSQL(testState1));
console.log("Performance Issues:\n", analyzeQueryPerformance(testState1));

const testState2: QueryState = {
    fromTable: 'orders',
    selectColumns: ['id', 'total_amount', 'status'],
    joins: [],
    whereConditions: [
        { id: '2', column: 'user_id', operator: '=', value: '123' },
        { id: '3', column: 'status', operator: '=', value: 'PENDING' }
    ],
    schema: [],
    groupBy: [],
    orderBy: [],
    limit: 100,
    dialect: 'sql',
    savedSnippets: [],
    isGenerating: false,
};

console.log("\n--- Test 2: Explicit columns, missing index vs indexed ---");
console.log("SQL Output:\n", generateSQL(testState2));
console.log("Performance Issues:\n", analyzeQueryPerformance(testState2));
