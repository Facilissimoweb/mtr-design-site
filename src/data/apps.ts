import * as it from './apps.it'
import * as en from './apps.en'
import { isEn } from '../lib/i18n'

const mod = isEn ? en : it

export type AppStatus = it.AppStatus
export type PaletteColor = it.PaletteColor
export type TypographySpec = it.TypographySpec
export type InfoGroup = it.InfoGroup
export type DeploymentInfo = it.DeploymentInfo
export type SeoAccessibility = it.SeoAccessibility
export type App = it.App

export const APPS_PAGE = mod.APPS_PAGE
export const APPS = mod.APPS
