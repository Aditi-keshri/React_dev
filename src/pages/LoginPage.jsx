import { zodResolver } from '@hookform/resolvers/zod';
import { LogOut, Mail } from 'lucide-react';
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
import { loginSchema } from '../lib/validation';

function LoginPage() {
  const { currentUser, login, loginWithGoogle, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const {
    handleSubmit,
    register,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      remember: true,
    },
  });

  // Watching the inputs lets the UI show live "valid" states without extra local state.
  const [emailValue, passwordValue, rememberValue] = watch(['email', 'password', 'remember']);

  const onSubmit = handleSubmit(async (values) => {
    try {
      setIsLoading(true);
      const user = await login(values);
      toast.success(`Welcome back, ${user.name}.`);
      reset();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  });

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true);
      const user = await loginWithGoogle();
      toast.success(`Signed in with Google as ${user.name}.`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <AuthCard
      eyebrow="Login"
      title="Welcome back"
      subtitle="Sign in to your account."
      alternateText="Need an account?"
      alternateLabel="Signup"
      alternateHref="/signup"
      visual={
        <AuthShowcasePanel
          badge="Access"
          title="Welcome back."
          subtitle="Secure access with smooth validation, Google sign-in, and a polished login flow."
          footer="Professional authentication experience"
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
      {/* When someone is logged in, surface that state directly on the card instead of redirecting away. */}
      {currentUser ? (
        <div className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          Signed in as <span className="font-semibold">{currentUser.name}</span>
        </div>
      ) : null}

      <div className="mb-5">
        <SocialAuthButton onClick={handleGoogleLogin} isLoading={isGoogleLoading}>
          Continue with Google
        </SocialAuthButton>
      </div>

      {/* A light separator keeps social auth and email auth visually distinct. */}
      <div className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        <span>Or sign in with email</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <form className="space-y-1" onSubmit={onSubmit} noValidate>
        <InputField
          id="login-email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          error={errors.email}
          registration={register('email')}
          isValid={Boolean(emailValue) && !errors.email}
          inputProps={{ autoComplete: 'email', spellCheck: false }}
        />
        <PasswordField
          id="login-password"
          label="Password"
          placeholder="Enter your password"
          error={errors.password}
          registration={register('password')}
          hint="Enter your password"
          isValid={Boolean(passwordValue) && !errors.password}
          inputProps={{ autoComplete: rememberValue ? 'current-password' : 'off' }}
        />
        <div className="flex items-center justify-start gap-4 pb-3">
          <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-400"
              {...register('remember')}
            />
            Remember me
          </label>
        </div>
        <div className="pt-2">
          <SubmitButton disabled={!isValid || isLoading || isGoogleLoading} isLoading={isLoading}>
            Sign in
          </SubmitButton>
        </div>
      </form>
    </AuthCard>
  );
}

export default LoginPage;
