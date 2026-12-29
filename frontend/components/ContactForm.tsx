'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { ApiError, submitContactMessage } from '@/lib/api';
import type { Locale } from '@/lib/types';

const COPY = {
  fr: {
    name: 'Nom',
    email: 'E-mail',
    message: 'Message',
    projectInterest: 'Projet concerné (optionnel)',
    submit: 'Envoyer',
    submitting: 'Envoi en cours…',
    success: 'Message envoyé. Je vous réponds par e-mail.',
    genericError: "Une erreur est survenue, réessayez dans un instant.",
    validation: {
      name: 'Indiquez votre nom.',
      email: 'Indiquez une adresse e-mail complète, par exemple nom@domaine.bj.',
      message: 'Écrivez votre message.',
      tooLong: 'Ce texte est trop long.',
    },
  },
  en: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    projectInterest: 'Project of interest (optional)',
    submit: 'Send',
    submitting: 'Sending…',
    success: "Message sent. I'll reply by email.",
    genericError: 'Something went wrong, please try again in a moment.',
    validation: {
      name: 'Enter your name.',
      email: 'Enter a full email address, such as name@domain.com.',
      message: 'Write your message.',
      tooLong: 'This text is too long.',
    },
  },
} as const;

type Status = 'idle' | 'submitting' | 'success' | 'error';

// Basic shape check only, not a full RFC 5322 validator. Just needs to catch the
// obviously-invalid case the native `type="email"` constraint used to catch before
// `noValidate` disabled it.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
  projectInterest?: string;
};

type FieldName = 'name' | 'email' | 'projectInterest' | 'message';
type FieldError = { field: FieldName; message: string };
type ValidationCopy = { name: string; email: string; message: string; tooLong: string };

/**
 * Client-side mirror of the backend's `StoreContactMessageRequest` rules (see
 * backend/openapi.yaml). Runs before the API call so a visitor gets instant feedback
 * without a round trip; the backend remains the authoritative validator regardless.
 */
function validateContactForm(values: ContactFormValues, copy: ValidationCopy): FieldError | null {
  const { name, email, message, projectInterest = '' } = values;

  if (!name.trim()) return { field: 'name', message: copy.name };
  if (name.length > 120) return { field: 'name', message: copy.tooLong };

  if (!EMAIL_PATTERN.test(email)) return { field: 'email', message: copy.email };
  if (email.length > 180) return { field: 'email', message: copy.tooLong };

  if (projectInterest.length > 120) return { field: 'projectInterest', message: copy.tooLong };

  if (!message.trim()) return { field: 'message', message: copy.message };
  if (message.length > 5000) return { field: 'message', message: copy.tooLong };

  return null;
}

export function ContactForm({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [invalidField, setInvalidField] = useState<FieldName | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Capture the form element synchronously: React nulls out event.currentTarget
    // once the handler yields (e.g. across an `await`), so it must not be read afterward.
    const formElement = event.currentTarget;

    const form = new FormData(formElement);
    const values = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      message: String(form.get('message') ?? ''),
      projectInterest: String(form.get('projectInterest') ?? '') || undefined,
      website: String(form.get('website') ?? ''),
    };

    // Client-side validation (see validateContactForm above). Runs before any network
    // call so an obviously-invalid submission never reaches the API.
    const validationError = validateContactForm(values, copy.validation);
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError.message);
      setInvalidField(validationError.field);
      formElement.querySelector<HTMLElement>(`#${validationError.field}`)?.focus();
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    setInvalidField(null);

    try {
      await submitContactMessage({
        name: values.name,
        email: values.email,
        message: values.message,
        projectInterest: values.projectInterest,
        locale,
        website: values.website,
      });
      setStatus('success');
      formElement.reset();
    } catch (error) {
      setStatus('error');
      // Only an ApiError carries a backend-authored, visitor-safe message. Anything
      // else (network failure, non-JSON response, etc.) falls back to a generic,
      // localized message rather than leaking a raw TypeError/SyntaxError.
      setErrorMessage(error instanceof ApiError ? error.message : copy.genericError);
    }
  }

  if (status === 'success') {
    return (
      <div className="sent">
        <div className="sent__sheet" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p role="status" className="lead">
          {copy.success}
        </p>
      </div>
    );
  }

  const describe = (field: FieldName) => ({
    id: field,
    name: field,
    'aria-invalid': invalidField === field || undefined,
    'aria-describedby': invalidField === field ? 'form-error' : undefined,
  });

  const error = status === 'error' && (
    <p role="alert" id="form-error" className="form__error">
      {errorMessage}
    </p>
  );

  return (
    // noValidate: the backend is the authoritative validator (see backend/openapi.yaml) and
    // returns human-readable error messages we display ourselves; without this, the browser's
    // native constraint validation on the `type="email"` field silently blocks the submit event
    // for an invalid address, so our own error UI would never get a chance to show.
    <form onSubmit={handleSubmit} noValidate className="form">
      <Field name="name" label={copy.name} error={invalidField === 'name' && error}>
        <input {...describe('name')} type="text" autoComplete="name" required maxLength={120} />
      </Field>
      <Field name="email" label={copy.email} error={invalidField === 'email' && error}>
        <input {...describe('email')} type="email" autoComplete="email" required maxLength={180} />
      </Field>
      <Field name="projectInterest" label={copy.projectInterest} error={invalidField === 'projectInterest' && error}>
        <input {...describe('projectInterest')} type="text" maxLength={120} />
      </Field>
      <Field name="message" label={copy.message} error={invalidField === 'message' && error}>
        <textarea {...describe('message')} required maxLength={5000} rows={6} />
      </Field>

      {/* Honeypot: invisible to a human visitor (off-screen, unreachable by keyboard tab order,
          excluded from autofill), but present in the DOM for a bot to fill in. Any real content
          here makes the backend silently drop the submission; see backend/openapi.yaml. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="form__trap"
      />

      {!invalidField && error}

      <div>
        <button type="submit" disabled={status === 'submitting'} className="btn btn--primary">
          {status === 'submitting' ? copy.submitting : copy.submit}
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: FieldName;
  label: string;
  error: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <div className="field__box">{children}</div>
      {error}
    </div>
  );
}
