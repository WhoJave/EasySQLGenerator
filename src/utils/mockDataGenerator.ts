import type { TableInfo } from '../types/sql';

export function generateMockData(table: TableInfo, rows: number = 5): any[] {
    const data = [];
    for (let i = 0; i < rows; i++) {
        const row: any = {};
        table.columns.forEach(col => {
            if (col.type === 'integer') {
                row[col.name] = Math.floor(Math.random() * 1000) + 1;
            } else if (col.type === 'string' || col.type === 'text') {
                if (col.name.includes('email')) {
                    row[col.name] = `user${Math.floor(Math.random() * 10000)}@example.com`;
                } else if (col.name.includes('status')) {
                    const statuses = ['PENDING', 'ACTIVE', 'COMPLETED', 'FAILED'];
                    row[col.name] = statuses[Math.floor(Math.random() * statuses.length)];
                } else {
                    row[col.name] = `sample_text_${Math.random().toString(36).substring(7)}`;
                }
            } else if (col.type === 'timestamp') {
                const start = new Date(2022, 0, 1).getTime();
                const end = new Date().getTime();
                row[col.name] = new Date(start + Math.random() * (end - start)).toISOString().replace('T', ' ').substring(0, 19);
            } else if (col.type === 'decimal') {
                row[col.name] = (Math.random() * 1000).toFixed(2);
            } else {
                row[col.name] = `mock_${Math.random().toString(36).substring(7)}`;
            }
        });
        data.push(row);
    }
    return data;
}
