import * as it from './content.it'
import * as en from './content.en'
import { isEn } from './lib/i18n'

const mod = isEn ? en : it

export const SITE = mod.SITE
export const WHATSAPP_URL = mod.WHATSAPP_URL
export const PHOTOS = mod.PHOTOS
export type PhotoKey = it.PhotoKey
export const NAV = mod.NAV
export type Project = it.Project
export const PROJECTS = mod.PROJECTS
export const FEATURED = mod.FEATURED
export const MARQUEE = mod.MARQUEE
export const HOME = mod.HOME
export const STUDIO = mod.STUDIO
export const SERVICES = mod.SERVICES
export const SERVICES_NOTE = mod.SERVICES_NOTE
export type Post = it.Post
export const POSTS = mod.POSTS
export const BLOG = mod.BLOG
export const FAQ_GROUPS = mod.FAQ_GROUPS
export const FAQ_PAGE = mod.FAQ_PAGE
export const CONTACT = mod.CONTACT
export const COOKIE = mod.COOKIE
export const PRIVACY = mod.PRIVACY
export const FOOTER = mod.FOOTER
export const LEGAL = mod.LEGAL
export const NOT_FOUND = mod.NOT_FOUND