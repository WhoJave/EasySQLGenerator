import React, { useState } from 'react';
import { useQueryStore } from '../store/useQueryStore';
import { generateSQL } from '../utils/sqlGenerator';
import { Bookmark, Save, Trash2, Library } from 'lucide-react';
import type { Snippet } from '../types/sql';

export const SnippetLibrary: React.FC = () => {
    const state = useQueryStore();
    const { savedSnippets, saveSnippet, removeSnippet } = state;
    const [snippetName, setSnippetName] = useState('');

    const handleSave = () => {
        if (!snippetName.trim() || !state.fromTable) return;

        const sql = generateSQL(state);
        const newSnippet: Snippet = {
            id: Math.random().toString(36).substring(7),
            name: snippetName.trim(),
            sql,
            dialect: state.dialect
        };

        saveSnippet(newSnippet);
        setSnippetName(''); // Reset input
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Library size={24} color="var(--accent-primary)" />
                <h2 style={{ margin: 0 }}>Snippet Library</h2>
            </div>

            {/* Save Current Query Section */}
            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    placeholder="Name this snippet..."
                    value={snippetName}
                    onChange={(e) => setSnippetName(e.target.value)}
                    style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-color)', outline: 'none' }}
                />
                <button
                    onClick={handleSave}
                    disabled={!snippetName.trim() || !state.fromTable}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', background: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '6px', cursor: (!snippetName.trim() || !state.fromTable) ? 'not-allowed' : 'pointer', opacity: (!snippetName.trim() || !state.fromTable) ? 0.5 : 1 }}
                >
                    <Save size={16} /> Save
                </button>
            </div>

            {/* List Saved Snippets Section */}
            <div>
                <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Bookmark size={16} /> Saved Snippets
                </h3>

                {savedSnippets.length === 0 ? (
                    <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', color: 'var(--text-muted)', borderRadius: '8px', fontSize: '0.875rem', textAlign: 'center' }}>
                        No snippets saved yet.
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {savedSnippets.map(snippet => (
                            <div key={snippet.id} style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{snippet.name}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'var(--bg-secondary)', borderRadius: '4px', color: 'var(--text-muted)' }}>
                                            {snippet.dialect.toUpperCase()}
                                        </span>
                                        <button
                                            onClick={() => removeSnippet(snippet.id)}
                                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.25rem', color: 'var(--error)' }}
                                            title="Delete Snippet"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="code-font" style={{ fontSize: '0.85rem', color: 'var(--warning)', background: 'var(--bg-secondary)', padding: '0.5rem', borderRadius: '4px', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                                    {snippet.sql}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
};
