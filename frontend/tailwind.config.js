/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1e293b',
        slate: '#475569',
        canvas: '#f8fafc',
        panel: '#ffffff',
        mist: {
          50: '#f6f9f8', // very soft mint/sage
          100: '#edf4f1',
          200: '#e1ebe6',
        },
        soft: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
        },
        medical: {
          blue: '#2563eb', // vivid medical blue
          teal: '#0d9488', // vibrant teal
          sage: '#10b981', // vivid spring green/emerald
          cyan: '#06b6d4', // vivid cyan
        },
        accent: {
          emergency: '#ef4444', // vibrant red
          warning: '#f59e0b', // warm amber
          success: '#10b981', // bright green
          routine: '#0ea5e9', // brilliant blue
        },
      },
      boxShadow: {
        'panel-sm': '0 2px 8px rgba(0, 0, 0, 0.03), 0 1px 2px rgba(0, 0, 0, 0.02)',
        panel: '0 12px 32px rgba(0, 0, 0, 0.04), 0 2px 12px rgba(0, 0, 0, 0.02)',
        'panel-inset': 'inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        'card-hover': '0 20px 40px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.03)',
      },
      backgroundImage: {
        clinical:
          'linear-gradient(180deg, rgba(237,244,241,0.6) 0%, rgba(248,250,252,0.9) 30%, rgba(255,255,255,1) 100%)',
        'soft-gradient': 'linear-gradient(135deg, #f6f9f8 0%, #edf4f1 100%)',
      },
    },
  },
  plugins: [],
}

