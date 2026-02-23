"use client";
import { useState } from "react";

export default function Home() {
  const [agreed, setAgreed] = useState(false);

  return (
    <>
      {/* Google Font - Nunito */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Nunito', sans-serif; }
      `}</style>

      <main
        className="min-h-screen flex items-center justify-center p-6"
        style={{ background: "linear-gradient(135deg,#d8b4fe 0%,#c084fc 30%,#e879f9 65%,#f0abfc 100%)" }}
      >
        {/* Outer card */}
        <section className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row w-full max-w-4xl">

          {/* ── LEFT PANEL ── */}
          <aside
            className="relative flex flex-col justify-between md:w-[42%] min-h-[280px] md:min-h-[640px] rounded-3xl m-3 overflow-hidden"
          >
            {/* Background image covering the entire panel */}
            <img
              src="/astronauta.png"
              alt="Astronaut exploring space"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />

            {/* Dark gradient overlay for readability */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(160deg,rgba(46,16,101,0.75) 0%,rgba(76,29,149,0.5) 30%,rgba(109,40,217,0.2) 60%,transparent 100%)",
              }}
            />

            {/* Stars */}
            <span className="absolute top-5   left-14  w-1   h-1   rounded-full bg-white/70 animate-pulse z-10" />
            <span className="absolute top-10  right-10 w-0.5 h-0.5 rounded-full bg-white/60 z-10" />
            <span className="absolute top-16  left-28  w-0.5 h-0.5 rounded-full bg-white/40 z-10" />
            <span className="absolute top-24  right-20 w-1   h-1   rounded-full bg-white/30 z-10" />
            <span className="absolute top-36  left-8   w-0.5 h-0.5 rounded-full bg-white/50 z-10" />
            <span className="absolute top-6   right-32 w-1   h-1   rounded-full bg-purple-200/70 z-10" />
            <span className="absolute top-44  right-6  w-0.5 h-0.5 rounded-full bg-white/40 z-10" />

            {/* Logo */}
            <span className="text-white text-base font-bold tracking-widest z-10 p-7">Astro</span>

            {/* Tagline + Footer at the bottom */}
            <div className="z-10 p-7">
              <p className="text-white text-lg md:text-xl font-extrabold leading-snug max-w-[200px]">
                Exploring new frontiers, one step at a Time.
              </p>
              <span className="text-white/50 text-xs mt-3 block">Beyond Earth&apos;s group</span>
            </div>
          </aside>

          {/* ── RIGHT PANEL ── */}
          <section className="flex-1 flex flex-col px-8 md:px-12 py-8">

            {/* Top nav */}
            <nav className="flex justify-end mb-6">
              <p className="text-xs text-gray-400 font-semibold">
                Already a member?{" "}
                <a href="#" className="text-gray-700 font-bold hover:underline">
                  Sign in ↑
                </a>
              </p>
            </nav>

            {/* Heading */}
            <header className="mb-6">
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Create Account
              </h1>
            </header>

            {/* OAuth buttons */}
            <section className="flex flex-col sm:flex-row gap-3 mb-5">
              <button
                className="flex-1 flex items-center justify-center gap-2 text-white text-sm font-bold py-2.5 rounded-full transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(90deg,#6d28d9,#8b5cf6)" }}
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="white"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="white" opacity="0.85"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="white" opacity="0.7"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="white" opacity="0.9"/>
                </svg>
                Sign up with Google
              </button>

              <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-500 text-sm font-bold py-2.5 rounded-full hover:bg-gray-50 transition-colors">
                <svg className="w-4 h-4 shrink-0 text-indigo-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                </svg>
                with Facebook
              </button>
            </section>

            {/* Divider */}
            <p className="text-xs text-gray-400 font-semibold mb-1">Or</p>
            <p className="text-xs text-gray-400 mb-5">Or sign up using your email address</p>

            {/* Form */}
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-gray-500 font-bold">Name</span>
                <input
                  type="text"
                  className="border-b border-gray-200 px-1 py-1.5 text-sm text-gray-700 focus:outline-none focus:border-purple-500 transition bg-transparent"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-gray-500 font-bold">Email or Phone no.</span>
                <input
                  type="text"
                  className="border-b border-gray-200 px-1 py-1.5 text-sm text-gray-700 focus:outline-none focus:border-purple-500 transition bg-transparent"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-gray-500 font-bold">Username</span>
                <input
                  type="text"
                  className="border-b border-gray-200 px-1 py-1.5 text-sm text-gray-700 focus:outline-none focus:border-purple-500 transition bg-transparent"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs text-gray-500 font-bold">Password</span>
                <input
                  type="password"
                  className="border-b border-gray-200 px-1 py-1.5 text-sm text-gray-700 focus:outline-none focus:border-purple-500 transition bg-transparent"
                />
              </label>

              {/* Terms */}
              <label className="flex items-start gap-2 cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={() => setAgreed(!agreed)}
                  className="mt-0.5 accent-purple-700 w-3.5 h-3.5 shrink-0"
                />
                <span className="text-xs text-gray-400 leading-relaxed">
                  I agree to all{" "}
                  <a href="#" className="text-gray-700 font-bold hover:underline">terms</a>
                  {" "}and{" "}
                  <a href="#" className="text-gray-700 font-bold hover:underline">Privacy Policy</a>
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="mt-1 text-white font-extrabold py-3 rounded-full text-sm tracking-wide shadow-lg transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(90deg,#3b0764,#6d28d9)" }}
              >
                Sign up
              </button>
            </form>

            {/* Bottom */}
            <footer className="mt-4 text-center">
              <p className="text-xs text-gray-400">
                Already have an account?{" "}
                <a href="#" className="text-gray-700 font-extrabold hover:underline">
                  Log in
                </a>
              </p>
            </footer>

          </section>
        </section>
      </main>
    </>
  );
}