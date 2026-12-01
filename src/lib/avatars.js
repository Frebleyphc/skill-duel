// Avatares disponibles: archivos /public/avatars/avatar-1.svg ... avatar-6.svg
export const AVATAR_IDS = [1, 2, 3, 4, 5, 6]

export function isValidAvatarId(id) {
  return Number.isInteger(id) && id >= 1 && id <= AVATAR_IDS.length
}

export function avatarSrc(id) {
  return `/avatars/avatar-${id}.svg`
}
