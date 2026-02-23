"use client";
import { useState } from "react";

export default function Home() {
  const [agreed, setAgreed] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-300 via-fuchsia-200 to-pink-300 flex items-center justify-center p-4 font-sans">

      {/* Outer card */}
      <section className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row w-full max-w-4xl">

        {/* ── LEFT PANEL ── */}
        <aside
          className="relative flex flex-col justify-between p-8 md:w-[42%] min-h-[220px] md:min-h-[640px] bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(155deg,rgba(109,40,217,0.82) 0%,rgba(168,85,247,0.65) 60%,rgba(217,70,170,0.75) 100%)",
            backgroundColor: "#7c3aed",
          }}
        >
          {/* Decorative stars */}
          <span className="absolute top-8  right-8  w-1.5 h-1.5 rounded-full bg-white/80" />
          <span className="absolute top-20 right-20 w-1   h-1   rounded-full bg-white/50" />
          <span className="absolute top-14 right-36 w-1   h-1   rounded-full bg-pink-200/70" />
          <span className="absolute top-32 right-12 w-0.5 h-0.5 rounded-full bg-white/40" />

          {/* Logo */}
          <span className="text-white text-xl font-bold tracking-widest z-10">Astro</span>

          {/* Astronaut illustration placeholder */}
          <figure className="flex-1 flex items-center justify-center md:items-end my-4 md:my-0 z-10">
            <img
              src="/astronauta.png"
              alt="Pink astronaut exploring space"
              className="w-44 md:w-64 object-contain drop-shadow-2xl rounded-xl"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            {/* Fallback SVG astronaut silhouette */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-36 md:w-52 opacity-30"
              viewBox="0 0 100 140"
              fill="white"
            >
              <ellipse cx="50" cy="30" rx="22" ry="24" />
              <rect x="28" y="52" width="44" height="50" rx="12" />
              <rect x="12" y="55" width="16" height="35" rx="8" />
              <rect x="72" y="55" width="16" height="35" rx="8" />
              <rect x="30" y="100" width="16" height="35" rx="8" />
              <rect x="54" y="100" width="16" height="35" rx="8" />
            </svg>
          </figure>

          {/* Tagline */}
          <p className="text-white text-xl md:text-2xl font-semibold leading-snug max-w-[220px] z-10">
            Exploring new frontiers,{" "}
            <em className="not-italic text-pink-200">one step at a Time.</em>
          </p>

          {/* Footer label */}
          <span className="text-white/40 text-xs mt-4 z-10">Beyond Earth&apos;s group</span>
        </aside>

        {/* ── RIGHT PANEL ── */}
        <section className="flex-1 flex flex-col px-6 md:px-10 py-8">

          {/* Top nav */}
          <nav className="flex justify-end mb-6">
            <p className="text-xs text-gray-400">
              Already a member?{" "}
              <a href="#" className="text-purple-600 font-semibold hover:underline">
                Sign in ↑
              </a>
            </p>
          </nav>

          {/* Heading */}
          <header className="mb-5">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Create Account</h1>
          </header>

          {/* OAuth buttons */}
          <section className="flex flex-col sm:flex-row gap-3 mb-5">
            <button className="flex-1 flex items-center justify-center gap-2 border border-purple-500 text-purple-700 text-sm font-medium py-2.5 rounded-full hover:bg-purple-50 transition-colors">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign up with Google
            </button>

            <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-600 text-sm font-medium py-2.5 rounded-full hover:bg-gray-50 transition-colors">
              <svg className="w-4 h-4 shrink-0 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
              </svg>
              with Facebook
            </button>
          </section>

          {/* Divider text */}
          <p className="text-xs text-gray-400 mb-1">Or</p>
          <p className="text-xs text-gray-400 mb-4">Sign up using your email address</p>

          {/* Form */}
          <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-500 font-medium">Name</span>
              <input
                type="text"
                placeholder="Full name"
                className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-500 font-medium">Email or Phone no.</span>
              <input
                type="text"
                placeholder="email@example.com"
                className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-500 font-medium">Username</span>
              <input
                type="text"
                placeholder="@username"
                className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-500 font-medium">Password</span>
              <input
                type="password"
                placeholder="••••••••"
                className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              />
            </label>

            {/* Terms checkbox */}
            <label className="flex items-start gap-2 cursor-pointer mt-1">
              <input
                type="checkbox"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
                className="mt-0.5 accent-purple-600 w-4 h-4 shrink-0"
              />
              <span className="text-xs text-gray-500 leading-relaxed">
                I agree to all{" "}
                <a href="#" className="text-purple-600 hover:underline font-medium">Terms</a>
                {" "}and{" "}
                <a href="#" className="text-purple-600 hover:underline font-medium">Privacy Policy</a>
              </span>
            </label>

            {/* Submit button */}
            <button
              type="submit"
              className="mt-2 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold py-3 rounded-full transition-colors text-sm tracking-wide shadow-md shadow-purple-300"
            >
              Sign up
            </button>
          </form>

          {/* Bottom link */}
          <footer className="mt-5 text-center">
            <p className="text-xs text-gray-400">
              Already have an account?{" "}
              <a href="#" className="text-purple-600 font-semibold hover:underline">
                Log in
              </a>
            </p>
          </footer>

        </section>
      </section>
    </main>
  );
}