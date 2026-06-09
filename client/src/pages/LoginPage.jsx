import React, { useState, useEffect } from 'react';
import {
  Loader2,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  ShoppingBag,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const passwordStrength = (pwd) => {
  if (!pwd) return { label: '', level: 0, color: '#e8e8e8', textColor: '#999' };
  if (pwd.length < 6) return { label: 'Weak', level: 1, color: '#FF4757', textColor: '#FF4757' };
  const hasMix = /[A-Z]/.test(pwd) && /[0-9]/.test(pwd);
  const hasSymbol = /[^A-Za-z0-9]/.test(pwd);
  if (pwd.length >= 8 && hasMix && hasSymbol) {
    return { label: 'Strong', level: 3, color: '#22c55e', textColor: '#22c55e' };
  }
  if (pwd.length >= 6) {
    return { label: 'Medium', level: 2, color: '#f59e0b', textColor: '#f59e0b' };
  }
  return { label: 'Weak', level: 1, color: '#FF4757', textColor: '#FF4757' };
};

const FieldError = ({ message }) => {
  if (!message) return null;
  return (
    <p className="auth-field-error flex items-center gap-1 mt-1.5 text-xs text-[#FF4757] font-body">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      {message}
    </p>
  );
};

const LoginPage = ({ onSuccess, onRegister, initialTab = 'login' }) => {
  const { login, register } = useAuth();
  const [tab, setTab] = useState(initialTab === 'register' ? 'register' : 'login');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState('');
  const [cardFade, setCardFade] = useState(false);

  const strength = passwordStrength(password);
  const passwordsMatch =
    confirmPassword.length > 0 && password.length > 0 && confirmPassword === password;

  useEffect(() => {
    const msg = sessionStorage.getItem('login_message');
    if (msg) {
      setInfo(msg);
      sessionStorage.removeItem('login_message');
    }
  }, []);

  useEffect(() => {
    setTab(initialTab === 'register' ? 'register' : 'login');
  }, [initialTab]);

  const clearFieldError = (field) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setBanner('');
  };

  const switchTab = (next) => {
    setTab(next);
    setErrors({});
    setBanner('');
    setRegisterSuccess('');
  };

  const validateLogin = () => {
    const next = {};
    if (!email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address';
    if (!password) next.password = 'Password is required';
    else if (password.length < 6) next.password = 'Password must be at least 6 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateRegister = () => {
    const next = {};
    if (!name.trim()) next.name = 'Name is required';
    else if (name.trim().length < 2) next.name = 'Name must be at least 2 characters';
    if (!email.trim()) next.email = 'Email is required';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address';
    if (!password) next.password = 'Password is required';
    else if (password.length < 6) next.password = 'Password must be at least 6 characters';
    if (!confirmPassword) next.confirmPassword = 'Please confirm your password';
    else if (confirmPassword !== password) next.confirmPassword = 'Passwords do not match';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setBanner('');
    setInfo('');
    if (!validateLogin()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    try {
      const result = login(email, password);
      if (result.success) {
        setLoginSuccess(true);
        setCardFade(true);
        setTimeout(() => onSuccess?.(), 1000);
      } else if (result.field) {
        setErrors({ [result.field]: result.error });
      } else {
        setBanner(result.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setBanner('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setBanner('');
    setRegisterSuccess('');
    if (!validateRegister()) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    try {
      const result = register({ name, email, password });
      if (result.success) {
        setRegisterSuccess('Account created successfully! Redirecting to login...');
        setTimeout(() => {
          switchTab('login');
          setRegisterSuccess('');
          onSuccess?.();
        }, 1800);
      } else if (result.field) {
        setErrors({ [result.field]: result.error });
      } else {
        setBanner(result.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setBanner('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputWrap = (field, hasRightIcon = false) =>
    [
      'auth-input-wrap relative',
      errors[field] ? 'auth-input-error' : '',
      hasRightIcon ? 'auth-input-has-right' : '',
    ].join(' ');

  const inputClass = 'auth-input w-full h-12 pl-11 pr-11 rounded-xl border-[1.5px] border-[#e8e8e8] text-sm font-body text-[#333] transition-all duration-200 focus:outline-none focus:border-[#FF6B6B] focus:shadow-[0_0_0_3px_rgba(255,107,107,0.12)]';

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6"
      style={{
        background: 'linear-gradient(135deg, #fff5f5 0%, #ffe4e4 50%, #fff0f0 100%)',
      }}
    >
      <style>{`
        .auth-card {
          max-width: 440px;
          width: 100%;
          background: white;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(255, 107, 107, 0.15), 0 4px 20px rgba(0,0,0,0.08);
          padding: 40px 40px 36px;
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .auth-card-fade { opacity: 0; transform: scale(0.98); }
        @media (max-width: 480px) {
          .auth-card { padding: 24px; margin: 0 16px; max-width: calc(100% - 32px); }
        }
        .auth-tab-pill {
          flex: 1;
          padding: 10px 16px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.2s ease;
          border: none;
          cursor: pointer;
          min-height: 44px;
        }
        .auth-tab-active {
          background: white;
          color: #FF6B6B;
          box-shadow: 0 2px 12px rgba(255, 107, 107, 0.25);
        }
        .auth-tab-inactive { background: transparent; color: #888; }
        .auth-field-error { animation: authErrIn 0.2s ease forwards; }
        @keyframes authErrIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .auth-input-error .auth-input { border-color: #FF4757 !important; }
        .auth-submit {
          width: 100%;
          height: 52px;
          border-radius: 14px;
          color: white;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.5px;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
        }
        .auth-submit-primary {
          background: linear-gradient(135deg, #FF6B6B, #FF4757);
          box-shadow: 0 8px 24px rgba(255, 71, 87, 0.35);
        }
        .auth-submit-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(255, 71, 87, 0.45);
        }
        .auth-submit-primary:active:not(:disabled) { transform: translateY(0) scale(0.98); }
        .auth-submit-success { background: linear-gradient(135deg, #22c55e, #16a34a); box-shadow: 0 8px 24px rgba(34,197,94,0.35); }
        .auth-social-btn {
          flex: 1;
          height: 44px;
          border: 1.5px solid #e8e8e8;
          border-radius: 10px;
          background: white;
          font-size: 12px;
          color: #444;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: all 0.2s ease;
          min-height: 44px;
        }
        .auth-social-btn:hover { border-color: #FF6B6B; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
      `}</style>

      <div className={`auth-card ${cardFade ? 'auth-card-fade' : ''}`}>
        <div className="text-center mb-7">
          <div
            className="w-10 h-10 rounded-full mx-auto flex items-center justify-center text-white mb-3"
            style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF4757)' }}
          >
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h1 className="font-heading text-[22px] font-bold text-[#1a1a1a]">Shopique</h1>
          <p className="text-xs text-[#888] mt-1 font-body">Premium Fashion</p>
        </div>

        <div className="flex rounded-full p-1 mb-7" style={{ background: '#f5f5f5' }}>
          <button
            type="button"
            className={`auth-tab-pill ${tab === 'login' ? 'auth-tab-active' : 'auth-tab-inactive'}`}
            onClick={() => switchTab('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab-pill ${tab === 'register' ? 'auth-tab-active' : 'auth-tab-inactive'}`}
            onClick={() => switchTab('register')}
          >
            Register
          </button>
        </div>

        {banner && (
          <p className="mb-4 text-sm text-[#FF4757] bg-red-50 border border-red-100 px-4 py-3 rounded-xl text-center font-body">
            {banner}
          </p>
        )}
        {info && tab === 'login' && !banner && (
          <p className="mb-4 text-sm text-[#FF6B6B] bg-[#fff0f0] px-4 py-3 rounded-xl text-center font-body">
            {info}
          </p>
        )}
        {registerSuccess && (
          <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 px-4 py-3 rounded-xl text-center font-body">
            {registerSuccess}
          </p>
        )}

        {tab === 'login' ? (
          <form onSubmit={handleLoginSubmit}>
            <div className="mb-4">
              <label className="block text-[13px] font-semibold text-[#333] mb-1.5 font-body">
                Email Address
              </label>
              <div className={inputWrap('email')}>
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#aaa] pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  className={inputClass}
                  placeholder="you@email.com"
                />
              </div>
              <FieldError message={errors.email} />
            </div>

            <div className="mb-2">
              <label className="block text-[13px] font-semibold text-[#333] mb-1.5 font-body">
                Password
              </label>
              <div className={inputWrap('password', true)}>
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#aaa] pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError('password');
                  }}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 ${showPassword ? 'text-[#FF6B6B]' : 'text-[#aaa]'}`}
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <FieldError message={errors.password} />
            </div>

            <div className="text-right mb-6">
              <button type="button" className="text-xs text-[#FF6B6B] hover:underline font-body">
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || loginSuccess}
              className={`auth-submit ${loginSuccess ? 'auth-submit-success' : 'auth-submit-primary'}`}
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : loginSuccess ? (
                <>
                  <Check className="h-5 w-5" />
                  Welcome back!
                </>
              ) : (
                'Login'
              )}
            </button>

            <p className="text-center text-xs text-[#999] my-5 font-body">— or continue with —</p>
            <div className="flex gap-2 mb-6">
              <button type="button" className="auth-social-btn font-body">
                <span>G</span> Google
              </button>
              <button type="button" className="auth-social-btn font-body">
                <span>f</span> Facebook
              </button>
            </div>

            <p className="text-center text-sm text-[#666] font-body">
              Don&apos;t have an account?{' '}
              <button type="button" onClick={() => switchTab('register')} className="text-[#FF6B6B] font-semibold">
                Register
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit}>
            <div className="mb-4">
              <label className="block text-[13px] font-semibold text-[#333] mb-1.5 font-body">Full Name</label>
              <div className={inputWrap('name')}>
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#aaa] pointer-events-none" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError('name');
                  }}
                  className={inputClass}
                />
              </div>
              <FieldError message={errors.name} />
            </div>

            <div className="mb-4">
              <label className="block text-[13px] font-semibold text-[#333] mb-1.5 font-body">
                Email Address
              </label>
              <div className={inputWrap('email')}>
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#aaa] pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  className={inputClass}
                />
              </div>
              <FieldError message={errors.email} />
            </div>

            <div className="mb-4">
              <label className="block text-[13px] font-semibold text-[#333] mb-1.5 font-body">Password</label>
              <div className={inputWrap('password', true)}>
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#aaa] pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError('password');
                  }}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 ${showPassword ? 'text-[#FF6B6B]' : 'text-[#aaa]'}`}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-1 flex-1 h-1">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-full h-full transition-colors duration-200"
                        style={{
                          backgroundColor: i <= strength.level ? strength.color : '#e8e8e8',
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold font-body" style={{ color: strength.textColor }}>
                    {strength.label}
                  </span>
                </div>
              )}
              <FieldError message={errors.password} />
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-semibold text-[#333] mb-1.5 font-body">
                Confirm Password
              </label>
              <div className={inputWrap('confirmPassword', true)}>
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#aaa] pointer-events-none" />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearFieldError('confirmPassword');
                  }}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className={`absolute right-10 top-1/2 -translate-y-1/2 p-1 ${showConfirm ? 'text-[#FF6B6B]' : 'text-[#aaa]'}`}
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
                {passwordsMatch && (
                  <Check className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500" />
                )}
              </div>
              <FieldError message={errors.confirmPassword} />
            </div>

            <button type="submit" disabled={loading} className="auth-submit auth-submit-primary">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Create Account'}
            </button>

            <p className="text-center text-sm text-[#666] mt-6 font-body">
              Already have an account?{' '}
              <button type="button" onClick={() => switchTab('login')} className="text-[#FF6B6B] font-semibold">
                Login
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
