import Avatar from './Avatar'
import { AVATAR_IDS } from '../../lib/avatars'
import styles from './Avatar.module.css'

// Cuadricula para elegir 1 de los 6 avatares. value = id elegido o null (iniciales).
export default function AvatarPicker({ value, onChange }) {
  return (
    <div>
      <div className={styles.pickerLabel}>Elige tu avatar</div>
      <div className={styles.picker} role="radiogroup" aria-label="Avatar">
        {AVATAR_IDS.map(id => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={value === id}
            aria-label={`Avatar ${id}`}
            className={`${styles.option} ${value === id ? styles.optionOn : ''}`}
            onClick={() => onChange(id)}
          >
            <Avatar avatarId={id} size={64} />
          </button>
        ))}
      </div>
      {value != null && (
        <button type="button" className={styles.clear} onClick={() => onChange(null)}>
          Usar mis iniciales
        </button>
      )}
    </div>
  )
}
