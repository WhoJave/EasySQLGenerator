import { useQueryStore } from '../store/useQueryStore';
import type { Operator, Condition } from '../types/sql';
import { X } from 'lucide-react';

const OPERATORS: Operator[] = ['=', '!=', '>', '<', '>=', '<=', 'LIKE', 'IN', 'IS NULL', 'IS NOT NULL'];

export const ConditionRow: React.FC<{
    condition: Condition;
    tableCols: { name: string; type: string }[];
}> = ({ condition, tableCols }) => {
    const { updateCondition, removeCondition } = useQueryStore();

    const isUnary = condition.operator === 'IS NULL' || condition.operator === 'IS NOT NULL';

    return (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: 'var(--bg-tertiary)', padding: '0.5rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>

            <select
                value={condition.column}
                onChange={(e) => updateCondition(condition.id, { column: e.target.value })}
                style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-secondary)', color: 'white', border: 'none', outline: 'none' }}
            >
                <option value="">Select Column</option>
                {tableCols.map(col => (
                    <option key={col.name} value={col.name}>{col.name}</option>
                ))}
            </select>

            <select
                value={condition.operator}
                onChange={(e) => updateCondition(condition.id, { operator: e.target.value as Operator })}
                style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-secondary)', color: 'white', border: 'none', outline: 'none' }}
            >
                {OPERATORS.map(op => (
                    <option key={op} value={op}>{op}</option>
                ))}
            </select>

            {!isUnary && (
                <input
                    type="text"
                    placeholder="Value"
                    value={condition.value}
                    onChange={(e) => updateCondition(condition.id, { value: e.target.value })}
                    style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-color)', outline: 'none' }}
                />
            )}

            <button
                onClick={() => removeCondition(condition.id)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.25rem', display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}
            >
                <X size={18} />
            </button>
        </div>
    );
};
