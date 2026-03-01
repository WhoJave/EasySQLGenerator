import type { QueryState } from '../types/sql';
import { mockSchema } from '../utils/mockSchema';

export interface PerformanceIssue {
    type: 'error' | 'warning' | 'info';
    message: string;
    rule: string;
}

export function analyzeQueryPerformance(state: QueryState): PerformanceIssue[] {
    const issues: PerformanceIssue[] = [];

    if (!state.fromTable) return issues;

    // Rule 1: SELECT * 
    if (state.selectColumns.length === 0) {
        issues.push({
            type: 'warning',
            rule: 'select-star',
            message: 'Using SELECT * can cause performance overhead on large tables. Explicitly specify the columns you need.'
        });
    }

    // Rule 2: Leading Wildcard in LIKE
    state.whereConditions.forEach(cond => {
        if (cond.operator === 'LIKE' && cond.value.startsWith('%')) {
            issues.push({
                type: 'error',
                rule: 'leading-wildcard',
                message: `Leading wildcard used on column '${cond.column}'. This forces a full table scan and bypasses indexes.`
            });
        }

        // Rule 3: Missing Limits on possibly large sets
        // If no limit and no specific where conditions (assuming broad query)
        if (state.limit === null && state.whereConditions.length === 0) {
            issues.push({
                type: 'warning',
                rule: 'missing-limit',
                message: 'Query lacks a WHERE clause and a LIMIT. This might retrieve an massive volume of data.'
            });
        }

        // Rule 4: Analyzing against mock schema (Functions on indexed columns or querying non-indexed columns)
        // Simplified checks
        const colName = cond.column.toLowerCase();

        // Naive check for function usage (e.g. YEAR(date_col))
        if (colName.includes('(') && colName.includes(')')) {
            issues.push({
                type: 'error',
                rule: 'function-on-column',
                message: `Applying functions to left-hand side column '${cond.column}' prevents index usage.`
            });
        }

        // Check index usage from mock schema
        const parentTableInfo = mockSchema.find(t => t.name.toLowerCase() === state.fromTable?.toLowerCase() ||
            // highly native check to support joining table alias logic (users.id) vs (id)
            colName.startsWith(`${t.name.toLowerCase()}.`)
        );

        if (parentTableInfo) {
            // Strip table name if present "users.email" -> "email"
            const cleanColName = colName.includes('.') ? colName.split('.')[1] : colName;
            const schemaCol = parentTableInfo.columns.find((c: import('../types/sql').Column) => c.name.toLowerCase() === cleanColName);

            if (schemaCol && !schemaCol.isPrimary && !schemaCol.hasIndex) {
                issues.push({
                    type: 'info',
                    rule: 'missing-index',
                    message: `Column '${cond.column}' is not indexed. Filtering on this might be slow for large datasets.`
                });
            }
        }
    });

    return issues;
}
