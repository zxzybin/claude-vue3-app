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

export interface ApiListParams {
  page: number
  pageSize: number
  category?: string
  keyword?: string
}

export interface ApiListResponse {
  code: number
  message: string
  data: {
    list: ApiItem[]
    total: number
    page: number
    pageSize: number
    totalPages: number
  }
}

// 获取 API 列表
export const getApiList = (params: ApiListParams) => {
  return request.get<any, ApiListResponse>('/apis', { params })
}

// 获取分类列表
export const getCategories = () => {
  return request.get<any, { code: number; message: string; data: string[] }>('/categories')
}
