import { Provider } from 'react-redux'
import store from './redux/store'
import User from './components/User/User'
import UserForm from './components/UserForm/UserForm'

function App() {
  return (
    <Provider store={store}>
      <div>
        <User />
        <UserForm />
      </div>
    </Provider>
  )
}

export default App
