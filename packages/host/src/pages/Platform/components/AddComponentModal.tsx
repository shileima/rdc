import React from 'react'
import type { Platform } from '../types'

interface Props {
  visible: boolean
  platform: Platform | null
  rdcComponents: string[]
  selectedRdcs: string[]
  loadingRdcs: boolean
  saving: boolean
  onToggle: (rdc: string) => void
  onSave: () => void
  onClose: () => void
}

const AddComponentModal: React.FC<Props> = ({
  visible, platform, rdcComponents, selectedRdcs, loadingRdcs, saving, onToggle, onSave, onClose
}) => {
  if (!visible || !platform) return null

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-2">增加组件</h2>
          <p className="text-sm text-gray-400">平台：{platform.name}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-2">
              选择 RDC 组件（支持多选）
            </label>
            {loadingRdcs ? (
              <div className="flex items-center justify-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                <span className="ml-2 text-sm text-gray-400">加载中...</span>
              </div>
            ) : (
              <div className="max-h-60 overflow-y-auto bg-gray-700 border border-gray-600 rounded p-2 space-y-2">
                {rdcComponents.length > 0 ? (
                  rdcComponents.map((rdc) => (
                    <label
                      key={rdc}
                      className="flex items-center space-x-2 cursor-pointer hover:bg-gray-600 rounded px-2 py-1"
                    >
                      <input
                        type="checkbox"
                        checked={selectedRdcs.includes(rdc)}
                        onChange={() => onToggle(rdc)}
                        className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-200">{rdc}</span>
                    </label>
                  ))
                ) : (
                  <p className="text-sm text-gray-400 text-center py-2">暂无可用组件</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-gray-600 text-gray-200 rounded hover:bg-gray-500 transition-colors"
          >
            取消
          </button>
          <button
            onClick={onSave}
            disabled={saving}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {saving ? '保存中...' : '保存'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddComponentModal
