/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#C9A84C",
          light:   "#E8C96A",
          dim:     "rgba(201,168,76,0.15)",
        },
        dark: {
          DEFAULT: "#0A0A0A",
          2:       "#111111",
          3:       "#1A1A1A",
        },
        cream: {
          DEFAULT: "#F0EAD6",
          muted:   "rgba(240,234,214,0.55)",
        },
      },
      fontFamily: {
        playfair:  ['"Playfair Display"', "serif"],
        cormorant: ['"Cormorant Garamond"', "serif"],
        montserrat:["Montserrat", "sans-serif"],
      },
      animation: {
        "pulse-slow":  "pulseSlow 6s ease-in-out infinite",
        "float":       "float 6s ease-in-out infinite",
        "rotate-slow": "rotateSlow 20s linear infinite",
        "rotate-rev":  "rotateRev 20s linear infinite",
        "ticker":      "ticker 25s linear infinite",
        "scroll-line": "scrollLine 2s ease-in-out infinite",
        "fade-up-1":   "fadeUp 0.8s ease 0.3s forwards",
        "fade-up-2":   "fadeUp 0.9s ease 0.5s forwards",
        "fade-up-3":   "fadeUp 0.9s ease 0.7s forwards",
        "fade-up-4":   "fadeUp 0.9s ease 0.9s forwards",
        "fade-up-5":   "fadeUp 0.9s ease 1.2s forwards",
      },
      keyframes: {
        pulseSlow: {
          "0%,100%": { transform: "translate(-50%,-50%) scale(1)",    opacity: "0.6" },
          "50%":     { transform: "translate(-50%,-50%) scale(1.15)", opacity: "1"   },
        },
        float: {
          "0%,100%": { transform: "translateY(0)"   },
          "50%":     { transform: "translateY(-20px)" },
        },
        rotateSlow: {
          from: { transform: "rotate(0deg)"   },
          to:   { transform: "rotate(360deg)" },
        },
        rotateRev: {
          from: { transform: "rotate(0deg)"    },
          to:   { transform: "rotate(-360deg)" },
        },
        ticker: {
          from: { transform: "translateX(0)"    },
          to:   { transform: "translateX(-50%)" },
        },
        scrollLine: {
          "0%":   { transform: "scaleY(0)",  transformOrigin: "top"    },
          "50%":  { transform: "scaleY(1)",  transformOrigin: "top"    },
          "51%":  { transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)",  transformOrigin: "bottom" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to:   { opacity: "1", transform: "translateY(0)"    },
        },
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(ellipse at 60% 40%, rgba(201,168,76,0.08) 0%, transparent 60%), linear-gradient(135deg,#0A0A0A 0%,#1a1208 50%,#0A0A0A 100%)",
        "grid-gold":
          "linear-gradient(rgba(201,168,76,0.04) 1px,transparent 1px), linear-gradient(90deg,rgba(201,168,76,0.04) 1px,transparent 1px)",
        "special-bg":
          "linear-gradient(135deg,#0f0b05 0%,#1a1208 50%,#0f0b05 100%)",
      },
      backgroundSize: {
        "grid": "60px 60px",
      },
    },
  },
  plugins: [],
};