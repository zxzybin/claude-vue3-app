import request from './index'

export interface ApiItem {
  id: number
  icon: string
  name: string
  en: string
  desc: string
  cat: string
  auth: boolean
  cors: boolean
  url: string
}

export function getApiList(params: {
  page: number
  pageSize: number
  category: string
  keyword: string
}) {
  return request.get('/apis', { params })
}

export function getCategories() {
  return request.get('/categories')
}
