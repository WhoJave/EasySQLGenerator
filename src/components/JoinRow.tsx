import React from 'react';
import { useQueryStore } from '../store/useQueryStore';
import type { Join } from '../types/sql';
import { X, Link } from 'lucide-react';

interface JoinRowProps {
    join: Join;
}

const JOIN_TYPES = ['INNER', 'LEFT', 'RIGHT', 'FULL'];

export const JoinRow: React.FC<JoinRowProps> = ({ join }) => {
    const { schema, updateJoin, removeJoin } = useQueryStore();

    return (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0.5rem' }}>
                <Link size={16} color="var(--accent-primary)" />
            </div>

            {/* Type Selection */}
            <select
                value={join.type}
                onChange={(e) => updateJoin(join.id, { type: e.target.value as Join['type'] })}
                style={{ flex: '0 0 100px', padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'white', outline: 'none' }}
            >
                {JOIN_TYPES.map(op => (
                    <option key={op} value={op}>{op} JOIN</option>
                ))}
            </select>

            {/* Target Table */}
            <select
                value={join.table}
                onChange={(e) => updateJoin(join.id, { table: e.target.value })}
                style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--warning)', outline: 'none', fontWeight: 500 }}
            >
                <option value="">Select Target Table</option>
                {schema.map(table => (
                    <option key={table.name} value={table.name}>{table.name}</option>
                ))}
            </select>

            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>ON</span>

            {/* ON Condition (Manual text via input for flexibility) */}
            <input
                type="text"
                placeholder="e.g. users.id = posts.user_id"
                value={join.condition}
                onChange={(e) => updateJoin(join.id, { condition: e.target.value })}
                className="code-font"
                style={{ flex: 1.5, padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', outline: 'none' }}
            />

            <button
                onClick={() => removeJoin(join.id)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem', color: 'var(--error)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                title="Remove Join"
            >
                <X size={16} />
            </button>
        </div>
    );
};
