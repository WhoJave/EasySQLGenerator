import { SchemaBuilder } from './components/SchemaBuilder';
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

      <main style={{ padding: '1rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <SchemaBuilder />
        </div>
        <div style={{ flex: '2 1 600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <VisualBuilder />
          <SnippetLibrary />
        </div>
        <div style={{ flex: '1 1 450px' }}>
          <SqlOutputPanel />
        </div>
      </main>
    </div>
  );
}

export default App;
