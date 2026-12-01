import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import '@/../css/auth-exact.css';

type Mode = 'login' | 'register';
type Look = { x: number; y: number };

const EyeIcon = ({ open }: { open: boolean }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" strokeWidth="1.8">
        {open ? (
            <>
                <path d="M2.8 12s3.3-5.2 9.2-5.2 9.2 5.2 9.2 5.2-3.3 5.2-9.2 5.2S2.8 12 2.8 12Z" />
                <circle cx="12" cy="12" r="2.3" />
            </>
        ) : (
            <>
                <path d="M3 3l18 18M10.6 6.9c.5-.1.9-.1 1.4-.1 5.9 0 9.2 5.2 9.2 5.2a15 15 0 0 1-2.6 3.1M6.3 8.2A14 14 0 0 0 2.8 12s3.3 5.2 9.2 5.2c1.2 0 2.3-.2 3.2-.6" />
            </>
        )}
    </svg>
);

function DoctorHero({
    look,
    isDarkGlasses,
    doctorRef,
}: {
    look: Look;
    isDarkGlasses: boolean;
    doctorRef: React.RefObject<HTMLDivElement | null>;
}) {
    const pupilX = Math.max(-5, Math.min(5, look.x * 6));
    const pupilY = Math.max(-4, Math.min(4, look.y * 5));

    return (
        <div ref={doctorRef} className="doctor-hero-wrapper">
            <div className="doctor" aria-label="Dr. Umed, your care assistant">
                <div className="doctor__halo" />
                <div
                    className="doctor__head"
                    style={{
                        transform: `rotate(${look.x * 15}deg) translate(${look.x * 9}px, ${look.y * 7}px)`,
                    }}
                >
                    <div className="doctor__hair" />
                    <div className="doctor__ear doctor__ear--left" />
                    <div className="doctor__ear doctor__ear--right" />
                    <div className={`doctor__glasses ${isDarkGlasses ? 'is-dark' : ''}`}>
                        <i>
                            <span
                                className="pupil"
                                style={{
                                    transform: `translate(${pupilX}px, ${pupilY}px)`,
                                }}
                            />
                        </i>
                        <i>
                            <span
                                className="pupil"
                                style={{
                                    transform: `translate(${pupilX}px, ${pupilY}px)`,
                                }}
                            />
                        </i>
                    </div>
                    <div className="doctor__smile" />
                </div>
                <div className="doctor__body">
                    <div className="doctor__shirt" />
                    <div className="doctor__coat doctor__coat--left" />
                    <div className="doctor__coat doctor__coat--right" />
                    <div className="doctor__stethoscope" />
                    <div className="doctor__tablet">
                        <span>KU</span>
                        <i />
                    </div>
                </div>
            </div>

            {/* Floating medical elements around the doctor */}
            <span className="pill pill--one" />
            <span className="pill pill--two" />
            <span className="bubble bubble--one">+</span>
            <span className="bubble bubble--two">+</span>
        </div>
    );
}

function Field({
    id,
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    side,
    trailing,
    onFocus,
    onBlur,
    disabled = false,
    required = true,
    autoComplete,
    error,
}: {
    id: string;
    label: string;
    type?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    side?: 'left' | 'right';
    trailing?: React.ReactNode;
    onFocus?: () => void;
    onBlur?: () => void;
    disabled?: boolean;
    required?: boolean;
    autoComplete?: string;
    error?: string;
}) {
    return (
        <div className={`field-group ${side ? `staged staged-${side}` : ''}`}>
            <label htmlFor={id}>{label}</label>
            <div className="field-shell">
                <input
                    id={id}
                    name={id}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    autoComplete={autoComplete}
                    onFocus={onFocus}
                    onBlur={onBlur}
                />
                {trailing}
            </div>
            {error && <p className="field-error">{error}</p>}
        </div>
    );
}

interface AuthMascotPageProps {
    initialMode: Mode;
    status?: string;
    canResetPassword?: boolean;
}

export default function AuthMascotPage({
    initialMode,
    status,
    canResetPassword = true,
}: AuthMascotPageProps) {
    const [mode, setMode] = useState<Mode>(initialMode);
    const [look, setLook] = useState<Look>({ x: 0, y: 0 });
    const [passwordFocused, setPasswordFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [success, setSuccess] = useState(false);
    const mainRef = useRef<HTMLElement>(null);
    const doctorRef = useRef<HTMLDivElement>(null);

    const loginForm = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const registerForm = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        terms: false,
    });

    // Mouse pointer tracking for Doctor's head
    useEffect(() => {
        const handleMove = (e: PointerEvent) => {
            if (doctorRef.current) {
                const rect = doctorRef.current.getBoundingClientRect();
                const headCenterX = rect.left + rect.width / 2;
                const headCenterY = rect.top + rect.height * 0.35;

                const dx = e.clientX - headCenterX;
                const dy = e.clientY - headCenterY;

                const distance = Math.hypot(dx, dy) || 1;
                const maxRange = Math.max(window.innerWidth, window.innerHeight) * 0.55;
                const factor = Math.min(1, distance / maxRange);

                setLook({
                    x: (dx / distance) * factor,
                    y: (dy / distance) * factor,
                });
            } else {
                setLook({
                    x: (e.clientX / window.innerWidth - 0.5) * 2,
                    y: (e.clientY / window.innerHeight - 0.5) * 2,
                });
            }
        };

        window.addEventListener('pointermove', handleMove, { passive: true });
        return () => window.removeEventListener('pointermove', handleMove);
    }, []);

    // Sync browser back/forward buttons
    useEffect(() => {
        const handlePopState = () => {
            const path = window.location.pathname;
            if (path.includes('register')) {
                setMode('register');
            } else {
                setMode('login');
            }
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const changeMode = (next: Mode) => {
        setMode(next);
        setShowPassword(false);
        setPasswordFocused(false);
        if (next === 'register') {
            window.history.pushState(null, '', '/register');
        } else {
            window.history.pushState(null, '', '/login');
        }
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (mode === 'login') {
            loginForm.post('/login', {
                onSuccess: () => {
                    setSuccess(true);
                },
                onFinish: () => loginForm.reset('password'),
            });
        } else {
            registerForm.post('/register', {
                onSuccess: () => {
                    setSuccess(true);
                },
                onFinish: () => registerForm.reset('password', 'password_confirmation'),
            });
        }
    };

    const isProcessing = mode === 'login' ? loginForm.processing : registerForm.processing;
    // When password is being typed or focused and not peeked, glasses turn pitch black!
    const isDarkGlasses = passwordFocused && !showPassword;

    const passwordButton = (
        <button
            type="button"
            className="peek-button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
            <EyeIcon open={!showPassword} />
        </button>
    );

    return (
        <main ref={mainRef} className="auth-page">
            <Head title={mode === 'login' ? 'Log in - KUmeFarm' : 'Register - KUmeFarm'} />
            <div className="ambient ambient-one" />
            <div className="ambient ambient-two" />

            {/* Top Brand Logo */}
            <Link href="/" className="auth-brand brand" title="KUmeFarm Bosh sahifasi">
                <span className="auth-brand-mark brand-mark" aria-hidden="true">
                    <span />
                </span>
                <span>KUmeFarm</span>
            </Link>

            {/* Split Layout: Hero Left, Form Right */}
            <div className="auth-split-wrapper">
                {/* LEFT: DOCTOR HERO */}
                <div className="auth-hero-col">
                    {/* Interactive Doctor with mouse tracking and dark glasses */}
                    <DoctorHero
                        look={look}
                        isDarkGlasses={isDarkGlasses}
                        doctorRef={doctorRef}
                    />
                </div>

                {/* RIGHT: AUTH CARD (LOGIN / REGISTER) */}
                <div className="auth-form-col">
                    <div className={`auth-card mode-${mode}`}>
                        {success && (
                            <div className="confetti" aria-hidden="true">
                                {Array.from({ length: 12 }, (_, index) => (
                                    <i key={index} style={{ '--i': index } as React.CSSProperties} />
                                ))}
                            </div>
                        )}

                        <div className="mode-switch" role="tablist" aria-label="Authentication mode">
                            {(['login', 'register'] as const).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    role="tab"
                                    aria-selected={mode === item}
                                    className={mode === item ? 'active' : ''}
                                    onClick={() => changeMode(item)}
                                >
                                    {item === 'login' ? 'Log in' : 'Register'}
                                </button>
                            ))}
                        </div>

                        <div className="auth-intro intro">
                            <p className="eyebrow">{mode === 'login' ? 'Xush kelibsiz' : 'Yangi hisob yaratish'}</p>
                            <h1 id="auth-title">{mode === 'login' ? 'Profilga kirish' : 'Roʻyxatdan oʻtish'}</h1>
                            <p>
                                {mode === 'login'
                                    ? 'Sogʻligʻingiz uchun barcha dori va xizmatlar bir qadamda.'
                                    : 'KUmeFarm bilan sogʻlom kelajakni bugundan boshlang.'}
                            </p>
                        </div>

                        {status && (
                            <div style={{ marginBottom: '1rem', padding: '0.75rem', borderRadius: '0.75rem', background: '#ecfdf5', color: '#065f46', fontSize: '0.85rem' }}>
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="auth-form">
                            <div className={`extra-fields ${mode === 'register' ? 'visible' : ''}`} aria-hidden={mode !== 'register'}>
                                <Field
                                    id="name"
                                    label="Toʻliq ism"
                                    placeholder="Azizbek Rahimiy"
                                    side="left"
                                    value={registerForm.data.name}
                                    onChange={(e) => registerForm.setData('name', e.target.value)}
                                    disabled={mode !== 'register'}
                                    required={mode === 'register'}
                                    autoComplete="name"
                                    error={registerForm.errors.name}
                                />
                            </div>

                            <Field
                                id="email"
                                label="Email manzili"
                                type="email"
                                placeholder="foydalanuvchi@example.com"
                                value={mode === 'login' ? loginForm.data.email : registerForm.data.email}
                                onChange={(e) => {
                                    if (mode === 'login') {
                                        loginForm.setData('email', e.target.value);
                                    } else {
                                        registerForm.setData('email', e.target.value);
                                    }
                                }}
                                autoComplete="email"
                                error={mode === 'login' ? loginForm.errors.email : registerForm.errors.email}
                            />

                            <div className={`password-row ${mode === 'register' ? 'grid-mode' : ''}`}>
                                <Field
                                    id="password"
                                    label="Parol"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder={mode === 'login' ? 'Parolingizni kiriting' : 'Kamida 8 belgi'}
                                    value={mode === 'login' ? loginForm.data.password : registerForm.data.password}
                                    onChange={(e) => {
                                        if (mode === 'login') {
                                            loginForm.setData('password', e.target.value);
                                        } else {
                                            registerForm.setData('password', e.target.value);
                                        }
                                    }}
                                    trailing={passwordButton}
                                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                                    error={mode === 'login' ? loginForm.errors.password : registerForm.errors.password}
                                    onFocus={() => setPasswordFocused(true)}
                                    onBlur={() => setPasswordFocused(false)}
                                />

                                <div className={`confirm-field ${mode === 'register' ? 'visible' : ''}`} aria-hidden={mode !== 'register'}>
                                    <Field
                                        id="password_confirmation"
                                        label="Parolni tasdiqlash"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Qayta tering"
                                        side="right"
                                        value={registerForm.data.password_confirmation}
                                        onChange={(e) => registerForm.setData('password_confirmation', e.target.value)}
                                        disabled={mode !== 'register'}
                                        required={mode === 'register'}
                                        autoComplete="new-password"
                                        error={registerForm.errors.password_confirmation}
                                        onFocus={() => setPasswordFocused(true)}
                                        onBlur={() => setPasswordFocused(false)}
                                    />
                                </div>
                            </div>

                            <div className="form-options">
                                <label className="check">
                                    <input
                                        type="checkbox"
                                        checked={mode === 'login' ? loginForm.data.remember : registerForm.data.terms}
                                        onChange={(e) => {
                                            if (mode === 'login') {
                                                loginForm.setData('remember', e.target.checked);
                                            } else {
                                                registerForm.setData('terms', e.target.checked);
                                            }
                                        }}
                                    />
                                    <span>{mode === 'login' ? 'Meni eslab qolish' : 'Foydalanish shartlariga roziman'}</span>
                                </label>
                                {mode === 'login' && canResetPassword && (
                                    <Link href="/forgot-password" className="text-button">
                                        Parolni unutdingizmi?
                                    </Link>
                                )}
                            </div>

                            <button
                                className={`submit-button ${success ? 'success' : ''}`}
                                type="submit"
                                disabled={isProcessing}
                            >
                                <span>
                                    {isProcessing
                                        ? 'Yuborilmoqda...'
                                        : success
                                          ? 'Bajarildi!'
                                          : mode === 'login'
                                            ? 'Hisobga kirish'
                                            : 'Roʻyxatdan oʻtish'}
                                </span>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m9 5 7 7-7 7" />
                                </svg>
                            </button>
                        </form>

                        <p className="switch-copy">
                            {mode === 'login' ? 'KUmeFarmda yangimisiz?' : 'Profilingiz bormi?'}
                            <button type="button" onClick={() => changeMode(mode === 'login' ? 'register' : 'login')}>
                                {mode === 'login' ? 'Roʻyxatdan oʻtish' : 'Tizimga kirish'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>

            <footer className="auth-footer footer">Private by design · Caring by nature &bull; KUmeFarm</footer>
        </main>
    );
}
