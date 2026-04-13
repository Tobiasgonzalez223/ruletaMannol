import { useState } from 'react'
import WheelSVG from './Wheel'
import { useWheelContext } from '../context/RuletaContext'
import WinModal from './WinModal'
import ModalPrizeQuantity from './ModalPrizeQuantity'
import { clienteConfig } from '../config/cliente'
import { IconConfigGear } from './IconConfigGear'

const { theme, copy } = clienteConfig

const Ruleta = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [show, setShow] = useState(false)

  const {
    data,
    mustSpin,
    prizeNumber,
    handleSpinClick,
    setMustSpin,
    resetBagWithNewConfig,
    remainingPrizes,
  } = useWheelContext()

  const handleSubmit = (updatedData: {
    option: string
    configLabel?: string
    quantity?: number
    image: { uri: string; sizeMultiplier: number; offsetY: number }
  }[]) => {
    resetBagWithNewConfig(updatedData)
    setIsModalOpen(false)
  }

  const noMorePrizes = remainingPrizes === 0

  return (
    <div className="ruleta-root w-full shrink-0 flex flex-col items-center text-white overflow-visible bg-transparent">
      <main className="ruleta-viewport ruleta-main w-full shrink-0">
        {!show && (
          <div className="ruleta-page-inner">
            <div className="relative ruleta-wheel-size ruleta-wheel-wrap">
              <WheelSVG
                data={data}
                mustSpin={mustSpin}
                prizeIndex={prizeNumber}
                onSpinEnd={() => {
                  setShow(true)
                  setMustSpin(false)
                }}
              />
              <div aria-hidden className="ruleta-pointer-wrap">
                <svg
                  className="ruleta-wheel-pointer"
                  viewBox="0 0 48 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M24 6 L6 30 L42 30 Z"
                    fill="#ffffff"
                    stroke="none"
                  />
                </svg>
              </div>
            </div>
            <div className="ruleta-cta-wrap w-full">
              <button
                onClick={handleSpinClick}
                disabled={noMorePrizes || mustSpin}
                className="ruleta-btn-girar btn-girar font-bold rounded-full shadow-lg active:scale-95 transition disabled:opacity-40 border-0"
                style={{
                  color: '#ffffff',
                  background: `linear-gradient(180deg, ${theme.accentColorHex} 0%, #e0ae0c 100%)`,
                  boxShadow: '0 7px 23px rgba(0,0,0,0.35)',
                }}
              >
                {copy.ctaButton}
              </button>
            </div>
          </div>
        )}
      </main>

      {show && (
        <WinModal
          isOpen={show}
          onClose={() => setShow(false)}
          prize={data[prizeNumber].option}
          image={data[prizeNumber].image.uri}
        />
      )}

      <ModalPrizeQuantity
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        data={data}
      />

      {!mustSpin && !show && (
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="btn-config"
          aria-label={copy.configButtonAriaLabel ?? 'Configuración'}
        >
          <IconConfigGear className="btn-config-icon" />
        </button>
      )}
    </div>
  )
}

export default Ruleta
