import React, { useState } from 'react'
import Calculator from './Calculator'
import ErrorBoundary from './components/ErrorBoundary'
import PrivacyPolicy from './components/PrivacyPolicy'
import './styles/App.css'
import './styles/Themes.css'
import './styles/components/Modal.css'

function App() {
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <ErrorBoundary>
      <div className='App'>
        <header className='app-header'>
          <h1 className='app-tittle'>Loan Calculator & Tracker</h1>
          <p className='app-subtitle'>Calculate your loan payment and track your progress</p>
        </header>
        <main>
          <Calculator/>
        </main>
        <footer className='app-footer'>
          <p>
            All calculations are performed locally in your browser. Your data is never sent to any server.
          </p>
          <p>
            <button
              onClick={() => setShowPrivacy(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--button-primary-bg)',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: 500
              }}
              aria-label="View privacy policy"
            >
              Privacy Policy
            </button>
            {' • '}
            <span>© {new Date().getFullYear()} Loan Calculator</span>
          </p>
        </footer>

        {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
      </div>
    </ErrorBoundary>
  )
}

export default App
