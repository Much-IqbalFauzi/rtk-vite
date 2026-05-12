import { dbPromise } from '../../shared/db/database'
import type { Article } from './articleTypes'

export async function getArticles() {
  const db = await dbPromise

  return db.getAll('articles')
}

export async function saveArticle(article: Article) {
  const db = await dbPromise

  return db.put('articles', article)
}

export async function removeArticle(id: string) {
  const db = await dbPromise

  return db.delete('articles', id)
}