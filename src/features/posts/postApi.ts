export async function fetchPostsApi() {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts'
  )

  if (!response.ok) {
    throw new Error('Failed fetching posts')
  }

  return response.json()
}