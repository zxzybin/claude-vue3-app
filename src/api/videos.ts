import request from './index'

export interface VideoSite {
  id: number
  icon: string
  name: string
  en: string
  desc: string
  cat: string
  region: '国内' | '海外'
  url: string
}

export function getVideoList(params: {
  page: number
  pageSize: number
  category: string
  keyword: string
}) {
  return request.get('/videos', { params })
}

export function getVideoCategories() {
  return request.get('/video-categories')
}
