import { createRoot } from 'react-dom/client'
import { WheelProvider } from './context/RuletaContext'
import { clienteConfig } from './config/cliente'
import './index.css'
import WrapRuleta from './components/wrap/WrapRuleta'

const { theme } = clienteConfig
document.documentElement.style.setProperty('--color-primary', theme.primaryColorHex)
document.documentElement.style.setProperty('--mannol-accent', theme.accentColorHex)
document.documentElement.style.setProperty('--mannol-bg-solid', theme.primaryColorHex)
document.documentElement.style.setProperty('--mannol-gradient-mid', theme.radialGradientFromHex)
document.documentElement.style.setProperty('--mannol-gradient-edge', theme.radialGradientToHex)

createRoot(document.getElementById('root')!).render(
    <WheelProvider>

        <WrapRuleta />
    </WheelProvider>,
)
