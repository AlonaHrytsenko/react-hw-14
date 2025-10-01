import { SET_USER_INFO } from './actions'

const initialState = {
  name: 'Guest',
  status: 'Not authorized',
}

function userReducer(state = initialState, action) {
  switch (action.type) {
    case SET_USER_INFO:
      return {
        ...state,
        name: action.payload.name,
        status: action.payload.status,
      }
    default:
      return state
  }
}

export default userReducer
