import type { TableInfo } from '../types/sql';

export const mockSchema: TableInfo[] = [
    {
        name: 'users',
        columns: [
            { name: 'id', type: 'integer', isPrimary: true, hasIndex: true },
            { name: 'email', type: 'string', hasIndex: true },
            { name: 'full_name', type: 'string', hasIndex: false },
            { name: 'created_at', type: 'timestamp', hasIndex: true },
            { name: 'status', type: 'string', hasIndex: false },
        ]
    },
    {
        name: 'posts',
        columns: [
            { name: 'id', type: 'integer', isPrimary: true, hasIndex: true },
            { name: 'user_id', type: 'integer', hasIndex: true },
            { name: 'title', type: 'string', hasIndex: false },
            { name: 'content', type: 'text', hasIndex: false },
            { name: 'published_at', type: 'timestamp', hasIndex: true },
        ]
    },
    {
        name: 'orders',
        columns: [
            { name: 'id', type: 'integer', isPrimary: true, hasIndex: true },
            { name: 'user_id', type: 'integer', hasIndex: true },
            { name: 'total_amount', type: 'decimal', hasIndex: false },
            { name: 'status', type: 'string', hasIndex: true }
        ]
    }
];
