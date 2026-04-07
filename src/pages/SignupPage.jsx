import { zodResolver } from '@hookform/resolvers/zod';
import { BadgeCheck, LogOut, Mail, ShieldCheck, User } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import AuthCard from '../components/shared/AuthCard';
import InputField from '../components/forms/InputField';
import PasswordField from '../components/forms/PasswordField';
import SubmitButton from '../components/forms/SubmitButton';
import AuthShowcasePanel from '../components/shared/AuthShowcasePanel';
import SocialAuthButton from '../components/shared/SocialAuthButton';
import { useAuth } from '../context/AuthContext';
import { passwordChecklist, signupSchema } from '../lib/validation';

function SignupPage() {
  const { currentUser, loginWithGoogle, logout, register: registerUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const {
    handleSubmit,
    register,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  // These watched values drive the success states and password strength badge in real time.
  const [nameValue, emailValue, passwordValue, confirmPasswordValue] = watch([
    'name',
    'email',
    'password',
    'confirmPassword',
  ]);
  const passwordStrength = getPasswordStrength(passwordValue);

  const onSubmit = handleSubmit(async (values) => {
    try {
      setIsLoading(true);
      await registerUser(values);
      toast.success('Account created successfully. You can now log in.');
      reset();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  });

  const handleGoogleSignup = async () => {
    try {
      setIsGoogleLoading(true);
      const user = await loginWithGoogle();
      toast.success(`Signed in with Google as ${user.name}.`);
      reset();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <AuthCard
      eyebrow="Signup"
      title="Create your account"
      subtitle="Create your account in a few steps."
      alternateText="Already registered?"
      alternateLabel="Sign in"
      alternateHref="/login"
      visual={
        <AuthShowcasePanel
          badge="Create"
          title="Join in style."
          subtitle="Create your account with live validation, Google signup, and a cleaner premium onboarding flow."
          footer="Built for responsive, modern auth journeys"
        />
      }
      headerAction={
        currentUser ? (
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-50 hover:text-slate-950"
          >
            <LogOut size={14} />
            Logout
          </button>
        ) : null
      }
    >
      {/* The signed-in banner is shared with login so auth state feels consistent across pages. */}
      {currentUser ? (
        <div className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          Signed in as <span className="font-semibold">{currentUser.name}</span>
        </div>
      ) : null}

      {/* This compact status row gives quick feedback without adding too much copy. */}
      <div className="mb-6 flex items-center justify-between rounded-3xl border border-slate-200 bg-white/80 px-4 py-3 text-sm">
        <div className="inline-flex items-center gap-2 font-bold text-slate-800">
          <ShieldCheck size={16} className="text-cyan-500" />
          Secure signup
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${passwordStrength.className}`}>
          {passwordStrength.label}
        </span>
      </div>

      <div className="mb-5">
        <SocialAuthButton onClick={handleGoogleSignup} isLoading={isGoogleLoading}>
          Continue with Google
        </SocialAuthButton>
      </div>

      {/* The email form stays as the primary signup path even with social auth available. */}
      <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        <span>Or continue with email</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <form className="space-y-1" onSubmit={onSubmit} noValidate>
        <InputField
          id="signup-name"
          label="Full name"
          placeholder="Alex Johnson"
          icon={User}
          error={errors.name}
          registration={register('name')}
          isValid={Boolean(nameValue) && !errors.name}
          inputProps={{ autoComplete: 'name' }}
        />
        <InputField
          id="signup-email"
          label="Email"
          type="email"
          placeholder="alex@example.com"
          icon={Mail}
          error={errors.email}
          registration={register('email')}
          isValid={Boolean(emailValue) && !errors.email}
          inputProps={{ autoComplete: 'email', spellCheck: false }}
        />
        <PasswordField
          id="signup-password"
          label="Password"
          placeholder="Create a strong password"
          hint="8+ chars"
          error={errors.password}
          registration={register('password')}
          isValid={Boolean(passwordValue) && !errors.password}
          inputProps={{ autoComplete: 'new-password' }}
        />
        <PasswordField
          id="signup-confirm-password"
          label="Confirm password"
          placeholder="Re-enter password"
          error={errors.confirmPassword}
          registration={register('confirmPassword')}
          isValid={Boolean(confirmPasswordValue) && !errors.confirmPassword}
          inputProps={{ autoComplete: 'new-password' }}
        />

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <BadgeCheck size={16} className="text-cyan-500" />
            Password rules
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {passwordChecklist.map((item) => {
              // Mirror the schema rules visually so users get instant guidance while typing.
              const isMatched =
                (item === 'Minimum 8 characters' && passwordValue.length >= 8) ||
                (item === 'At least 1 number' && /\d/.test(passwordValue)) ||
                (item === 'At least 1 special character' &&
                  /[^A-Za-z0-9]/.test(passwordValue));

              return (
                <div
                  key={item}
                  className={`rounded-2xl px-3 py-2 text-xs font-semibold transition ${
                    isMatched ? 'bg-emerald-100 text-emerald-700' : 'bg-white text-slate-400'
                  }`}
                >
                  {item}
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2">
          <SubmitButton disabled={!isValid || isLoading || isGoogleLoading} isLoading={isLoading}>
            Create account
          </SubmitButton>
        </div>
      </form>
    </AuthCard>
  );
}

export default SignupPage;

function getPasswordStrength(password) {
  // This is just a UX hint, not the source of truth; Zod still enforces the real rules.
  const checks = [
    password.length >= 8,
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
    /[A-Z]/.test(password),
  ].filter(Boolean).length;

  if (!password) {
    return {
      label: 'Password strength',
      className: 'bg-slate-100 text-slate-500',
    };
  }

  if (checks <= 1) {
    return {
      label: 'Weak',
      className: 'bg-rose-100 text-rose-600',
    };
  }

  if (checks === 2 || checks === 3) {
    return {
      label: 'Good',
      className: 'bg-amber-100 text-amber-700',
    };
  }

  return {
    label: 'Strong',
    className: 'bg-emerald-100 text-emerald-700',
  };
}
