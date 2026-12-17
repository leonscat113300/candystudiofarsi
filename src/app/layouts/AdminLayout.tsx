import React, { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { onIdTokenChanged } from 'firebase/auth';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { BrandLogo } from '../../components/shared/BrandLogo';
import { Button } from '../../components/ui/Button';
import { FormInput } from '../../components/ui/FormInput';
import { useContent } from '../../hooks/useContent';
import {
  adminAuth,
  formatAdminDisplayName,
  isNetworkOrBlockedAuthError,
  isPasswordAuthenticatedUser,
  sendAdminPasswordReset,
  signInAdminWithEmailPassword,
  signOutAdminAuth,
  withAuthTimeout,
} from '../../services/gmailAuth';
import { apiUrl } from '../../utils/api';

export interface AdminOutletContext {
  adminToken: string;
  adminUsername: string;
  authenticated: boolean;
  staticMode: boolean;
  setHeaderMeta: (meta: {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
  }) => void;
}

export const AdminLayout: React.FC = () => {
  const { store, loading } = useContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [staticMode, setStaticMode] = useState(true);
  const [headerMeta, setHeaderMeta] = useState<{
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
  }>({
    title: 'پنل مدیریت کندی گیم',
    subtitle: 'مدیریت متن‌ها، بازی‌ها و لینک استورها',
  });

  useEffect(() => {
    let active = true;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }

    const healthController = new AbortController();
    const healthTimer = window.setTimeout(() => healthController.abort(), 3500);
    fetch(apiUrl('/api/health'), { signal: healthController.signal })
      .then(async (res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setStaticMode(!(res.ok && contentType.includes('application/json')));
      })
      .catch(() => {
        if (!active) return;
        setStaticMode(true);
      })
      .finally(() => {
        window.clearTimeout(healthTimer);
      });

    const authFallbackTimer = window.setTimeout(() => {
      if (active) {
        setCheckingSession(false);
      }
    }, 3500);

    let unsubscribe = () => {};
    try {
      unsubscribe = onIdTokenChanged(
        adminAuth,
        async (user) => {
          if (!active) return;
          if (isPasswordAuthenticatedUser(user) && user) {
            try {
              const token = await withAuthTimeout(user.getIdToken(), 5000);
              if (!active) return;
              setAdminToken(token);
              setAdminUsername(formatAdminDisplayName(user));
              setAuthenticated(true);
            } catch (err) {
              if (!active) return;
              setAdminToken('');
              setAdminUsername('');
              setAuthenticated(false);
              if (isNetworkOrBlockedAuthError(err)) {
                setAuthError(
                  'ارتباط با سرورهای احراز هویت گوگل/فایربیس برقرار نشد. اگر با آی‌پی ایران هستی، برای ورود به پنل مدیریت از فیلترشکن (VPN) استفاده کن.'
                );
              }
            }
          } else {
            setAdminToken('');
            setAdminUsername('');
            setAuthenticated(false);
          }
          window.clearTimeout(authFallbackTimer);
          setCheckingSession(false);
        },
        (err) => {
          window.clearTimeout(authFallbackTimer);
          if (!active) return;
          setAdminToken('');
          setAdminUsername('');
          setAuthenticated(false);
          if (isNetworkOrBlockedAuthError(err)) {
            setAuthError(
              'ارتباط با سرورهای احراز هویت گوگل/فایربیس برقرار نشد. اگر با آی‌پی ایران هستی، برای ورود به پنل مدیریت از فیلترشکن (VPN) استفاده کن.'
            );
          }
          setCheckingSession(false);
        }
      );
    } catch {
      window.clearTimeout(authFallbackTimer);
      setCheckingSession(false);
    }

    return () => {
      active = false;
      window.clearTimeout(healthTimer);
      window.clearTimeout(authFallbackTimer);
      healthController.abort();
      unsubscribe();
    };
  }, []);

  if (loading || !store || checkingSession) {
    return (
      <div className="min-h-screen bg-[#151123] flex items-center justify-center text-[#cbc3d6] text-sm">
        یه لحظه، پنل مدیریت داره لود می‌شه...
      </div>
    );
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setAuthError('ایمیل یا نام کاربری و رمز عبورت رو وارد کن!');
      return;
    }

    setSigningIn(true);
    try {
      const user = await signInAdminWithEmailPassword(trimmedUser, password);
      const token = await withAuthTimeout(user.getIdToken(), 6000);
      setAdminToken(token);
      setAdminUsername(formatAdminDisplayName(user));
      setAuthenticated(true);
      setPassword('');
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (isNetworkOrBlockedAuthError(err)) {
        setAuthError(
          'اتصال به سرویس احراز هویت گوگل/فایربیس برقرار نشد. سرویس‌های گوگل روی آی‌پی ایران محدود هستند؛ لطفاً فیلترشکن (VPN) را روشن کن و دوباره امتحان کن.'
        );
      } else if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'ورود با ایمیل/رمز عبور باید تو کنسول فایربیس (Authentication -> Sign-in method -> Email/Password) فعال بشه.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `دامنه ${window.location.hostname} رو به بخش Authorized domains تو کنسول فایربیس اضافه کن.`
        );
      } else if (code === 'auth/too-many-requests') {
        setAuthError(
          'خیلی تلاش ناموفق داشتی! یه کوچولو صبر کن و دوباره امتحان کن.'
        );
      } else {
        setAuthError('ایمیل یا رمز عبورت اشتباهه، یه بار دیگه امتحان کن.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handlePasswordReset = async () => {
    setAuthError('');
    setAuthNotice('');
    const trimmedUser = username.trim();
    if (!trimmedUser || !trimmedUser.includes('@')) {
      setAuthError('اول ایمیلت رو بالا بنویس تا لینک بازیابی رمز برات بفرستیم.');
      return;
    }
    setResettingPassword(true);
    try {
      await sendAdminPasswordReset(trimmedUser);
      setAuthNotice(`لینک بازیابی رمز عبور به ${trimmedUser} فرستاده شد.`);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (isNetworkOrBlockedAuthError(err)) {
        setAuthError(
          'ارتباط با سرورهای گوگل/فایربیس برقرار نشد. با آی‌پی ایران باید برای بازیابی رمز از فیلترشکن (VPN) استفاده کنی.'
        );
      } else if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'اول ورود با ایمیل/رمز عبور رو تو کنسول فایربیس فعال کن.'
        );
      } else {
        setAuthError('نشد ایمیل بازیابی بفرستیم، ببین ایمیل رو درست نوشتی یا نه.');
      }
    } finally {
      setResettingPassword(false);
    }
  };

  const handleSignOut = async () => {
    await signOutAdminAuth().catch(() => {});
    setAuthenticated(false);
    setAdminToken('');
    setAdminUsername('');
    setUsername('');
    setPassword('');
    setAuthError('');
    setAuthNotice('');
  };

  if (!authenticated) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#151123] text-[#e7defa] flex items-center justify-center p-6 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(118,82,214,0.65) 0%, rgba(21,17,35,0) 70%)',
          }}
        />
        <div className="relative z-10 w-full max-w-md candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <BrandLogo />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7652D6]/20 border border-[#BDA7FF]/25 text-xs font-semibold text-[#cebdff]">
              <Lock size={13} />
              <span>بخش خصوصی مدیریت</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-white">
              ورود به پنل مدیریت
            </h1>
            <p className="text-sm text-[#cbc3d6]">
              با ایمیل یا نام کاربری مدیر و رمزت وارد شو.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <FormInput
              label="ایمیل یا نام کاربری"
              dir="ltr"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ایمیل یا نام کاربری رو بنویس"
              autoComplete="username"
              required
            />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="admin-password-input"
                  className="block text-sm font-medium text-[#e7defa]"
                >
                  رمز عبور
                </label>
                <button
                  type="button"
                  onClick={() => void handlePasswordReset()}
                  disabled={resettingPassword}
                  className="text-xs font-medium text-[#cebdff] hover:text-white transition-colors cursor-pointer"
                >
                  {resettingPassword ? 'داره ارسال می‌شه...' : 'رمزم یادم رفته!'}
                </button>
              </div>
              <div className="relative">
                <input
                  id="admin-password-input"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبورت رو بنویس"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-2xl bg-[#151123] border border-[#BDA7FF]/20 ps-4 pe-11 py-2.5 text-sm text-[#e7defa] placeholder-[#948e9f] focus:outline-none focus:border-[#BDA7FF] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
                  className="absolute end-3 top-1/2 -translate-y-1/2 p-1 text-[#948e9f] hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authError ? (
              <p className="text-sm text-[#ffb4ab]" role="alert">
                {authError}
              </p>
            ) : null}

            {authNotice ? (
              <p className="text-sm text-emerald-300" role="status">
                {authNotice}
              </p>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={signingIn}
              className="w-full"
            >
              {signingIn ? 'داره وارد می‌شه...' : 'بزن بریم تو پنل'}
            </Button>
          </form>

          <div className="pt-2 border-t border-white/10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#cebdff] hover:text-white transition-colors"
            >
              <ArrowLeft size={15} className="rtl:rotate-180" />
              <span>برگشت به سایت کندی گیم</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen flex bg-[#151123] text-[#e7defa]">
      <AdminSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSignOut={handleSignOut}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          title={headerMeta.title}
          subtitle={headerMeta.subtitle}
          action={headerMeta.action}
          onOpenSidebar={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet
            context={
              {
                adminToken,
                adminUsername,
                authenticated,
                staticMode,
                setHeaderMeta,
              } satisfies AdminOutletContext
            }
          />
        </main>
      </div>
    </div>
  );
};
