import { createAsyncThunk } from '@reduxjs/toolkit'
import { v4 as uuid } from 'uuid'

import {
  getArticles,
  saveArticle,
  removeArticle,
} from './articleDb'

export const fetchArticlesThunk =
  createAsyncThunk(
    'articles/fetch',

    async () => {
      return getArticles()
    }
  )

export const createArticleThunk =
  createAsyncThunk(
    'articles/create',

    async (payload: {
      title: string
      content: string
    }) => {
      const article = {
        id: uuid(),
        ...payload,
      }

      await saveArticle(article)

      return article
    }
  )

export const deleteArticleThunk =
  createAsyncThunk(
    'articles/delete',

    async (id: string) => {
      await removeArticle(id)

      return id
    }
  )