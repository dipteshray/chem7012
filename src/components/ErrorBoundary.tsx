import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 32, maxWidth: 560, margin: '40px auto', fontFamily: 'IBM Plex Sans, sans-serif' }}>
          <h2 style={{ marginBottom: 8 }}>Something went wrong while rendering the page</h2>
          <p style={{ color: '#64748b', marginBottom: 16 }}>{this.state.message}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 18px',
              borderRadius: 10,
              border: 'none',
              background: '#0f5e52',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Reload CHEM7012 Notes
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
