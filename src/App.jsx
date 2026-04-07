import React, { useState, useCallback } from 'react';
import styles from './App.module.css';
import SignatureForm from './components/SignatureForm';
import SignaturePreview from './components/SignaturePreview';
import ActionButtons from './components/ActionButtons';
import Toast from './components/Toast';
import SetupGuide from './components/SetupGuide';
import { getSignatureHTML } from './utils/signatureTemplate';

const DEFAULTS = {
  name: 'Amresh R',
  designation: 'IT',
  email: 'Amresh@legacyglobalbank.com',
  phone: '9597720753',
  website: 'Www.Legacyglobalbank.com',
};

export default function App() {
  const [values, setValues] = useState(DEFAULTS);
  const [template, setTemplate] = useState('classic');
  const [toast, setToast] = useState({ message: '', visible: false });

  const handleChange = useCallback((field, value) => {
    setValues(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleTemplateChange = useCallback((newTemplate) => {
    setTemplate(newTemplate);
  }, []);

  const signatureHTML = getSignatureHTML(
    values.name        || DEFAULTS.name,
    values.designation || DEFAULTS.designation,
    values.email       || DEFAULTS.email,
    values.phone       || DEFAULTS.phone,
    values.website     || DEFAULTS.website,
    template,
  );

  const showToast = (message) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(signatureHTML)
      .then(() => showToast('✅ HTML copied! Paste into your email client.'))
      .catch(() => showToast('❌ Copy failed. Try the download option.'));
  };

  const handleDownload = () => {
    const fullHTML = `<!DOCTYPE html><html><body>${signatureHTML}</body></html>`;
    const blob = new Blob([fullHTML], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'legacy-signature.html';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('⬇ Signature downloaded!');
  };

  return (
    <div className={styles.page}>
      {/* Background glow */}
      <div className={styles.bgGlow} />

      {/* Header */}
      <h1 className={styles.title}>⚜ LEGACY GLOBAL BANK</h1>
      <p className={styles.subtitle}>Email Signature Generator</p>

      {/* Form */}
      <SignatureForm values={values} onChange={handleChange} template={template} onTemplateChange={handleTemplateChange} />

      {/* Preview label */}
      <p className={styles.previewLabel}>✦ Live Preview ✦</p>

      {/* Signature Preview */}
      <SignaturePreview html={signatureHTML} />

      {/* Action Buttons */}
      <ActionButtons onCopy={handleCopy} onDownload={handleDownload} />

      {/* Setup Guide */}
      <SetupGuide />

      {/* Toast */}
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
