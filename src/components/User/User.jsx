import { useSelector } from 'react-redux'
import styles from './User.module.css'
function User() {
  const { name, status } = useSelector((state) => state)
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Users info</h2>
      <p className={styles.text}>
        <strong>Name:</strong> {name}
      </p>
      <p className={styles.text}>
        <strong>Status:</strong> {status}
      </p>
    </div>
  )
}

export default User
