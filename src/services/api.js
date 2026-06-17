const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchUsers() {
  const response = await fetch(`${BASE_URL}/users`)
  if (!response.ok) throw new Error('Erro ao buscar usuários')
  return response.json()
}

export async function fetchPosts() {
  const response = await fetch(`${BASE_URL}/posts?_limit=5`)
  if (!response.ok) throw new Error('Erro ao buscar posts')
  return response.json()
}
