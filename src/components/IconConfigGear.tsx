/**
 * Engranaje de 8 dientes con coronas planas y agujero central grande (referencia tipo icono de ajustes).
 * Solo la forma en color; el resto es transparente (se ve el fondo de la app).
 */
export function IconConfigGear({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M37.75 20.44L41.84 3.71L58.16 3.71L62.25 20.44L76.96 11.5L88.5 23.04L79.56 37.75L96.29 41.84L96.29 58.16L79.56 62.25L88.5 76.96L76.96 88.5L62.25 79.56L58.16 96.29L41.84 96.29L37.75 79.56L23.04 88.5L11.5 76.96L20.44 62.25L3.71 58.16L3.71 41.84L20.44 37.75L11.5 23.04L23.04 11.5L37.75 20.44ZM50 28A22 22 0 1 1 49.99 28Z"
      />
    </svg>
  )
}
