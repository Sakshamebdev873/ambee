'use client'

import Link from 'next/link';
import { useState } from 'react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main className="min-h-screen px-4 py-12 sm:px-6 lg:px-8" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-md items-center justify-center">
        <div
          className="relative w-full overflow-hidden rounded-2xl border shadow-2xl"
          style={{
            background: 'var(--bg2)',
            borderColor: 'var(--border)',
          }}
        >
          <Link
            href="/"
            className="absolute right-4 top-4 rounded-full p-2 transition-colors"
            style={{ color: 'var(--text2)' }}
            aria-label="Go back to home"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </Link>

          <div className="p-8">
            <div className="mb-8 flex items-center justify-center gap-1 text-2xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[#df9007]"></div>
              ambee<span style={{ color: 'var(--text3)' }}>.</span>ai
            </div>

            <div className="mb-8 text-center">
              <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
                {isLogin ? 'Welcome back' : 'Create an account'}
              </h1>
              <p className="mt-2 text-sm" style={{ color: 'var(--text2)' }}>
                {isLogin
                  ? 'Enter your details to access your workspace.'
                  : 'Join the decision intelligence layer for the AI economy.'}
              </p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              {!isLogin && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--text)' }} htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors"
                    style={{
                      background: 'var(--surface2)',
                      borderColor: 'var(--border2)',
                      color: 'var(--text)',
                    }}
                    required
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--text)' }} htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors"
                  style={{
                    background: 'var(--surface2)',
                    borderColor: 'var(--border2)',
                    color: 'var(--text)',
                  }}
                  required
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="block text-sm font-medium" style={{ color: 'var(--text)' }} htmlFor="password">
                    Password
                  </label>
                  {isLogin && (
                    <a href="#" className="text-xs font-medium text-[#df9007] hover:text-[#c27c05]">
                      Forgot password?
                    </a>
                  )}
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none transition-colors"
                  style={{
                    background: 'var(--surface2)',
                    borderColor: 'var(--border2)',
                    color: 'var(--text)',
                  }}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#df9007] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c27c05]"
              >
                {isLogin ? 'Log In' : 'Sign Up'}
              </button>
            </form>

            <div className="my-6 flex items-center">
              <div className="flex-grow border-t" style={{ borderColor: 'var(--border)' }}></div>
              <span className="px-3 text-xs uppercase" style={{ color: 'var(--text3)' }}>Or</span>
              <div className="flex-grow border-t" style={{ borderColor: 'var(--border)' }}></div>
            </div>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors"
              style={{
                background: 'var(--bg)',
                borderColor: 'var(--border2)',
                color: 'var(--text)',
              }}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>

          <div className="border-t px-8 py-4 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <p className="text-sm" style={{ color: 'var(--text2)' }}>
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setIsLogin((value) => !value)}
                className="font-semibold text-[#df9007] hover:text-[#c27c05]"
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
