import * as it from './prototypes.it'
import * as en from './prototypes.en'
import { isEn } from '../lib/i18n'

const mod = isEn ? en : it

export type PrototypeStatus = it.PrototypeStatus
export type PaletteColor = it.PaletteColor
export type TypographySpec = it.TypographySpec
export type InfoGroup = it.InfoGroup
export type DeploymentInfo = it.DeploymentInfo
export type SeoAccessibility = it.SeoAccessibility
export type Prototype = it.Prototype

export const PROTOTYPES_PAGE = mod.PROTOTYPES_PAGE
export const PROTOTYPES = mod.PROTOTYPES