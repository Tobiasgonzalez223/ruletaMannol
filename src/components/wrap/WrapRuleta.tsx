import App from '../../App'
import { clienteConfig } from '../../config/cliente'

const { header, theme } = clienteConfig

const WrapRuleta = () => {
  return (
    <div className="wrap-ruleta-root flex flex-col flex-1 min-h-0 w-full">
      <div className="ruleta-shell">
        <header className="imagenes-home shrink-0 w-full">
          {header.titleText ? (
            <p
              className="mannol-brand-title"
              style={{ color: theme.accentColorHex }}
            >
              {header.titleText}
            </p>
          ) : header.imagePath ? (
            <img
              src={header.imagePath}
              alt={header.altText ?? 'ruleta'}
              className="ruleta-header-image"
            />
          ) : null}
        </header>
        <App />
      </div>
    </div>
  )
}

export default WrapRuleta
