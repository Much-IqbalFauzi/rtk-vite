import { useEffect, useState } from 'react'

import {
  useAppDispatch,
  useAppSelector,
} from '../app/hooks'

import {
  fetchArticlesThunk,
  createArticleThunk,
} from '../features/articles/articleThunks'

import { fetchPostsThunk } from '../features/posts/postThunks'

export default function DashboardPage() {
  const dispatch = useAppDispatch()

  const { articles } = useAppSelector(
    state => state.articles
  )

  const { posts } = useAppSelector(
    state => state.posts
  )

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    dispatch(fetchArticlesThunk())
    dispatch(fetchPostsThunk())
  }, [dispatch])

  function handleCreateArticle() {
    dispatch(
      createArticleThunk({
        title,
        content,
      })
    )
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>Create Article</h2>

      <input
        placeholder="title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="content"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <button onClick={handleCreateArticle}>
        Create
      </button>

      <hr />

      <h2>Articles</h2>

      {articles.map(article => (
        <div key={article.id}>
          <h3>{article.title}</h3>
          <p>{article.content}</p>
        </div>
      ))}

      <hr />

      <h2>Posts API</h2>

      {posts.map((post: any) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}