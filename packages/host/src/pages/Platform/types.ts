export interface PlatformRdc {
  id?: string | number
  name?: string
  value?: string
  [key: string]: unknown
}

export interface Platform {
  id: number
  name: string
  value: string
  rdcs: (string | PlatformRdc)[]
}

export interface ApiResponse {
  success: boolean
  value: Platform[]
  message: string
}

export interface RdcComponentResponse {
  success: boolean
  value: Record<string, unknown>
  message: string
}

export interface SavePlatformRequest {
  env: 'dev' | 'test' | 'staging' | 'prod'
  appkey: string
  key: string
  value: Platform[]
}
