import type { QueryState } from '../types/sql';
import { format } from 'sql-formatter';

export function generateSQL(state: QueryState): string {
    if (!state.fromTable) {
        return '-- Select a base table to start generating SQL';
    }

    const selectPart = state.selectColumns.length > 0
        ? state.selectColumns.join(', ')
        : '*';

    let sql = `SELECT ${selectPart} FROM ${state.fromTable}`;

    if (state.joins.length > 0) {
        state.joins.forEach(join => {
            sql += ` ${join.type} JOIN ${join.table} ON ${join.condition}`;
        });
    }

    if (state.whereConditions.length > 0) {
        const conditions = state.whereConditions.map(c => {
            // Very basic formatting logic for strings vs numbers can be enhanced later
            const val = isNaN(Number(c.value)) && !c.value.startsWith('(') && c.operator !== 'IN' && c.operator !== 'IS NULL' && c.operator !== 'IS NOT NULL'
                ? `'${c.value}'`
                : c.value;

            if (c.operator === 'IS NULL' || c.operator === 'IS NOT NULL') {
                return `${c.column} ${c.operator}`;
            }
            return `${c.column} ${c.operator} ${val}`;
        });
        sql += ` WHERE ${conditions.join(' AND ')}`;
    }

    if (state.groupBy && state.groupBy.length > 0) {
        sql += ` GROUP BY ${state.groupBy.join(', ')}`;
    }

    if (state.orderBy && state.orderBy.length > 0) {
        const orders = state.orderBy.map(o => `${o.column} ${o.direction}`);
        sql += ` ORDER BY ${orders.join(', ')}`;
    }

    if (state.limit !== null && state.limit > 0) {
        sql += ` LIMIT ${state.limit}`;
    }

    try {
        return format(sql, { language: state.dialect, keywordCase: 'upper' });
    } catch (e) {
        // Fallback if formatter fails due to incomplete syntax while dragging
        return sql;
    }
}
