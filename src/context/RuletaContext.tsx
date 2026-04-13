import { createContext, useContext, useRef, useState } from 'react'
import { buildPrizeBag, getRandomPrize } from '../utils/wheelUtils'
import { initialPrizeOptions, clienteConfig } from '../config/cliente'
import type { ReactNode } from 'react'

const noPrizeLabel = clienteConfig.copy.noPrizeLabel

interface WheelContextType {
  mustSpin: boolean
  prizeNumber: number
  handleSpinClick: () => void
  data: {
    option: string
    image: { uri: string; sizeMultiplier: number; offsetY: number }
  }[]
  setMustSpin: (value: boolean) => void
  resetBagWithNewConfig: (
    updatedOptions: { option: string; quantity?: number }[]
  ) => void
  stockByOption: Record<string, number>
  totalStock: number
  remainingPrizes: number
}

const WheelContext = createContext<WheelContextType | null>(null)

export const WheelProvider = ({ children }: { children: ReactNode }) => {
  const [mustSpin, setMustSpin] = useState(false)
  const [prizeNumber, setPrizeNumber] = useState(0)
  const [data, setData] = useState(initialPrizeOptions)
  const spinningRef = useRef(false)
  const NO_PRIZE_RATIO = 0.7

  const initialTotalPrizes = initialPrizeOptions
    .filter((item) => item.quantity !== undefined)
    .reduce((sum, item) => sum + (item.quantity ?? 0), 0)

  const initialNoPrizeCount = Math.round(initialTotalPrizes * NO_PRIZE_RATIO)

  const [bag, setBag] = useState(() =>
    buildPrizeBag(initialPrizeOptions, initialNoPrizeCount)
  )

  const remainingPrizes = bag.filter(
    (item) => item.option !== noPrizeLabel
  ).length

  const stockByOption = bag.reduce<Record<string, number>>((acc, item) => {
    acc[item.option] = (acc[item.option] || 0) + 1
    return acc
  }, {})

  const totalStock = bag.length

  const handleSpinClick = () => {
    if (spinningRef.current || bag.length === 0) return

    const { selected, newBag } = getRandomPrize(bag, noPrizeLabel)
    const index = data.findIndex((item) => item.option === selected.option)
    if (index === -1) return

    spinningRef.current = true
    setBag(newBag)
    setPrizeNumber(index)
    setMustSpin(true)
  }

  const finishSpin = () => {
    setMustSpin(false)
    spinningRef.current = false
  }

  const resetBagWithNewConfig = (
    updatedOptions: { option: string; quantity?: number }[]
  ) => {
    setMustSpin(false)
    setPrizeNumber(0)
    const mergedData = data.map((item) => {
      const updated = updatedOptions.find((opt) => opt.option === item.option)
      return {
        ...item,
        quantity: updated?.quantity,
      }
    })
    setData(mergedData)
    const totalPrizes = mergedData
      .filter((item) => item.quantity !== undefined)
      .reduce((sum, item) => sum + (item.quantity ?? 0), 0)
    const noPrizeCount = Math.round(totalPrizes * NO_PRIZE_RATIO)
    const newBag = buildPrizeBag(mergedData, noPrizeCount)
    setBag(newBag)
  }

  return (
    <WheelContext.Provider
      value={{
        mustSpin,
        prizeNumber,
        handleSpinClick,
        data,
        setMustSpin: finishSpin,
        resetBagWithNewConfig,
        stockByOption,
        totalStock,
        remainingPrizes,
      }}
    >
      {children}
    </WheelContext.Provider>
  )
}

export const useWheelContext = () => {
  const context = useContext(WheelContext)
  if (!context) {
    throw new Error('useWheelContext must be used within a WheelProvider')
  }
  return context
}
