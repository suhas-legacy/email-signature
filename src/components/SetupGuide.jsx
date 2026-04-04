import React from 'react';
import styles from './SetupGuide.module.css';

const guides = [
  {
    icon: '✉',
    iconBg: 'linear-gradient(135deg,#EA4335,#FBBC05)',
    title: 'Gmail',
    warning: "⚠️ Don't paste raw HTML into Gmail — it shows as code text. Use the steps below instead.",
    steps: [
      'Click "Download HTML File" button above',
      'Open the downloaded file in Google Chrome',
      'Press Ctrl+A to select all → Ctrl+C to copy the rendered signature',
      'Go to Gmail → ⚙ Settings → See all settings → General tab',
      'Scroll to Signature → click Create new → give it a name',
      'Click inside the signature editor box → press Ctrl+V to paste',
      'Scroll down → click Save Changes ✅',
    ],
  },
  {
    icon: '📧',
    iconBg: 'linear-gradient(135deg,#0078D4,#00BCF2)',
    title: 'Outlook (Desktop)',
    steps: [
      'Click "Download HTML File" button above',
      'Open the downloaded file in your browser',
      'Select all (Ctrl+A / Cmd+A) → Copy (Ctrl+C)',
      'In Outlook → File → Options → Mail → Signatures',
      'Click New → name it → click in the editor box',
      'Paste (Ctrl+V) the copied signature',
      'Click OK to save',
    ],
  },
  {
    icon: '🌐',
    iconBg: 'linear-gradient(135deg,#0078D4,#00BCF2)',
    title: 'Outlook Web (OWA)',
    steps: [
      'Click "Copy HTML for Email" above',
      'Go to outlook.com → ⚙ Settings → View all Outlook settings',
      'Click Mail → Compose and reply',
      'In the signature editor, click the </> HTML icon',
      'Paste the HTML code',
      'Click Save',
    ],
  },
  {
    icon: '🍎',
    iconBg: 'linear-gradient(135deg,#555,#999)',
    title: 'Apple Mail (Mac)',
    steps: [
      'Click "Download HTML File" above',
      'Open the file in Safari → Select All → Copy',
      'Open Apple Mail → Mail menu → Preferences',
      'Click Signatures tab → select your account → click +',
      'Uncheck "Always match my default message font"',
      'Paste (Cmd+V) into the signature field',
      'Close Preferences — Done!',
    ],
  },
];

export default function SetupGuide() {
  return (
    <div className={styles.wrapper}>
      <p className={styles.sectionLabel}>✦ How to Set Up Your Signature ✦</p>

      <div className={styles.grid}>
        {guides.map((g) => (
          <div key={g.title} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.iconBox} style={{ background: g.iconBg }}>
                {g.icon}
              </div>
              <span className={styles.cardTitle}>{g.title}</span>
            </div>

            {g.warning && (
              <div className={styles.warning}>
                <span dangerouslySetInnerHTML={{ __html: g.warning }} />
              </div>
            )}

            <ol className={styles.steps}>
              {g.steps.map((step, i) => (
                <li key={i} className={styles.step}
                  dangerouslySetInnerHTML={{ __html: step }} />
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className={styles.proTip}>
        <span className={styles.tipIcon}>💡</span>
        <p className={styles.tipText}>
          <strong style={{ color: '#FFD700' }}>Pro Tip:</strong> Some email clients (especially
          Outlook desktop) strip certain CSS. If the signature looks off, open the downloaded HTML
          file in <strong>Chrome or Edge</strong>, select all, copy, and paste directly into the
          Outlook signature editor — this preserves the rich formatting better than pasting raw HTML code.
        </p>
      </div>
    </div>
  );
}
