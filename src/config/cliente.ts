import { prizeImages, type ImageKey } from './imagenes'

export type PrizeConfigItem = {
  option: string
  /** Texto en el modal de cantidades (p. ej. plural); si falta, se usa `option`. */
  configLabel?: string
  quantity?: number
  imageKey: ImageKey
  image?: { sizeMultiplier?: number; offsetY?: number }
}

export type ClienteConfig = {
  clientName: string
  theme: {
    primaryColorHex: string
    accentColorHex: string
    /** Centro del degradado radial de fondo */
    radialGradientFromHex: string
    /** Borde / exterior del degradado radial */
    radialGradientToHex: string
    primaryColorClass: string
  }
  header: {
    imagePath?: string
    titleText?: string
    altText?: string
  }
  copy: {
    ctaButton: string
    noPrizeLabel: string
    /** Primera línea del modal de premio (tipografía fina). */
    modalWonIntro: string
    /** Plantilla con `{prize}` reemplazado por el nombre en mayúsculas (ej. `UNA {prize}!`). */
    modalWonPrizeTemplate: string
    modalNoPrize: string
    modalNoPrizeSubtext: string
    modalClose: string
    configModalTitle?: string
    configModalCancel?: string
    configModalSubmit?: string
    /** Accesibilidad del botón flotante (solo ícono de ajustes). */
    configButtonAriaLabel?: string
  }
  prizes: PrizeConfigItem[]
  app: {
    appId: string
    appName: string
  }
}

const defaultImageOpts = { sizeMultiplier: 0.7, offsetY: 0 }

export function buildPrizeOptionsFromConfig(config: ClienteConfig) {
  return config.prizes.map((p) => {
    const uri = prizeImages[p.imageKey] ?? ''
    const imgOpts = { ...defaultImageOpts, ...p.image }
    return {
      option: p.option,
      configLabel: p.configLabel,
      quantity: p.quantity,
      image: {
        uri,
        sizeMultiplier: imgOpts.sizeMultiplier ?? 0.7,
        offsetY: imgOpts.offsetY ?? 0,
      },
    }
  })
}

export const clienteConfig: ClienteConfig = {
  clientName: 'MANNOL',
  theme: {
    primaryColorHex: '#1f2946',
    accentColorHex: '#fdc60e',
    radialGradientFromHex: '#345a93',
    radialGradientToHex: '#051c3c',
    primaryColorClass: 'slate-900',
  },
  header: {
    titleText: 'MANNOL®',
  },
  copy: {
    ctaButton: 'Girar',
    noPrizeLabel: 'Seguí participando',
    modalWonIntro: '¡GANASTE',
    modalWonPrizeTemplate: 'UNA {prize}!',
    modalNoPrize: 'SEGUÍ PARTICIPANDO',
    modalNoPrizeSubtext: '¡Volvé a intentarlo!',
    modalClose: 'Cerrar',
    configModalTitle: 'Cantidades de premios',
    configModalCancel: 'Cancelar',
    configModalSubmit: 'Aplicar',
    configButtonAriaLabel: 'Configuración',
  },
  prizes: [
    { option: 'Seguí participando', imageKey: 'seguiParticipando' },
    {
      option: 'Lapicera',
      configLabel: 'Lapiceras',
      quantity: 3000,
      imageKey: 'lapicera',
    },
    {
      option: 'Piluso',
      configLabel: 'Pilusos',
      quantity: 250,
      imageKey: 'piluso',
      image: { sizeMultiplier: 0.9 },
    },
    { option: 'Remera', configLabel: 'Remeras', quantity: 100, imageKey: 'remera' },
    {
      option: 'Parasol',
      configLabel: 'Parasoles',
      quantity: 500,
      imageKey: 'parasol',
      image: { sizeMultiplier: 0.58 },
    },
    { option: 'Termo', configLabel: 'Termos', quantity: 200, imageKey: 'termo' },
    {
      option: 'Gorra',
      configLabel: 'Gorras',
      quantity: 250,
      imageKey: 'gorra',
      image: { sizeMultiplier: 0.48 },
    },
    {
      option: 'Linterna',
      configLabel: 'Linternas',
      quantity: 100,
      imageKey: 'linterna',
    },
    { option: 'Vaso', configLabel: 'Vasos', quantity: 500, imageKey: 'vaso' },
  ],
  app: {
    appId: 'com.mannol.ruleta',
    appName: 'Ruleta Mannol',
  },
}

export const initialPrizeOptions = buildPrizeOptionsFromConfig(clienteConfig)
