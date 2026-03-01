import { VisualBuilder } from './components/VisualBuilder';
import { SqlOutputPanel } from './components/SqlOutputPanel';
import { SnippetLibrary } from './components/SnippetLibrary';

function App() {
  return (
    <div className="app-container">
      <header className="glass-panel" style={{ padding: '1rem', margin: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.25rem', margin: 0 }}>
          <span style={{ color: 'var(--accent-primary)' }}>Easy</span>SQLGenerator
        </h1>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Visual SQL Builder
        </div>
      </header>

      <main style={{ padding: '1rem', display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 1fr', gap: '1.5rem', alignItems: 'start' }}>
        <VisualBuilder />
        <div>
          <SqlOutputPanel />
          <div style={{ marginTop: '1.5rem' }}>
            <SnippetLibrary />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
