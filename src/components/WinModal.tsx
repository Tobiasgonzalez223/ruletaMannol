import '../WinModal.css'
import { clienteConfig } from '../config/cliente'

const { copy, header, theme } = clienteConfig

type Props = {
  prize: string
  isOpen: boolean
  image: string
  onClose: () => void
}

/** Nombres base de premio que llevan «UN» (no «UNA») en el modal. */
const MASCULINE_PRIZE_WORDS = new Set(['termo', 'piluso', 'vaso'])

function prizeFirstWord(prize: string): string {
  return prize
    .trim()
    .toLowerCase()
    .replace(/\s*\([^)]*\)\s*$/, '')
    .split(/\s+/)[0] ?? ''
}

function indefiniteArticleUpper(prize: string): 'UN' | 'UNA' {
  return MASCULINE_PRIZE_WORDS.has(prizeFirstWord(prize)) ? 'UN' : 'UNA'
}

function formatPrizeLine(template: string, prize: string) {
  const article = indefiniteArticleUpper(prize)
  return template
    .replace(/\bUNA\b/gi, article)
    .replace(/\{prize\}/gi, prize.toUpperCase())
}

const WinModal = ({ prize, isOpen, image, onClose }: Props) => {
  if (!isOpen) return null

  const isNoPrize = prize === copy.noPrizeLabel

  return (
    <div className="modal-overlay-win" onClick={onClose}>
      <div
        className="modal-win-layout"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="win-modal-title"
      >
        <header className="modal-win-header">
          {header.titleText ? (
            <p
              id="win-modal-title"
              className="modal-win-brand"
              style={{ color: theme.accentColorHex }}
            >
              {header.titleText}
            </p>
          ) : null}
        </header>

        <div className="modal-win-center">
          <div className="modal-win-copy">
            {!isNoPrize ? (
              <>
                <p className="modal-win-intro">{copy.modalWonIntro}</p>
                <p className="modal-win-prize-name">
                  {formatPrizeLine(copy.modalWonPrizeTemplate, prize)}
                </p>
              </>
            ) : (
              <>
                <p className="modal-win-prize-name">{copy.modalNoPrize}</p>
                <p className="modal-win-intro modal-win-intro--muted">
                  {copy.modalNoPrizeSubtext}
                </p>
              </>
            )}
          </div>

          <div className="modal-win-image-wrap">
            <img
              src={image}
              alt=""
              className="modal-win-prize-img"
              draggable={false}
            />
          </div>
        </div>

        <footer className="modal-win-footer">
          <button type="button" className="modal-win-close-btn" onClick={onClose}>
            {copy.modalClose}
          </button>
        </footer>
      </div>
    </div>
  )
}

export default WinModal
