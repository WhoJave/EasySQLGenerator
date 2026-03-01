import { useQueryStore } from '../store/useQueryStore';
import { Database, Filter, Columns, Settings, Link } from 'lucide-react';
import { motion } from 'framer-motion';
import { ConditionRow } from './ConditionRow';
import { JoinRow } from './JoinRow';
import { MockDataPreview } from './MockDataPreview';
import type { Condition, Dialect, Join } from '../types/sql';

export const VisualBuilder: React.FC = () => {
    const { schema, fromTable, setFromTable, selectColumns, setSelectColumns, whereConditions, addCondition, dialect, setDialect, joins, addJoin, groupBy, setGroupBy, orderBy, setOrderBy } = useQueryStore();

    const activeTableInfo = schema.find((t: import('../types/sql').TableInfo) => t.name === fromTable);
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

    const handleAddJoin = () => {
        const newJoin: Join = {
            id: Math.random().toString(36).substring(7),
            type: 'INNER',
            table: '',
            condition: ''
        };
        addJoin(newJoin);
    };

    const handleColumnToggle = (colName: string) => {
        if (selectColumns.includes(colName)) {
            setSelectColumns(selectColumns.filter(c => c !== colName));
        } else {
            setSelectColumns([...selectColumns, colName]);
        }
    };

    const handleGroupByToggle = (colName: string) => {
        if (groupBy.includes(colName)) {
            setGroupBy(groupBy.filter(c => c !== colName));
        } else {
            setGroupBy([...groupBy, colName]);
        }
    };

    const handleAddOrderBy = (colName: string) => {
        if (orderBy.some(o => o.column === colName)) return;
        setOrderBy([...orderBy, { column: colName, direction: 'ASC' }]);
    };

    const handleRemoveOrderBy = (colName: string) => {
        setOrderBy(orderBy.filter(o => o.column !== colName));
    };

    const handleToggleOrderDirection = (colName: string) => {
        setOrderBy(orderBy.map(o => o.column === colName ? { ...o, direction: o.direction === 'ASC' ? 'DESC' : 'ASC' } : o));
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
                        {schema.map((table) => (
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
                            <Link size={16} /> JOIN Tables
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                            {joins.map(join => (
                                <JoinRow key={join.id} join={join} />
                            ))}
                        </div>

                        <button
                            onClick={handleAddJoin}
                            style={{ padding: '0.5rem 1rem', background: 'var(--bg-tertiary)', border: '1px dashed var(--accent-primary)', color: 'var(--accent-primary)', borderRadius: '6px', cursor: 'pointer', width: '100%', transition: 'all 0.2s' }}
                            onMouseOver={(e) => e.currentTarget.style.background = 'var(--glass-bg)'}
                            onMouseOut={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                        >
                            + Add Join
                        </button>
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

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <section className="builder-section" style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Columns size={16} /> GROUP BY
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {availableColumns.map(col => (
                                    <button
                                        key={col.name}
                                        onClick={() => handleGroupByToggle(col.name)}
                                        style={{
                                            padding: '0.4rem 0.8rem',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            border: '1px solid var(--border-color)',
                                            background: groupBy.includes(col.name) ? 'var(--accent-secondary)' : 'var(--bg-tertiary)',
                                            color: 'white',
                                            transition: 'all 0.2s',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        {col.name}
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="builder-section" style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Filter size={16} /> ORDER BY
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                                {orderBy.map((order) => (
                                    <div key={order.column} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.4rem', background: 'var(--bg-secondary)', borderRadius: '6px', border: '1px solid var(--border-color)' }}>
                                        <span style={{ flex: 1, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{order.column}</span>
                                        <button
                                            onClick={() => handleToggleOrderDirection(order.column)}
                                            style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem', borderRadius: '4px', border: 'none', background: 'var(--accent-primary)', color: 'white', cursor: 'pointer', fontWeight: 600 }}
                                        >
                                            {order.direction}
                                        </button>
                                        <button
                                            onClick={() => handleRemoveOrderBy(order.column)}
                                            style={{ background: 'transparent', border: 'none', color: 'var(--error)', cursor: 'pointer' }}
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <select
                                onChange={(e) => {
                                    if (e.target.value) handleAddOrderBy(e.target.value);
                                    e.target.value = "";
                                }}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-tertiary)', border: '1px dashed var(--accent-primary)', color: 'var(--accent-primary)', outline: 'none' }}
                            >
                                <option value="">+ Add Order By Column</option>
                                {availableColumns.filter(c => !orderBy.some(o => o.column === c.name)).map(col => (
                                    <option key={col.name} value={col.name}>{col.name}</option>
                                ))}
                            </select>
                        </section>
                    </div>

                    {activeTableInfo && <MockDataPreview table={activeTableInfo} />}
                </motion.div>
            )}

        </div>
    );
};
