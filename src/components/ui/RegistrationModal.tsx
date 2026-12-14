import React, { useEffect, useRef, useState } from 'react';
import { PASS_OPTIONS, type PassKey } from '@/components/conference';
import { Modal } from './Modal';
import { Input } from './Input';

interface RegistrationModalProps {
  open: boolean;
  initialPass?: PassKey;
  onClose: () => void;
}

interface SavedRecord {
  reference: string;
  conference: string;
  dates: string;
  location: string;
  pass: {
    key: PassKey;
    name: string;
    priceFormatted: string;
    priceUsd: number;
  };
  attendee: {
    name: string;
    email: string;
    company: string | null;
    jobTitle: string | null;
  };
  createdAt: string;
  mode: string;
  disclaimer: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateReference(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let res = '';
  for (let i = 0; i < 6; i++) {
    res += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ROOM-2027-${res}`;
}

export function RegistrationModal({
  open,
  initialPass = 'conference',
  onClose,
}: RegistrationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [passKey, setPassKey] = useState<PassKey>(initialPass);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);

  const [nameErr, setNameErr] = useState('');
  const [emailErr, setEmailErr] = useState('');
  const [ackErr, setAckErr] = useState('');
  const [storageErr, setStorageErr] = useState('');
  const [savedRecord, setSavedRecord] = useState<SavedRecord | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setPassKey(initialPass);
      setStep(1);
      setNameErr('');
      setEmailErr('');
      setAckErr('');
      setStorageErr('');
    }
  }, [open, initialPass]);

  useEffect(() => {
    if (open && step === 2) {
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [open, step]);

  const selectedPass = PASS_OPTIONS.find((p) => p.key === passKey) || PASS_OPTIONS[1];

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setNameErr('');
    setEmailErr('');
    setAckErr('');

    let valid = true;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setNameErr('Please enter your full name (cannot be blank).');
      valid = false;
    }
    if (!trimmedEmail) {
      setEmailErr('Email address is required.');
      valid = false;
    } else if (!validateEmail(trimmedEmail)) {
      setEmailErr('Please enter a valid email address (e.g. name@domain.com).');
      valid = false;
    }
    if (!acknowledged) {
      setAckErr('Please check the acknowledgement to proceed.');
      valid = false;
    }

    if (!valid) return;

    setName(trimmedName);
    setEmail(trimmedEmail);
    setCompany((c) => c.trim());
    setJobTitle((t) => t.trim());
    setStorageErr('');
    setStep(3);
  };

  const handleSavePreview = () => {
    const ref = generateReference();
    const record: SavedRecord = {
      reference: ref,
      conference: 'ROOM — Product Management Conference',
      dates: 'September 16–17, 2027',
      location: 'San Francisco, CA',
      pass: {
        key: selectedPass.key,
        name: `${selectedPass.name} Pass`,
        priceFormatted: selectedPass.priceFormatted,
        priceUsd: selectedPass.price,
      },
      attendee: {
        name,
        email,
        company: company || null,
        jobTitle: jobTitle || null,
      },
      createdAt: new Date().toISOString(),
      mode: 'browser-local-preview',
      disclaimer:
        'This is a browser-local registration preview. No ticket has been booked, no payment was collected, and no confirmation email will be sent.',
    };

    try {
      localStorage.setItem(`room-registration-${ref}`, JSON.stringify(record));
      localStorage.setItem(
        'product-room-pass',
        JSON.stringify({
          pass: `${selectedPass.name} Pass`,
          name,
          reference: ref,
          savedAt: record.createdAt,
        })
      );
    } catch {
      setStorageErr(
        'Unable to save to browser storage. Your browser storage may be restricted, private, or full. Your entered details have been preserved above.'
      );
      return;
    }

    setSavedRecord(record);
    setStep(4);
  };

  const handleDownloadJson = () => {
    if (!savedRecord) return;
    try {
      const jsonStr = JSON.stringify(savedRecord, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ROOM-2027-${savedRecord.reference}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('File download failed', err);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      {step === 1 && (
        <div className="reg-container" role="region" aria-label="Registration step 1: Select a pass">
          <span className="dialog-kicker">Registration · Step 1 of 3</span>
          <h2 id="dialog-title" className="reg-title">
            Choose your pass
          </h2>
          <p className="reg-subtitle">
            Select how you want to experience Product Room. You can adjust your choice anytime.
          </p>

          <div className="reg-plan-list" role="radiogroup" aria-label="Conference pass options">
            {PASS_OPTIONS.map((p) => {
              const isSelected = passKey === p.key;
              return (
                <div
                  key={p.key}
                  className={`reg-plan-card ${isSelected ? 'selected' : ''}`}
                  tabIndex={0}
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`${p.name} Pass, ${p.priceFormatted}`}
                  onClick={() => setPassKey(p.key)}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      e.preventDefault();
                      setPassKey(p.key);
                    }
                  }}
                >
                  <input
                    type="radio"
                    name="pass-choice"
                    value={p.key}
                    checked={isSelected}
                    onChange={() => setPassKey(p.key)}
                    className="reg-plan-radio"
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                  <div className="reg-plan-details">
                    <div className="reg-plan-name">
                      <span>{p.name} Pass</span>
                      {p.badge && <span className="reg-plan-badge">{p.badge}</span>}
                    </div>
                    <div className="reg-plan-desc">{p.modalDesc}</div>
                  </div>
                  <div className="reg-plan-price">
                    <span className="reg-plan-amount">${p.price}</span>
                    <span className="reg-plan-currency">USD / person</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="reg-actions">
            <button type="button" className="reg-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="reg-btn-primary" onClick={() => setStep(2)}>
              Continue to attendee details →
            </button>
          </div>

          <p className="dialog-note">
            Frontend preview only. Pass selection does not charge any card or book a seat.
          </p>
        </div>
      )}

      {step === 2 && (
        <div
          className="reg-container"
          role="region"
          aria-label="Registration step 2: Attendee details"
        >
          <span className="dialog-kicker">Registration · Step 2 of 3</span>
          <h2 id="dialog-title" className="reg-title">
            Attendee details
          </h2>
          <p className="reg-subtitle">
            Selected pass: <strong>{selectedPass.name} Pass</strong> ({selectedPass.priceFormatted})
          </p>

          <form className="reg-form" onSubmit={handleStep2Submit} noValidate>
            <Input
              ref={nameInputRef}
              id="reg-name"
              name="name"
              type="text"
              label="Full name"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="e.g. Maya Chen"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={nameErr}
              errorId="reg-name-err"
            />

            <Input
              id="reg-email"
              name="email"
              type="email"
              label="Email address"
              required
              maxLength={120}
              autoComplete="email"
              placeholder="e.g. maya@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailErr}
              errorId="reg-email-err"
            />

            <Input
              id="reg-company"
              name="company"
              type="text"
              label="Company"
              optionalLabel="(optional)"
              maxLength={100}
              autoComplete="organization"
              placeholder="e.g. Milestone Labs"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />

            <Input
              id="reg-title-input"
              name="jobTitle"
              type="text"
              label="Job title"
              optionalLabel="(optional)"
              maxLength={100}
              autoComplete="organization-title"
              placeholder="e.g. Head of Product"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />

            <div className="reg-checkbox-wrap">
              <input
                type="checkbox"
                id="reg-ack"
                name="acknowledged"
                required
                aria-required="true"
                aria-describedby="reg-ack-err"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
              />
              <label htmlFor="reg-ack">
                I acknowledge that this is a browser-local registration preview. No ticket is
                booked, no payment is collected, and no email confirmation will be sent.{' '}
                <span className="req" aria-hidden="true">
                  *
                </span>
              </label>
            </div>
            <span id="reg-ack-err" className="reg-field-error" role="alert">
              {ackErr}
            </span>

            <div className="reg-actions">
              <button type="button" className="reg-btn-secondary" onClick={() => setStep(1)}>
                ← Back to pass
              </button>
              <button type="submit" className="reg-btn-primary">
                Continue to review →
              </button>
            </div>
          </form>

          <p className="dialog-note">
            All information is validated locally and stored solely in this browser session.
          </p>
        </div>
      )}

      {step === 3 && (
        <div className="reg-container" role="region" aria-label="Registration step 3: Review">
          <span className="dialog-kicker">Registration · Step 3 of 3</span>
          <h2 id="dialog-title" className="reg-title">
            Review registration
          </h2>
          <p className="reg-subtitle">
            Please verify your pass selection and attendee information before saving.
          </p>

          {storageErr && (
            <div role="alert" className="reg-error-banner">
              {storageErr}
            </div>
          )}

          <div className="reg-review-box">
            <div className="reg-review-row highlight">
              <span className="reg-review-label">Selected Pass</span>
              <span className="reg-review-val">{selectedPass.name} Pass</span>
            </div>
            <div className="reg-review-row highlight">
              <span className="reg-review-label">Total Amount</span>
              <span className="reg-review-val">{selectedPass.priceFormatted}</span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Full Name</span>
              <span className="reg-review-val">{name}</span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Email</span>
              <span className="reg-review-val">{email}</span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Company</span>
              <span className="reg-review-val">{company || '—'}</span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Job Title</span>
              <span className="reg-review-val">{jobTitle || '—'}</span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Acknowledgement</span>
              <span className="reg-review-val">Confirmed (Browser-local preview)</span>
            </div>
          </div>

          <div className="reg-disclaimer-banner">
            <strong>Important reminder:</strong> This is a browser-local preview only. Saving this
            registration will not charge any payment, book a seat, or send an email.
          </div>

          <div className="reg-actions">
            <button type="button" className="reg-btn-secondary" onClick={() => setStep(2)}>
              ← Edit details
            </button>
            <button type="button" className="reg-btn-primary" onClick={handleSavePreview}>
              Save registration preview ↗
            </button>
          </div>

          <p className="dialog-note">
            Data is saved locally in this browser. You can export a JSON summary on the next screen.
          </p>
        </div>
      )}

      {step === 4 && savedRecord && (
        <div
          className="reg-container reg-success-card"
          role="region"
          aria-label="Registration confirmation"
        >
          <span className="dialog-kicker">Registration Complete</span>
          <h2 id="dialog-title" className="reg-title">
            Preview saved!
          </h2>
          <p className="reg-subtitle">
            Your conference registration preview is now saved locally on this device.
          </p>

          <div role="status" aria-live="polite">
            <span className="block text-[11px] uppercase tracking-[1px] text-[#64748b]">
              Registration Reference
            </span>
            <div className="reg-badge-ref">{savedRecord.reference}</div>
          </div>

          <div className="reg-review-box text-left">
            <div className="reg-review-row">
              <span className="reg-review-label">Pass</span>
              <span className="reg-review-val">
                {savedRecord.pass.name} ({savedRecord.pass.priceFormatted})
              </span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Attendee</span>
              <span className="reg-review-val">{savedRecord.attendee.name}</span>
            </div>
            <div className="reg-review-row">
              <span className="reg-review-label">Email</span>
              <span className="reg-review-val">{savedRecord.attendee.email}</span>
            </div>
          </div>

          <div className="reg-disclaimer-banner">
            <strong>Notice:</strong> No ticket has been booked, no payment was collected, and no
            confirmation email will be sent. This record exists exclusively in your local browser
            storage.
          </div>

          <div className="reg-actions justify-center gap-3.5">
            <button type="button" className="reg-btn-primary" onClick={handleDownloadJson}>
              Download registration summary (JSON) ↓
            </button>
            <button type="button" className="reg-btn-secondary" onClick={onClose}>
              Done / Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
