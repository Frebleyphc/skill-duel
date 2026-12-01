import { useState } from 'react'
import { isValidAvatarId, avatarSrc } from '../../lib/avatars'
import styles from './Avatar.module.css'

// Circulo con el avatar elegido. Si no hay avatar (o no carga), muestra las iniciales.
export default function Avatar({ avatarId, initials = '?', size = 32, bg }) {
  const [failedId, setFailedId] = useState(null)
  const showImg = isValidAvatarId(avatarId) && failedId !== avatarId

  return (
    <div
      className={styles.avatar}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.34), background: bg }}
    >
      {showImg ? (
        <img
          className={styles.img}
          src={avatarSrc(avatarId)}
          alt=""
          draggable={false}
          onError={() => setFailedId(avatarId)}
        />
      ) : initials}
    </div>
  )
}
