import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserState {
  nationalId: string | null
}

const initialState: UserState = {
  nationalId: null
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setNationalId(state, action: PayloadAction<string>) {
      state.nationalId = action.payload
    }
  }
})

export const { setNationalId } = userSlice.actions
export default userSlice.reducer
