import { useDispatch } from 'react-redux'
import { setUserInfo } from '../../redux/actions'
import { useState } from 'react'
import styles from './UserForm.module.css'

function UserForm() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !status.trim()) {
      alert('All fields must be not empty')
      return
    }
    dispatch(setUserInfo({ name, status }))
    setName('')
    setStatus('')
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>Change users data</h2>
      <div>
        <input
          className={styles.input}
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <input
          className={styles.input}
          type="text"
          placeholder="Enter status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
      </div>
      <button type="submit" className={styles.button}>
        Save
      </button>
    </form>
  )
}

export default UserForm
