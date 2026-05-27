import React from 'react'
import type { Platform } from '../types'

interface Props {
  visible: boolean
  platform: Platform | null
  deleting: boolean
  onConfirm: () => void
  onCancel: () => void
}

const DeleteConfirmModal: React.FC<Props> = ({ visible, platform, deleting, onConfirm, onCancel }) => {
  if (!visible || !platform) return null

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onCancel}
    >
      <div
        className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white mb-2">确认删除</h2>
          <p className="text-sm text-gray-400">
            确定要删除平台 <span className="font-semibold text-white">{platform.name}</span> 吗？
          </p>
          <p className="text-xs text-red-400 mt-2">此操作不可恢复</p>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            disabled={deleting}
            className="px-4 py-2 text-sm bg-gray-600 text-gray-200 rounded hover:bg-gray-500 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-500 transition-colors disabled:bg-red-700 disabled:cursor-not-allowed"
          >
            {deleting ? '删除中...' : '确认删除'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal
