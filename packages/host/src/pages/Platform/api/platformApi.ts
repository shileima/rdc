import { getEnvFromUrl, getApiBaseUrl } from '../../../utils'
import type { ApiResponse, RdcComponentResponse, SavePlatformRequest, Platform } from '../types'

const getApiUrl = (path: string): string => {
  return `${getApiBaseUrl()}${path}`
}

export const fetchPlatforms = async (): Promise<Platform[]> => {
  const apiUrl = getApiUrl('/nodeapi/lionConfig?key=rdc_platform_list')
  const response = await fetch(apiUrl)
  const data: ApiResponse = await response.json()

  if (data.success && data.value) {
    return data.value
  }
  return []
}

export const fetchRdcComponents = async (): Promise<string[]> => {
  const apiUrl = getApiUrl('/nodeapi/lionConfig?key=rdc_component_version')
  const response = await fetch(apiUrl)
  const data: RdcComponentResponse = await response.json()

  if (data.success && data.value) {
    return Object.keys(data.value)
  }
  return []
}

export const savePlatformList = async (platforms: Platform[]): Promise<boolean> => {
  const requestData: SavePlatformRequest = {
    env: getEnvFromUrl(),
    appkey: 'com.sankuai.waimaiqafc.automan',
    key: 'rdc_platform_list',
    value: platforms
  }

  const apiUrl = getApiUrl('/nodeapi/lionConfig')
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestData)
  })

  return response.ok
}
