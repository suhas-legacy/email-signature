import React from 'react';
import styles from './SignatureForm.module.css';
import { templates } from '../utils/signatureTemplate';

const fields = [
  { id: 'name',        label: 'Full Name',     type: 'text',  placeholder: 'Amresh R',                     half: true },
  { id: 'designation', label: 'Designation',   type: 'text',  placeholder: 'IT',                           half: true },
  { id: 'email',       label: 'Email Address', type: 'email', placeholder: 'amresh@legacyglobalbank.com',   half: false },
  { id: 'phone',       label: 'Phone',         type: 'text',  placeholder: '9597720753',                   half: true },
  { id: 'website',     label: 'Website',       type: 'text',  placeholder: 'Www.Legacyglobalbank.com',     half: true },
];

export default function SignatureForm({ values, onChange, template, onTemplateChange }) {
  return (
    <div className={styles.card}>
      <div className={styles.templateSection}>
        <label className={styles.label}>Signature Style</label>
        <select
          className={styles.select}
          value={template}
          onChange={(e) => onTemplateChange(e.target.value)}
        >
          {templates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <p className={styles.templateDesc}>
          {templates.find((t) => t.id === template)?.description}
        </p>
      </div>
      <div className={styles.grid}>
        {fields.map(f => (
          <div key={f.id} className={`${styles.group} ${!f.half ? styles.full : ''}`}>
            <label htmlFor={f.id} className={styles.label}>{f.label}</label>
            <input
              id={f.id}
              type={f.type}
              className={styles.input}
              placeholder={f.placeholder}
              value={values[f.id]}
              onChange={e => onChange(f.id, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
