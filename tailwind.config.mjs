/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'cyber-cyan': '#00f3ff',
        'cyber-purple': '#a855f7',
        'cyber-blue': '#3b82f6',
        'cyber-indigo': '#6366f1',
        'sap-gold': '#F0AB00',
        'sap-amber': '#fbbf24',
        'matrix-green': '#10b981',
        'claude-coral': '#d97706',
        'gemini-blue': '#4285f4',
        'chatgpt-teal': '#10a37f',
        'deep-obsidian': '#03060f',
        'deep-navy': '#070d1d',
        'deep-card': 'rgba(8, 14, 28, 0.74)',
        'glass-border': 'rgba(148, 163, 184, 0.14)',
        'glass-border-cyan': 'rgba(0, 243, 255, 0.32)',
      },
      screens: {
        'xs': '420px',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
        display: ['"Space Grotesk"', 'Outfit', 'sans-serif'],
        tech: ['"Chakra Petch"', '"Space Grotesk"', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 28px rgba(0, 243, 255, 0.32)',
        'neon-purple': '0 0 28px rgba(168, 85, 247, 0.32)',
        'neon-gold': '0 0 28px rgba(240, 171, 0, 0.32)',
        'cyber-card': '0 10px 40px 0 rgba(0, 0, 0, 0.45)',
        'hud-glow': '0 0 0 1px rgba(0, 243, 255, 0.2), 0 16px 48px -12px rgba(0, 243, 255, 0.22)',
        'hud-inset': 'inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 36px rgba(0, 0, 0, 0.45)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'scanline': 'scanline 7s linear infinite',
        'border-flow': 'borderFlow 5s linear infinite',
        'badge-pulse': 'badgePulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer-slide': 'shimmerSlide 6s ease-in-out infinite',
        'orbit-slow': 'orbitSlow 48s linear infinite',
        'orbit-reverse': 'orbitSlow 64s linear infinite reverse',
        'beam-pulse': 'beamPulse 2.4s ease-in-out infinite',
        'beam-spin': 'beamSpin 7s linear infinite',
        'horizon-drift': 'horizonDrift 10s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.38', transform: 'scale(1)' },
          '50%': { opacity: '0.82', transform: 'scale(1.035)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        badgePulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.15)', opacity: '0.7' },
        },
        shimmerSlide: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        orbitSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        beamPulse: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        dataFlow: {
          '0%': { strokeDashoffset: '36' },
          '100%': { strokeDashoffset: '0' },
        }
      }
    },
  },
  plugins: [],
}
