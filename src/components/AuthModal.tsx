import { useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User as UserIcon,
  Loader2,
  AlertCircle,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import { supabase, useAuth } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type Mode = 'signin' | 'signup';

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { session } = useAuth();
  const [mode, setMode] = useState<Mode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'working' | 'error' | 'signedup'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  const close = () => {
    onClose();
    setStatus('idle');
    setErrorMsg('');
    setPassword('');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('working');
    setErrorMsg('');
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        if (data.session) {
          close();
          return;
        }
        setStatus('signedup');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        close();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setErrorMsg(msg);
      setStatus('error');
    }
  };

  const signedUpThenIn = status === 'signedup';

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm animate-fade-in" onClick={close} />
      <div className="relative w-full max-w-md animate-scale-in rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={close}
          aria-label="Close sign in"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-navy-500 hover:bg-navy-50 hover:text-navy-900"
        >
          <X className="h-5 w-5" />
        </button>

        {session ? (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-4 text-xl font-bold text-navy-900">You're signed in</h3>
            <p className="mt-1 text-sm text-navy-500">{session.user.email}</p>
            <Button
              variant="outline"
              className="mt-6 w-full"
              onClick={async () => {
                await supabase.auth.signOut();
                close();
              }}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        ) : signedUpThenIn ? (
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-4 text-xl font-bold text-navy-900">Account created</h3>
            <p className="mt-2 text-sm text-navy-500">
              Check your inbox — we sent a confirmation link to <span className="font-semibold text-navy-800">{email}</span>.
              Confirm to activate your account, then sign in.
            </p>
            <Button variant="secondary" className="mt-6 w-full" onClick={() => setMode('signin')}>
              Back to sign in
            </Button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-xl font-bold text-navy-900">
              {mode === 'signin' ? 'Sign in to Meridian' : 'Create your account'}
            </h3>
            <p className="mt-1 text-sm text-navy-500">
              {mode === 'signin'
                ? 'Manage shipments, schedule pickups and track packages.'
                : 'One account for all your shipping needs.'}
            </p>

            <form className="mt-6 space-y-4" onSubmit={submit}>
              {status === 'error' && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 animate-fade-up">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {errorMsg}
                </div>
              )}
              {mode === 'signup' && (
                <Field icon={UserIcon} label="Full name" type="text" value={fullName} onChange={setFullName} placeholder="Jane Cooper" />
              )}
              <Field icon={Mail} label="Email" type="email" value={email} onChange={setEmail} placeholder="you@company.com" />
              <Field icon={Lock} label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" minLength={6} />
              <Button type="submit" className="w-full" size="lg" disabled={status === 'working' || !email || !password}>
                {status === 'working' ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === 'signin' ? 'Sign in' : 'Create account'}
              </Button>
            </form>

            <p className="mt-4 text-center text-sm text-navy-500">
              {mode === 'signin' ? (
                <>
                  New to Meridian?{' '}
                  <button className="font-bold text-accent-600 hover:text-accent-700" onClick={() => { setMode('signup'); setStatus('idle'); }}>
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button className="font-bold text-accent-600 hover:text-accent-700" onClick={() => { setMode('signin'); setStatus('idle'); }}>
                    Sign in
                  </button>
                </>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  type,
  value,
  onChange,
  placeholder,
  minLength,
}: {
  icon: typeof Mail;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  minLength?: number;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-navy-500">{label}</label>
      <div className="relative mt-2">
        <Icon className={cn('pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400')} />
        <input
          type={type}
          value={value}
          required
          minLength={minLength}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-11 w-full rounded-xl border border-navy-200 bg-white pl-10 pr-3.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
        />
      </div>
    </div>
  );
}
