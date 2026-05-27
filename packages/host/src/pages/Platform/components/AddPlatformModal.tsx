import React from 'react'

interface Props {
  visible: boolean
  name: string
  value: string
  valueError: string
  saving: boolean
  nextId: number
  onNameChange: (value: string) => void
  onValueChange: (value: string) => void
  onSave: () => void
  onClose: () => void
}

const AddPlatformModal: React.FC<Props> = ({
  visible, name, value, valueError, saving, nextId, onNameChange, onValueChange, onSave, onClose
}) => {
  if (!visible) return null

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
          <h2 className="text-xl font-bold text-white mb-2">新增平台</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">ID</label>
            <input
              type="text"
              value={nextId}
              disabled
              className="w-full text-sm bg-gray-700 border border-gray-600 text-white rounded px-2 py-1 opacity-50 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">平台名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              className="w-full text-sm bg-gray-700 border border-gray-600 text-white rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="请输入平台名称"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">平台值</label>
            <input
              type="text"
              value={value}
              onChange={(e) => onValueChange(e.target.value)}
              className={`w-full text-sm bg-gray-700 border rounded px-2 py-1 focus:outline-none focus:ring-2 ${
                valueError
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-600 focus:ring-blue-500'
              } text-white`}
              placeholder="只能以小写英文开头，仅支持小写英文、下划线和数字"
            />
            {valueError && (
              <p className="text-xs text-red-400 mt-1">{valueError}</p>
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
            disabled={!name.trim() || !value.trim() || !!valueError || saving}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {saving ? '保存中...' : '保存'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddPlatformModal
