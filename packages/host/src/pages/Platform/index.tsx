import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LeftCircleOutlined } from '@ant-design/icons'
import { usePlatforms } from './hooks/usePlatforms'
import PlatformTable from './components/PlatformTable'
import AddComponentModal from './components/AddComponentModal'
import AddPlatformModal from './components/AddPlatformModal'
import DeleteConfirmModal from './components/DeleteConfirmModal'

const Platform: React.FC = () => {
  const navigate = useNavigate()
  const {
    platforms,
    loading,
    showAddModal,
    currentPlatform,
    rdcComponents,
    selectedRdcs,
    loadingRdcs,
    savingComponent,
    showAddPlatformModal,
    newPlatformName,
    newPlatformValue,
    valueError,
    savingPlatform,
    showDeleteModal,
    platformToDelete,
    deleting,
    handleAddComponent,
    handleCloseModal,
    handleToggleRdc,
    handleSaveComponent,
    handleOpenAddPlatform,
    handlePlatformNameChange,
    handlePlatformValueChange,
    handleCloseAddPlatformModal,
    handleSavePlatform,
    handleDeletePlatform,
    handleConfirmDelete,
    handleCancelDelete,
  } = usePlatforms()

  return (
    <div className="min-h-screen w-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => navigate('/rdc/home')}
                className="text-blue-500 hover:text-blue-400 transition-colors bg-transparent border-none p-0"
                aria-label="返回"
              >
                <LeftCircleOutlined className="text-3xl" />
              </button>
              <h1 className="text-3xl font-bold text-blue-400">平台列表</h1>
            </div>
            <p className="text-gray-400">RDC 平台管理与监控</p>
          </div>
          <button
            onClick={handleOpenAddPlatform}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
          >
            新增平台
          </button>
        </div>

        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <PlatformTable
            platforms={platforms}
            loading={loading}
            onAddComponent={handleAddComponent}
            onDelete={handleDeletePlatform}
          />
        </div>
      </div>

      <AddComponentModal
        visible={showAddModal}
        platform={currentPlatform}
        rdcComponents={rdcComponents}
        selectedRdcs={selectedRdcs}
        loadingRdcs={loadingRdcs}
        saving={savingComponent}
        onToggle={handleToggleRdc}
        onSave={handleSaveComponent}
        onClose={handleCloseModal}
      />

      <AddPlatformModal
        visible={showAddPlatformModal}
        name={newPlatformName}
        value={newPlatformValue}
        valueError={valueError}
        saving={savingPlatform}
        nextId={platforms.length + 1}
        onNameChange={handlePlatformNameChange}
        onValueChange={handlePlatformValueChange}
        onSave={handleSavePlatform}
        onClose={handleCloseAddPlatformModal}
      />

      <DeleteConfirmModal
        visible={showDeleteModal}
        platform={platformToDelete}
        deleting={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  )
}

export default Platform
