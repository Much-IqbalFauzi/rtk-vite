import { createSlice } from '@reduxjs/toolkit'

import {
  loginThunk,
  registerThunk,
  restoreSessionThunk,
  logoutThunk,
} from './authThunks'
import type { AuthState } from './authTypes'


const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',

  initialState,

  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.loading = true
        state.error = null
      })

      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.isAuthenticated = true
      })

      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Login failed'
      })

      .addCase(registerThunk.rejected, (state, action) => {
        state.error = action.payload || 'Register failed'
      })

      .addCase(restoreSessionThunk.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload
          state.isAuthenticated = true
        }
      })

      .addCase(logoutThunk.fulfilled, state => {
        state.user = null
        state.isAuthenticated = false
      })
  },
})

export default authSlice.reducer