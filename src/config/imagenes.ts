/**
 * Registro de imágenes para premios.
 * Referenciá cada clave en config/cliente.ts (imageKey).
 */
import gorra from '../assets/images/gorra.png'
import lapicera from '../assets/images/lapicera.png'
import linterna from '../assets/images/linterna.png'
import piluso from '../assets/images/piluso.png'
import remera from '../assets/images/remera.png'
import parasol from '../assets/images/parasol.png'
import seguiParticipando from '../assets/images/segui participando.png'
import termo from '../assets/images/termo.png'
import vaso from '../assets/images/vaso.png'

export const prizeImages = {
  gorra,
  lapicera,
  linterna,
  piluso,
  remera,
  parasol,
  seguiParticipando,
  termo,
  vaso,
} as const

export type ImageKey = keyof typeof prizeImages
