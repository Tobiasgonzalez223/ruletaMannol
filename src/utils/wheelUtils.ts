type PrizeBagItem = {
  option: string
}

export const buildPrizeBag = (
  data: { option: string; quantity?: number }[],
  noPrizeCount: number
): PrizeBagItem[] => {
  const bag: PrizeBagItem[] = []

  data.forEach((item) => {
    if (item.quantity !== undefined && item.quantity > 0) {
      for (let i = 0; i < item.quantity; i++) {
        bag.push({ option: item.option })
      }
    }
  })

  const noPrizeOption = data.find((item) => item.quantity === undefined)

  if (noPrizeOption) {
    for (let i = 0; i < noPrizeCount; i++) {
      bag.push({ option: noPrizeOption.option })
    }
  }

  return bag
}

export const getRandomPrize = (
  bag: PrizeBagItem[],
  noPrizeLabel: string
): { selected: PrizeBagItem; newBag: PrizeBagItem[] } => {
  const randomIndex = Math.floor(Math.random() * bag.length)
  const selected = bag[randomIndex]

  const newBag = [...bag]
  newBag.splice(randomIndex, 1)

  if (selected.option === noPrizeLabel) {
    newBag.push(selected)
  } else {
    const noPrizeIndex = newBag.findIndex(
      (item) => item.option === noPrizeLabel
    )

    if (noPrizeIndex !== -1) {
      newBag.splice(noPrizeIndex, 1)
    }
  }
  return { selected, newBag }
}


