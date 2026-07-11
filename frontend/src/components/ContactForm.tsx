import { useState, type FormEvent } from 'react';

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormStatus {
  type: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}

/**
 * FastAPI returns 422 validation errors as a list of objects, and other errors
 * as a plain string. Flatten both to a sentence — rendering the raw list would
 * throw ("objects are not valid as a React child").
 */
function readError(detail: unknown): string | null {
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) {
    const fields = detail
      .map((d) => (Array.isArray(d?.loc) ? d.loc[d.loc.length - 1] : null))
      .filter(Boolean);
    if (fields.length) {
      return `Check these fields and send again: ${fields.join(', ')}.`;
    }
  }
  return null;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<FormStatus>({ type: 'idle' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormStatus({ type: 'loading' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus({
          type: 'success',
          message:
            'Received. You will get a reply within one business day with times for a 30-minute call.',
        });
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        const body = await response.json().catch(() => null);
        setFormStatus({
          type: 'error',
          message:
            readError(body?.detail) ??
            `The server rejected that (${response.status}). Send it again, or write to hello@fastforge.dev.`,
        });
      }
    } catch {
      setFormStatus({
        type: 'error',
        message:
          'That did not reach the server. Check your connection and send again — nothing was saved.',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-12 space-y-7" noValidate>
      <div>
        <label htmlFor="name" className="anno mb-2 block">
          Name <span className="text-ink">*</span>
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="email" className="anno mb-2 block">
          Email <span className="text-ink">*</span>
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="company" className="anno mb-2 block">
          Company <span className="normal-case">(optional)</span>
        </label>
        <input
          type="text"
          id="company"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="message" className="anno mb-2 block">
          What has to work <span className="text-ink">*</span>
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="field resize-none"
        />
      </div>

      {/* Status is announced, not just shown. */}
      <div aria-live="polite">
        {formStatus.type === 'success' && (
          <p className="border-l-2 border-signal bg-paper py-2 pl-4 text-body text-ink">
            {formStatus.message}
          </p>
        )}
        {formStatus.type === 'error' && (
          <p className="border-l-2 border-ink bg-paper py-2 pl-4 text-body text-ink">
            {formStatus.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={formStatus.type === 'loading'}
        className="btn-signal w-full px-7 py-4 text-body sm:w-auto"
      >
        {formStatus.type === 'loading' ? 'Sending…' : 'Send and book a call'}
      </button>
    </form>
  );
}
