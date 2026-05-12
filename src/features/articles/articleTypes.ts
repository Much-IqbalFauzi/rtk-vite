export interface Article {
  id: string
  title: string
  content: string
}

export interface ArticleState {
  articles: Article[]
  loading: boolean
  error: string | null
}