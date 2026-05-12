import { createSlice } from '@reduxjs/toolkit'

import {
  fetchArticlesThunk,
  createArticleThunk,
  deleteArticleThunk,
} from './articleThunks'

const articleSlice = createSlice({
  name: 'articles',

  initialState: {
    articles: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: builder => {
    builder
      .addCase(fetchArticlesThunk.fulfilled, (state, action) => {
        state.articles = action.payload
      })

      .addCase(createArticleThunk.fulfilled, (state, action) => {
        state.articles.unshift(action.payload)
      })

      .addCase(deleteArticleThunk.fulfilled, (state, action) => {
        state.articles = state.articles.filter(
          article => article.id !== action.payload
        )
      })
  },
})

export default articleSlice.reducer