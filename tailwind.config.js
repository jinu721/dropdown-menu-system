/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'dropdown-fade-in': 'dropdownFadeIn 0.2s ease-out',
        'dropdown-fade-out': 'dropdownFadeOut 0.2s ease-in',
        'dropdown-scale-in': 'dropdownScaleIn 0.2s ease-out',
        'dropdown-scale-out': 'dropdownScaleOut 0.2s ease-in',
        'dropdown-slide-down': 'dropdownSlideDown 0.3s ease-out',
        'dropdown-slide-up': 'dropdownSlideUp 0.3s ease-out',
        'dropdown-slide-left': 'dropdownSlideLeft 0.3s ease-out',
        'dropdown-slide-right': 'dropdownSlideRight 0.3s ease-out',
        'menu-bounce-in': 'menuBounceIn 0.3s ease-out',
        'menu-bounce-out': 'menuBounceOut 0.3s ease-in',
        'submenu-slide-in': 'submenuSlideIn 0.2s ease-out',
        'submenu-slide-out': 'submenuSlideOut 0.2s ease-in',
        'backdrop-fade-in': 'backdropFadeIn 0.2s ease-out',
        'backdrop-fade-out': 'backdropFadeOut 0.2s ease-in',
        'item-highlight': 'itemHighlight 0.15s ease-out',
        'chevron-rotate': 'chevronRotate 0.2s ease-out',
        'chevron-rotate-back': 'chevronRotateBack 0.2s ease-out',
      },
      keyframes: {
        dropdownFadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        dropdownFadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        dropdownScaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        dropdownScaleOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.95)' },
        },
        dropdownSlideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        dropdownSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        dropdownSlideLeft: {
          '0%': { opacity: '0', transform: 'translateX(10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        dropdownSlideRight: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        menuBounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
        menuBounceOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '30%': { transform: 'scale(1.05)' },
          '100%': { opacity: '0', transform: 'scale(0.3)' },
        },
        submenuSlideIn: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        submenuSlideOut: {
          '0%': { opacity: '1', transform: 'translateX(0)' },
          '100%': { opacity: '0', transform: 'translateX(-10px)' },
        },
        backdropFadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        backdropFadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        itemHighlight: {
          '0%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'rgba(59, 130, 246, 0.1)' },
          '100%': { backgroundColor: 'transparent' },
        },
        chevronRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(180deg)' },
        },
        chevronRotateBack: {
          '0%': { transform: 'rotate(180deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      }
    },
  },
  plugins: [],
}