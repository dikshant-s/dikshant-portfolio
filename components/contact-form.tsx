'use client';
import { useActionState } from 'react';
import { sendContact, type ContactState } from '@/app/actions';
import { Send } from 'lucide-react';
const initial: ContactState = { status: 'idle', message: '' };
export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  return (
    <form action={action} className="form-grid">
      <div>
        <label className="label" htmlFor="name">
          Name
        </label>
        <input
          className="input"
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
        />
      </div>
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          className="input"
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>
      <div>
        <label className="label" htmlFor="message">
          Message
        </label>
        <textarea
          className="input"
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={3000}
        />
      </div>
      <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={pending}
        style={{ justifySelf: 'start' }}
      >
        <Send size={16} />
        {pending ? 'Sending…' : 'Send message'}
      </button>
      <p
        aria-live="polite"
        role="status"
        style={{
          color: state.status === 'error' ? '#fda4af' : 'var(--accent)',
        }}
      >
        {state.message}
      </p>
    </form>
  );
}
