import React from 'react';

const PrivacyPolicy = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="privacy-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="privacy-title">Privacy Policy</h2>
          <button
            onClick={onClose}
            className="modal-close"
            aria-label="Close privacy policy"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p className="last-updated">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

          <section>
            <h3>Introduction</h3>
            <p>
              This Loan Calculator application ("we", "our", or "the app") is committed to protecting your privacy.
              This Privacy Policy explains how we handle your information when you use our loan calculation and tracking service.
            </p>
          </section>

          <section>
            <h3>Information We Collect</h3>
            <p>
              Our application operates entirely in your web browser and does not transmit any personal data to external servers.
              All loan calculations and payment history are stored locally on your device using browser localStorage.
            </p>
            <p>The following information is stored locally on your device:</p>
            <ul>
              <li>Loan principal amount</li>
              <li>Interest rate percentage</li>
              <li>Payment history and dates</li>
              <li>Calculated loan balances and schedules</li>
              <li>Your theme preference (dark/light mode)</li>
            </ul>
          </section>

          <section>
            <h3>How We Use Your Information</h3>
            <p>
              The information stored locally is used solely for:
            </p>
            <ul>
              <li>Calculating loan payments and interest</li>
              <li>Tracking your payment history</li>
              <li>Displaying amortization schedules and charts</li>
              <li>Persisting your data across browser sessions</li>
              <li>Maintaining your preferred theme settings</li>
            </ul>
          </section>

          <section>
            <h3>Data Storage and Security</h3>
            <p>
              All data is stored using your browser's localStorage feature. This means:
            </p>
            <ul>
              <li><strong>Local Only:</strong> Your data never leaves your device</li>
              <li><strong>No Server:</strong> We do not collect, transmit, or store your data on any server</li>
              <li><strong>No Account:</strong> No registration, login, or personal identification is required</li>
              <li><strong>Browser Specific:</strong> Data is stored per browser and is not synced across devices</li>
            </ul>
          </section>

          <section>
            <h3>Cookies and Tracking</h3>
            <p>
              This application does not use cookies or any third-party tracking technologies.
              We do not use analytics services that track your behavior.
            </p>
          </section>

          <section>
            <h3>Your Data Rights</h3>
            <p>
              Since all data is stored locally on your device, you have full control:
            </p>
            <ul>
              <li><strong>Access:</strong> Your data is always accessible while using the app</li>
              <li><strong>Delete:</strong> Click "Reset Loan" to clear all loan data, or clear your browser's localStorage</li>
              <li><strong>Export:</strong> Currently not supported, but data remains in your browser</li>
            </ul>
          </section>

          <section>
            <h3>Third-Party Services</h3>
            <p>
              This application does not integrate with or share data with any third-party services.
            </p>
          </section>

          <section>
            <h3>Children's Privacy</h3>
            <p>
              Our application is not directed at children under 13. We do not knowingly collect any information from children.
            </p>
          </section>

          <section>
            <h3>Changes to This Policy</h3>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be reflected by updating the "Last Updated" date at the top of this policy.
            </p>
          </section>

          <section>
            <h3>Contact</h3>
            <p>
              If you have questions about this Privacy Policy or the application, please contact the developer through the project's repository.
            </p>
          </section>

          <section>
            <h3>Disclaimer</h3>
            <p>
              This loan calculator is provided for informational purposes only. Calculations should be verified with your financial institution.
              We are not responsible for any financial decisions made based on the results from this calculator.
            </p>
          </section>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
