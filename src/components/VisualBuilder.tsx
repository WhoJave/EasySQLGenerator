import { useQueryStore } from '../store/useQueryStore';
import { mockSchema } from '../utils/mockSchema';
import { Database, Filter, Columns, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { ConditionRow } from './ConditionRow';
import { MockDataPreview } from './MockDataPreview';
import type { Condition, Dialect } from '../types/sql';

export const VisualBuilder: React.FC = () => {
    const { fromTable, setFromTable, selectColumns, setSelectColumns, whereConditions, addCondition, dialect, setDialect } = useQueryStore();

    const activeTableInfo = mockSchema.find((t: import('../types/sql').TableInfo) => t.name === fromTable);
    const availableColumns = activeTableInfo ? activeTableInfo.columns : [];

    const DIALECTS: { value: Dialect; label: string }[] = [
        { value: 'sql', label: 'Standard SQL' },
        { value: 'mysql', label: 'MySQL' },
        { value: 'postgresql', label: 'PostgreSQL' },
        { value: 'sqlite', label: 'SQLite' }
    ];

    const handleAddCondition = () => {
        if (!availableColumns.length) return;
        const newCond: Condition = {
            id: Math.random().toString(36).substring(7),
            column: availableColumns[0].name,
            operator: '=',
            value: ''
        };
        addCondition(newCond);
    };

    const handleColumnToggle = (colName: string) => {
        if (selectColumns.includes(colName)) {
            setSelectColumns(selectColumns.filter(c => c !== colName));
        } else {
            setSelectColumns([...selectColumns, colName]);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Database size={24} color="var(--accent-primary)" />
                <h2 style={{ margin: 0 }}>Visual Builder</h2>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <section className="builder-section" style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Database size={16} /> FROM Table
                    </h3>
                    <select
                        value={fromTable || ''}
                        onChange={(e) => {
                            setFromTable(e.target.value || null);
                            setSelectColumns([]);
                        }}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', appearance: 'none' }}
                    >
                        <option value="">-- Select a Base Table --</option>
                        {mockSchema.map((table) => (
                            <option key={table.name} value={table.name}>{table.name}</option>
                        ))}
                    </select>
                </section>

                <section className="builder-section" style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Settings size={16} /> SQL Dialect
                    </h3>
                    <select
                        value={dialect}
                        onChange={(e) => setDialect(e.target.value as Dialect)}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'white', outline: 'none', appearance: 'none' }}
                    >
                        {DIALECTS.map((d) => (
                            <option key={d.value} value={d.value}>{d.label}</option>
                        ))}
                    </select>
                </section>
            </div>

            {fromTable && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <section className="builder-section">
                        <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Columns size={16} /> SELECT Columns
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            <button
                                onClick={() => setSelectColumns([])}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '20px',
                                    cursor: 'pointer',
                                    border: '1px solid var(--border-color)',
                                    background: selectColumns.length === 0 ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                    color: 'white',
                                    transition: 'all 0.2s'
                                }}
                            >
                                * (All)
                            </button>
                            {availableColumns.map(col => (
                                <button
                                    key={col.name}
                                    onClick={() => handleColumnToggle(col.name)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        borderRadius: '20px',
                                        cursor: 'pointer',
                                        border: '1px solid var(--border-color)',
                                        background: selectColumns.includes(col.name) ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                                        color: 'white',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {col.name}
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="builder-section" style={{ marginTop: '1.5rem' }}>
                        <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Filter size={16} /> WHERE Conditions
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                            {whereConditions.map(cond => (
                                <ConditionRow key={cond.id} condition={cond} tableCols={availableColumns} />
                            ))}
                        </div>

                        <button
                            onClick={handleAddCondition}
                            style={{ padding: '0.5rem 1rem', background: 'var(--bg-tertiary)', border: '1px dashed var(--accent-primary)', color: 'var(--accent-primary)', borderRadius: '6px', cursor: 'pointer', width: '100%', transition: 'all 0.2s' }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'var(--glass-bg)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                        >
                            + Add Condition
                        </button>
                    </section>

                    {activeTableInfo && <MockDataPreview table={activeTableInfo} />}
                </motion.div>
            )}

        </div>
    );
};
