import axios from 'axios'

// 创建 axios 实例
const request = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 响应拦截器：直接返回 data，绕过 AxiosResponse 包装
request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 覆盖类型，让调用方拿到 any 而非 AxiosResponse
const typedRequest = request as unknown as {
  get(url: string, config?: object): Promise<any>
  post(url: string, data?: unknown, config?: object): Promise<any>
}

export default typedRequest
