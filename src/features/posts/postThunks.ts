import { createAsyncThunk } from '@reduxjs/toolkit'
import { fetchPostsApi } from './postApi'

export const fetchPostsThunk = createAsyncThunk(
  'posts/fetch',

  async () => {
    return fetchPostsApi()
  }
)