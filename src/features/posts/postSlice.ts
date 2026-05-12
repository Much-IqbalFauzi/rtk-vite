import { createSlice } from '@reduxjs/toolkit'
import { fetchPostsThunk } from './postThunks'

const postSlice = createSlice({
  name: 'posts',

  initialState: {
    posts: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(fetchPostsThunk.pending, state => {
        state.loading = true
      })

      .addCase(fetchPostsThunk.fulfilled, (state, action) => {
        state.loading = false
        state.posts = action.payload.slice(0, 10)
      })

      .addCase(fetchPostsThunk.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Error'
      })
  },
})

export default postSlice.reducer