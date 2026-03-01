import React, { useState } from 'react';
import type { TableInfo } from '../types/sql';
import { generateMockData } from '../utils/mockDataGenerator';
import { DatabaseZap } from 'lucide-react';

interface MockDataPreviewProps {
    table: TableInfo;
}

export const MockDataPreview: React.FC<MockDataPreviewProps> = ({ table }) => {
    const [data, setData] = useState<any[]>([]);

    const handleGenerate = () => {
        setData(generateMockData(table, 5));
    };

    return (
        <div style={{ marginTop: '1.5rem', background: 'var(--bg-tertiary)', borderRadius: '8px', padding: '1rem', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <DatabaseZap size={16} color="var(--accent-primary)" /> Mock Data Preview
                </h3>
                <button
                    onClick={handleGenerate}
                    style={{ padding: '0.4rem 0.8rem', background: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 500 }}
                >
                    Generate Data
                </button>
            </div>

            {data.length > 0 && (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                                {table.columns.map(col => (
                                    <th key={col.name} style={{ padding: '0.5rem', color: 'var(--text-muted)', fontWeight: 600 }}>{col.name}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    {table.columns.map(col => (
                                        <td key={col.name} style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>{row[col.name]}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
