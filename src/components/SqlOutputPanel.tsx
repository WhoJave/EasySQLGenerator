import { useQueryStore } from '../store/useQueryStore';
import { generateSQL } from '../utils/sqlGenerator';
import { analyzeQueryPerformance } from '../utils/performanceAnalyzer';
import { Code, AlertTriangle, Info, CheckCircle, Copy, Download, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export const SqlOutputPanel: React.FC = () => {
    const state = useQueryStore();
    const [copied, setCopied] = useState(false);
    const sql = generateSQL(state);
    const issues = analyzeQueryPerformance(state);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(sql);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([sql], { type: 'text/sql' });
        element.href = URL.createObjectURL(file);
        element.download = "query.sql";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Code size={24} color="var(--success)" />
                    <h2 style={{ margin: 0 }}>Generated SQL</h2>
                </div>
                {state.fromTable && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={handleCopy}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 0.8rem', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s' }}
                            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                        >
                            {copied ? <CheckCircle2 size={14} color="var(--success)" /> : <Copy size={14} />}
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                            onClick={handleDownload}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 0.8rem', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s' }}
                            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                        >
                            <Download size={14} /> Download .sql
                        </button>
                    </div>
                )}
            </div>

            <div
                className="code-font"
                style={{
                    padding: '1rem',
                    backgroundColor: 'rgba(0,0,0,0.3)',
                    borderRadius: '8px',
                    flexGrow: 1,
                    color: 'var(--accent-primary)',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-all',
                    border: '1px solid var(--border-color)',
                    maxHeight: '400px',
                    overflowY: 'auto'
                }}
            >
                {sql}
            </div>

            <div style={{ marginTop: 'auto' }}>
                <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    Performance Analysis
                </h3>
                {issues.length === 0 && state.fromTable ? (
                    <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                        <CheckCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '0.875rem' }}>Query looks optimal based on provided schema!</span>
                    </div>
                ) : !state.fromTable ? (
                    <div style={{ padding: '0.75rem', background: 'var(--bg-tertiary)', color: 'var(--text-muted)', borderRadius: '8px', fontSize: '0.875rem' }}>
                        Select a table to see performance analysis.
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {issues.map((issue, i) => {
                            const colorMap = {
                                error: 'var(--error)',
                                warning: 'var(--warning)',
                                info: 'var(--accent-primary)'
                            };
                            const bgMap = {
                                error: 'rgba(239, 68, 68, 0.1)',
                                warning: 'rgba(245, 158, 11, 0.1)',
                                info: 'rgba(59, 130, 246, 0.1)'
                            };
                            const Icon = issue.type === 'info' ? Info : AlertTriangle;

                            return (
                                <div key={i} style={{ padding: '0.75rem', background: bgMap[issue.type], color: colorMap[issue.type], borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                                    <Icon size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <span style={{ fontSize: '0.875rem', lineHeight: '1.4' }}>{issue.message}</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};
