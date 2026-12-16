/* Interact2Hack 2027 · Configuración de Tailwind */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  theme: {
    extend: {
      /* Anchos de pantalla */
      colors: {
        negro: '#050307',
        tinta: '#0B0612',
        morado: {
          DEFAULT: '#A46CFB',
          hover: '#B88DFC',
          activo: '#8F55F0',
          profundo: '#5B2BB5',
          '08': 'rgba(164, 108, 251, 0.08)',
          '22': 'rgba(164, 108, 251, 0.22)',
        },
        lima: {
          DEFAULT: '#5CF000',
          hover: '#7DFF33',
        },
        deshabilitado: '#3A3742',
        blanco: '#FFFFFF',
        atenuado: 'rgba(255, 255, 255, 0.64)',
        linea: {
          DEFAULT: 'rgba(255, 255, 255, 0.14)',
          suave: 'rgba(255, 255, 255, 0.09)',
        },
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Impact', '"Arial Narrow"', 'sans-serif'],
        sans: ['Sora', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      /* Estilos de texto */
      fontSize: {
        display: ['120px', { lineHeight: '0.98' }],
        h1: ['72px', { lineHeight: '1.04' }],
        'h1-m': ['44px', { lineHeight: '1.04' }],
        h2: ['48px', { lineHeight: '1.1' }],
        'h2-m': ['32px', { lineHeight: '1.1' }],
        h3: ['32px', { lineHeight: '1.12' }],
        'h3-m': ['24px', { lineHeight: '1.12' }],
        cifra: ['64px', { lineHeight: '0.85' }],
        'cifra-m': ['40px', { lineHeight: '0.9' }],
        lead: ['20px', { lineHeight: '1.5' }],
        body: ['17px', { lineHeight: '1.6' }],
        small: ['13px', { lineHeight: '1.5' }],
        kicker: ['14px', { lineHeight: '1.4', letterSpacing: '0.2em' }],
        'kicker-s': ['12px', { lineHeight: '1.4', letterSpacing: '0.2em' }],
        boton: ['16px', { lineHeight: '1.2', letterSpacing: '0.04em' }],
      },
      /* Espaciados */
      spacing: {
        30: '120px',
      },
      borderRadius: {
        none: '0',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
  plugins: [
    function ({ addBase, addComponents, theme }) {
      const c = theme('colors');
      /* Familias tipográficas */
      const DISPLAY = '"Big Shoulders Display", Impact, "Arial Narrow", sans-serif';
      const SANS = 'Sora, system-ui, -apple-system, "Segoe UI", sans-serif';

      addBase({
        html: {
          backgroundColor: c.negro,
          colorScheme: 'dark',
        },
        '@media (prefers-reduced-motion: no-preference)': {
          html: { scrollBehavior: 'smooth' },
        },
        body: {
          backgroundColor: c.negro,
          color: c.blanco,
          fontFamily: SANS,
          WebkitFontSmoothing: 'antialiased',
          overflowX: 'hidden',
        },
        'body.menu-abierto': { overflow: 'hidden' },
        /* Atributo hidden */
        '[hidden]': { display: 'none !important' },
        '[id]': { scrollMarginTop: '96px' },
        /* Foco */
        ':focus-visible': {
          outline: `2px solid ${c.lima.DEFAULT}`,
          outlineOffset: '3px',
        },
        summary: { listStyle: 'none', cursor: 'pointer' },
        'summary::-webkit-details-marker': { display: 'none' },
        /* Reducir movimiento */
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            transitionDuration: '0s !important',
            animationDuration: '0s !important',
            scrollBehavior: 'auto !important',
          },
        },
      });

      addComponents({
        /* Contenedor */
        '.contenedor': {
          width: '100%',
          maxWidth: '1440px',
          marginInline: 'auto',
          paddingInline: '24px',
          '@media (min-width: 768px)': { paddingInline: '40px' },
          '@media (min-width: 1280px)': { paddingInline: '120px' },
        },

        /* Saltar al contenido */
        '.saltar': {
          position: 'absolute',
          left: '16px',
          top: '-100px',
          zIndex: '100',
          padding: '12px 18px',
          backgroundColor: c.lima.DEFAULT,
          color: c.tinta,
          fontWeight: '600',
          '&:focus': { top: '16px', outlineColor: c.blanco },
        },

        /* Kicker */
        '.kicker': {
          fontWeight: '600',
          fontSize: '12px',
          lineHeight: '1.4',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: c.morado.DEFAULT,
          '@media (min-width: 768px)': { fontSize: '14px' },
        },

        /* Títulos */
        '.titulo-h2': {
          fontFamily: DISPLAY,
          fontWeight: '900',
          textTransform: 'uppercase',
          fontSize: '32px',
          lineHeight: '1.1',
          '@media (min-width: 768px)': { fontSize: '48px' },
        },
        '.titulo-h3': {
          fontFamily: DISPLAY,
          fontWeight: '900',
          textTransform: 'uppercase',
          fontSize: '24px',
          lineHeight: '1.12',
          '@media (min-width: 768px)': { fontSize: '32px' },
        },
        '.cifra': {
          fontFamily: DISPLAY,
          fontWeight: '900',
          textTransform: 'uppercase',
          fontSize: '40px',
          lineHeight: '0.9',
          '@media (min-width: 768px)': { fontSize: '64px', lineHeight: '0.85' },
        },

        /* Botones */
        '.btn': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          minHeight: '56px',
          padding: '18px 28px',
          fontWeight: '600',
          fontSize: '16px',
          lineHeight: '1.2',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          textAlign: 'center',
          transitionProperty: 'background-color, color, border-color',
          transitionDuration: '200ms',
        },
        '.btn-sm': {
          minHeight: '44px',
          padding: '12px 18px',
        },
        '.btn-primario': {
          backgroundColor: c.morado.DEFAULT,
          color: c.tinta,
          '&:hover': { backgroundColor: c.morado.hover },
          '&:active': { backgroundColor: c.morado.activo },
          '&:disabled, &[aria-disabled="true"]': {
            backgroundColor: c.deshabilitado,
            color: c.atenuado,
            cursor: 'not-allowed',
          },
        },
        '.btn-lima': {
          backgroundColor: c.lima.DEFAULT,
          color: c.tinta,
          '&:hover': { backgroundColor: c.lima.hover },
          '&:focus-visible': { outlineColor: c.blanco },
        },
        '.btn-contorno': {
          border: `1.5px solid ${c.morado.DEFAULT}`,
          color: c.morado.DEFAULT,
          '&:hover': { backgroundColor: c.morado['08'] },
        },

        /* Enlace con flecha */
        '.enlace': {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          minHeight: '44px',
          fontWeight: '600',
          fontSize: '17px',
          lineHeight: '1.5',
          color: c.morado.DEFAULT,
          textUnderlineOffset: '4px',
          '&:hover': { textDecoration: 'underline' },
        },

        /* Chip */
        '.chip': {
          display: 'inline-flex',
          alignItems: 'center',
          border: `1px solid ${c.linea.DEFAULT}`,
          padding: '5px 10px',
          fontWeight: '600',
          fontSize: '12px',
          lineHeight: '1.4',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: c.atenuado,
          whiteSpace: 'nowrap',
        },
        '.chip-lima': {
          borderColor: c.lima.DEFAULT,
          color: c.lima.DEFAULT,
        },

        /* Fotos */
        '.foto': {
          position: 'relative',
          overflow: 'hidden',
          border: `1px solid ${c.linea.DEFAULT}`,
          backgroundColor: c.tinta,
          '& img': {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(30%) contrast(1.06)',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: '0',
            backgroundImage: 'linear-gradient(180deg, rgba(91, 43, 181, 0.5) 0%, rgba(5, 3, 7, 0.7) 100%)',
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
          },
        },

        /* Brillo radial */
        '.brillo': {
          position: 'absolute',
          borderRadius: '9999px',
          pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(164, 108, 251, 0.42) 0%, rgba(91, 43, 181, 0.16) 38%, rgba(5, 3, 7, 0) 68%)',
        },

        /* Cuenta regresiva */
        '.contador-num': {
          fontFamily: DISPLAY,
          fontWeight: '900',
          fontSize: '40px',
          lineHeight: '0.9',
          color: c.lima.DEFAULT,
          fontVariantNumeric: 'tabular-nums',
        },

        /* Navegación de escritorio */
        '.nav-enlace': {
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          minHeight: '44px',
          fontWeight: '600',
          fontSize: '17px',
          lineHeight: '1.5',
          color: c.atenuado,
          transition: 'color 200ms',
          '&::after': {
            content: '""',
            display: 'block',
            width: '100%',
            height: '2px',
            backgroundColor: 'transparent',
            transition: 'background-color 200ms',
          },
          '&:hover': { color: c.blanco },
          '&:hover::after': { backgroundColor: c.morado.DEFAULT },
          '&[aria-current="page"]': { color: c.blanco },
          '&[aria-current="page"]::after': { backgroundColor: c.lima.DEFAULT },
        },
        /* Menú móvil */
        '.menu-enlace': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '68px',
          padding: '16px 0',
          borderBottom: `1px solid ${c.linea.suave}`,
          fontFamily: DISPLAY,
          fontWeight: '900',
          fontSize: '32px',
          lineHeight: '1.1',
          textTransform: 'uppercase',
          color: c.blanco,
          '& svg': { color: c.morado.DEFAULT },
          '&:hover': { color: c.morado.hover },
          '&[aria-current="page"]': { color: c.lima.DEFAULT },
        },

        /* Pestañas */
        '.pestana': {
          flex: '1 1 0%',
          minHeight: '48px',
          padding: '16px 8px 13px',
          borderBottom: `1px solid ${c.linea.DEFAULT}`,
          fontWeight: '600',
          fontSize: '17px',
          lineHeight: '1.5',
          color: c.atenuado,
          transition: 'color 200ms, border-color 200ms',
          '&:hover': { color: c.blanco, borderBottomColor: c.morado.DEFAULT },
          '&[aria-selected="true"]': {
            color: c.blanco,
            borderBottom: `3px solid ${c.lima.DEFAULT}`,
            paddingBottom: '11px',
          },
        },

        /* Preguntas desplegables */
        '.icono-toggle': {
          width: '20px',
          height: '20px',
          flexShrink: '0',
          color: c.morado.DEFAULT,
        },
        'details[open] > summary .icono-toggle .v': { display: 'none' },
        '.tarjeta-detalle': {
          backgroundColor: c.tinta,
          border: `1px solid ${c.linea.DEFAULT}`,
          transition: 'border-color 200ms',
          '&:hover': { borderColor: c.morado['22'] },
          '&[open]': { borderColor: c.morado.DEFAULT },
        },
      });
    },
  ],
};
