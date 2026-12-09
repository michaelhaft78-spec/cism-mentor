'use client';
import { useState } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'password' | 'link'>('password');
  const [status, setStatus] = useState<'idle' | 'busy' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('busy');
    setMessage('');
    const supabase = createSupabaseBrowserClient();

    if (mode === 'password') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setStatus('error');
        setMessage(
          /invalid login credentials/i.test(error.message)
            ? 'E-mailadres of wachtwoord klopt niet.'
            : error.message,
        );
        return;
      }
      window.location.href = '/';
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      // Alleen bestaande accounts krijgen een inloglink; er worden nooit nieuwe accounts aangemaakt.
      options: { emailRedirectTo: `${window.location.origin}/auth/callback`, shouldCreateUser: false },
    });
    if (error && /signups? not allowed/i.test(error.message)) {
      // Onbekend adres: zelfde melding als bij succes, zodat niemand kan uitzoeken welke adressen een account hebben.
      setStatus('sent');
    } else if (error) {
      setStatus('error');
      setMessage(
        /rate limit/i.test(error.message)
          ? 'Er zijn te veel inlogmails verstuurd. Wacht een uur of log in met je wachtwoord.'
          : error.message,
      );
    } else {
      setStatus('sent');
    }
  }

  return (
    <main className="login">
      <div className="card login-card">
        <div className="login-brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="currentColor" opacity="0.2" />
              <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h1>CISM Mentor</h1>
        </div>
        <p className="card-sub">Log in om verder te gaan met je examenvoorbereiding.</p>
        {status === 'sent' ? (
          <p className="ok">Check je mailbox en klik op de nieuwste link om in te loggen.</p>
        ) : (
          <form onSubmit={onSubmit}>
            <label>
              E-mailadres
              <input
              type="email"
              required
              autoComplete="email"
              placeholder="jij@voorbeeld.nl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            </label>
            {mode === 'password' && (
              <label>
                Wachtwoord
                <input
                type="password"
                required
                autoComplete="current-password"
                placeholder="Wachtwoord"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              </label>
            )}
            <button type="submit" disabled={status === 'busy'}>
              {status === 'busy' ? 'Bezig…' : mode === 'password' ? 'Inloggen' : 'Stuur inloglink'}
            </button>
            <button
              type="button"
              className="ghost"
              onClick={() => {
                setMode(mode === 'password' ? 'link' : 'password');
                setStatus('idle');
                setMessage('');
              }}
            >
              {mode === 'password' ? 'Liever een inloglink per mail' : 'Inloggen met wachtwoord'}
            </button>
          </form>
        )}
        {status === 'error' && <p className="warn">{message}</p>}
      </div>
    </main>
  );
}
