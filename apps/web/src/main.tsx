import { StrictMode, Suspense, lazy, Component, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // CSS 복구가 문제일 수도 있으니 일단 보류

// App을 동적으로 불러와서, 로딩 실패 시 에러 보여주기
const App = lazy(() => import('./App.tsx'));

function ErrorOverlay({ error }: { error: any }) {
  return (
    <div style={{ padding: 40, background: '#111', color: '#ff5724', height: '100vh', fontFamily: 'monospace' }}>
      <h1>🚨 APP CRASHED</h1>
      <p>App.tsx를 불러오는 중 오류가 발생했습니다.</p>
      <pre style={{ background: '#222', padding: 20, borderRadius: 8, overflow: 'auto' }}>
        {error?.toString()}
        {error?.stack}
      </pre>
      <button onClick={() => window.location.reload()} style={{ marginTop: 20, padding: 10 }}>Reload</button>
    </div>
  );
}

// 간단한 ErrorBoundary
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean, error: any }> {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error: any) { return { hasError: true, error }; }
  componentDidCatch(error: any, info: any) { console.error("Caught error:", error, info); }
  render() {
    if (this.state.hasError) return <ErrorOverlay error={this.state.error} />;
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <div style={{ background: '#000', minHeight: '100vh', color: 'white' }}>
      <ErrorBoundary>
        <Suspense fallback={<div style={{ padding: 40, fontSize: 24 }}>🚀 Loading Application...</div>}>
          <App />
        </Suspense>
      </ErrorBoundary>
    </div>
  </StrictMode>,
)
