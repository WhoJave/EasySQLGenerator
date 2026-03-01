import React, { useState } from 'react';
import { useQueryStore } from '../store/useQueryStore';
import { Database, Plus, Trash2, Server, X } from 'lucide-react';
import type { TableInfo, Column } from '../types/sql';
import { motion } from 'framer-motion';

export const SchemaBuilder: React.FC = () => {
    const { schema, addTableToSchema, updateTableInSchema, removeTableFromSchema } = useQueryStore();
    const [newTableName, setNewTableName] = useState('');
    const [expandedTable, setExpandedTable] = useState<string | null>(null);

    const handleAddTable = () => {
        if (!newTableName.trim() || schema.some(t => t.name === newTableName.trim())) return;

        const newTable: TableInfo = {
            name: newTableName.trim(),
            columns: [
                { name: 'id', type: 'integer', isPrimary: true, hasIndex: true }
            ]
        };
        addTableToSchema(newTable);
        setNewTableName('');
        setExpandedTable(newTable.name);
    };

    const handleAddColumn = (tableName: string) => {
        const table = schema.find(t => t.name === tableName);
        if (!table) return;

        const newColName = `col_${table.columns.length + 1}`;
        const newCol: Column = { name: newColName, type: 'string', isPrimary: false, hasIndex: false };

        updateTableInSchema(tableName, {
            ...table,
            columns: [...table.columns, newCol]
        });
    };

    const handleUpdateColumn = (tableName: string, colIndex: number, updates: Partial<Column>) => {
        const table = schema.find(t => t.name === tableName);
        if (!table) return;

        const newCols = [...table.columns];
        newCols[colIndex] = { ...newCols[colIndex], ...updates };

        updateTableInSchema(tableName, {
            ...table,
            columns: newCols
        });
    };

    const handleRemoveColumn = (tableName: string, colIndex: number) => {
        const table = schema.find(t => t.name === tableName);
        if (!table) return;

        const newCols = [...table.columns];
        newCols.splice(colIndex, 1);

        updateTableInSchema(tableName, {
            ...table,
            columns: newCols
        });
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Server size={24} color="var(--accent-secondary)" />
                <h2 style={{ margin: 0 }}>Schema Builder</h2>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    placeholder="New table name..."
                    value={newTableName}
                    onChange={(e) => setNewTableName(e.target.value)}
                    style={{ flex: 1, padding: '0.6rem', borderRadius: '6px', background: 'var(--bg-tertiary)', color: 'white', border: '1px solid var(--border-color)', outline: 'none' }}
                />
                <button
                    onClick={handleAddTable}
                    disabled={!newTableName.trim()}
                    style={{ background: 'var(--accent-secondary)', color: 'white', border: 'none', borderRadius: '6px', padding: '0 1rem', cursor: newTableName.trim() ? 'pointer' : 'not-allowed', opacity: newTableName.trim() ? 1 : 0.5, display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                    <Plus size={16} /> Add Table
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {schema.map((table) => (
                    <div key={table.name} style={{ background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                        <div
                            style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: expandedTable === table.name ? 'rgba(255,255,255,0.05)' : 'transparent' }}
                            onClick={() => setExpandedTable(expandedTable === table.name ? null : table.name)}
                        >
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Database size={16} color="var(--accent-primary)" />
                                {table.name}
                            </span>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'var(--bg-secondary)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                                    {table.columns.length} columns
                                </span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeTableFromSchema(table.name); }}
                                    style={{ background: 'transparent', border: 'none', color: 'var(--error)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>

                        {expandedTable === table.name && (
                            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} style={{ padding: '0 1rem 1rem 1rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    {table.columns.map((col, idx) => (
                                        <div key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                            <input
                                                type="text"
                                                value={col.name}
                                                onChange={(e) => handleUpdateColumn(table.name, idx, { name: e.target.value })}
                                                style={{ flex: 1, padding: '0.4rem', borderRadius: '4px', background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-color)', outline: 'none', fontSize: '0.85rem' }}
                                            />
                                            <select
                                                value={col.type}
                                                onChange={(e) => handleUpdateColumn(table.name, idx, { type: e.target.value })}
                                                style={{ width: '100px', padding: '0.4rem', borderRadius: '4px', background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', outline: 'none', fontSize: '0.85rem' }}
                                            >
                                                <option value="string">String</option>
                                                <option value="integer">Integer</option>
                                                <option value="decimal">Decimal</option>
                                                <option value="boolean">Boolean</option>
                                                <option value="timestamp">Timestamp</option>
                                                <option value="text">Text</option>
                                            </select>

                                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                                <input type="checkbox" checked={!!col.isPrimary} onChange={(e) => handleUpdateColumn(table.name, idx, { isPrimary: e.target.checked, hasIndex: e.target.checked ? true : col.hasIndex })} />
                                                PK
                                            </label>

                                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                                <input type="checkbox" checked={!!col.hasIndex} onChange={(e) => handleUpdateColumn(table.name, idx, { hasIndex: e.target.checked })} />
                                                IDX
                                            </label>

                                            <button
                                                onClick={() => handleRemoveColumn(table.name, idx)}
                                                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem' }}
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}

                                    <button
                                        onClick={() => handleAddColumn(table.name)}
                                        style={{ marginTop: '0.5rem', padding: '0.4rem', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', border: '1px border dashed var(--border-color)', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
                                    >
                                        <Plus size={14} /> Add Column
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
