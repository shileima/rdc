import React from 'react'
import type { Platform, PlatformRdc } from '../types'

interface Props {
  platforms: Platform[]
  loading: boolean
  onAddComponent: (platform: Platform) => void
  onDelete: (platform: Platform) => void
}

const PlatformTable: React.FC<Props> = ({ platforms, loading, onAddComponent, onDelete }) => {
  if (loading) {
    return (
      <div className="px-6 py-12 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <p className="text-gray-400">加载中...</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-700">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ID</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">平台名称</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">平台值</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">RDC 数量</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">RDC 列表</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">操作</th>
          </tr>
        </thead>
        <tbody className="bg-gray-800 divide-y divide-gray-700">
          {platforms.map((platform) => (
            <tr key={platform.id} className="hover:bg-gray-750 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="text-sm text-gray-200 font-medium">{platform.id}</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="text-sm text-gray-200 font-medium">{platform.name}</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <code className="text-sm bg-gray-700 text-gray-200 px-2 py-1 rounded">{platform.value}</code>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-900 text-blue-200 border border-blue-700">
                  {platform.rdcs?.length || 0}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-2">
                  {platform.rdcs && platform.rdcs.length > 0 ? (
                    platform.rdcs.map((rdc, index) => {
                      const rdcName = typeof rdc === 'string'
                        ? rdc
                        : ((rdc as PlatformRdc).name || (rdc as PlatformRdc).value || `RDC-${index}`)
                      return (
                        <span
                          key={typeof rdc === 'string' ? rdc : ((rdc as PlatformRdc).id || index)}
                          className="inline-flex px-2 py-1 text-xs font-medium rounded bg-gray-700 text-gray-300"
                        >
                          {rdcName}
                        </span>
                      )
                    })
                  ) : (
                    <span className="text-sm text-gray-500">暂无</span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => onAddComponent(platform)}
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    增加组件
                  </button>
                  <button
                    onClick={() => onDelete(platform)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    删除
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PlatformTable
