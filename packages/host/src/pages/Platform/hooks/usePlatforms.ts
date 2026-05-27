import { useState, useEffect } from 'react'
import type { Platform } from '../types'
import { fetchPlatforms, fetchRdcComponents, savePlatformList } from '../api/platformApi'
import { generatePlatformValue } from '../utils/pinyinUtils'

export function usePlatforms() {
  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [showAddModal, setShowAddModal] = useState<boolean>(false)
  const [showAddPlatformModal, setShowAddPlatformModal] = useState<boolean>(false)
  const [currentPlatform, setCurrentPlatform] = useState<Platform | null>(null)
  const [rdcComponents, setRdcComponents] = useState<string[]>([])
  const [selectedRdcs, setSelectedRdcs] = useState<string[]>([])
  const [loadingRdcs, setLoadingRdcs] = useState<boolean>(false)
  const [newPlatformName, setNewPlatformName] = useState<string>('')
  const [newPlatformValue, setNewPlatformValue] = useState<string>('')
  const [valueError, setValueError] = useState<string>('')
  const [savingComponent, setSavingComponent] = useState<boolean>(false)
  const [savingPlatform, setSavingPlatform] = useState<boolean>(false)
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [platformToDelete, setPlatformToDelete] = useState<Platform | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const data = await fetchPlatforms()
        setPlatforms(data)
      } catch (error) {
        console.error('获取数据失败:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const handleAddComponent = async (platform: Platform) => {
    setCurrentPlatform(platform)
    setShowAddModal(true)
    const existingRdcs = platform.rdcs.filter(rdc => typeof rdc === 'string') as string[]
    setSelectedRdcs(existingRdcs)

    try {
      setLoadingRdcs(true)
      const rdcList = await fetchRdcComponents()
      setRdcComponents(rdcList)
    } catch (error) {
      console.error('获取 RDC 组件列表失败:', error)
    } finally {
      setLoadingRdcs(false)
    }
  }

  const handleCloseModal = () => {
    setShowAddModal(false)
    setCurrentPlatform(null)
    setSelectedRdcs([])
    setRdcComponents([])
  }

  const handleToggleRdc = (rdc: string) => {
    setSelectedRdcs(prev =>
      prev.includes(rdc) ? prev.filter(item => item !== rdc) : [...prev, rdc]
    )
  }

  const handleSaveComponent = async () => {
    if (!currentPlatform) return

    try {
      setSavingComponent(true)
      const updatedPlatforms = platforms.map(platform =>
        platform.id === currentPlatform.id
          ? { ...platform, rdcs: selectedRdcs }
          : platform
      )

      const ok = await savePlatformList(updatedPlatforms)
      if (ok) {
        setPlatforms(updatedPlatforms)
        handleCloseModal()
      } else {
        alert('保存组件失败，请重试')
      }
    } catch (error) {
      console.error('保存组件失败:', error)
      alert('保存组件失败，请重试')
    } finally {
      setSavingComponent(false)
    }
  }

  const handleOpenAddPlatform = () => {
    setShowAddPlatformModal(true)
    setNewPlatformName('')
    setNewPlatformValue('')
    setValueError('')
  }

  const validatePlatformValue = (value: string): boolean => {
    return /^[a-z][a-z0-9_]*$/.test(value)
  }

  const handlePlatformNameChange = (value: string) => {
    setNewPlatformName(value)
    if (value.trim()) {
      const generatedValue = generatePlatformValue(value)
      if (generatedValue) {
        setNewPlatformValue(generatedValue)
        if (!validatePlatformValue(generatedValue)) {
          setValueError('平台值只能以小写英文开头，仅支持小写英文、下划线和数字')
        } else {
          setValueError('')
        }
      }
    } else {
      setNewPlatformValue('')
      setValueError('')
    }
  }

  const handlePlatformValueChange = (value: string) => {
    setNewPlatformValue(value)
    if (value && !validatePlatformValue(value)) {
      setValueError('平台值只能以小写英文开头，仅支持小写英文、下划线和数字')
    } else {
      setValueError('')
    }
  }

  const handleCloseAddPlatformModal = () => {
    setShowAddPlatformModal(false)
    setNewPlatformName('')
    setNewPlatformValue('')
    setValueError('')
  }

  const handleSavePlatform = async () => {
    if (!newPlatformName.trim() || !newPlatformValue.trim() || valueError) return

    try {
      setSavingPlatform(true)
      const newPlatform: Platform = {
        id: platforms.length + 1,
        name: newPlatformName.trim(),
        value: newPlatformValue.trim(),
        rdcs: []
      }
      const updatedPlatforms = [...platforms, newPlatform]

      const ok = await savePlatformList(updatedPlatforms)
      if (ok) {
        setPlatforms(updatedPlatforms)
        handleCloseAddPlatformModal()
      } else {
        alert('保存平台失败，请重试')
      }
    } catch (error) {
      console.error('保存平台失败:', error)
      alert('保存平台失败，请重试')
    } finally {
      setSavingPlatform(false)
    }
  }

  const handleDeletePlatform = (platform: Platform) => {
    setPlatformToDelete(platform)
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = async () => {
    if (!platformToDelete) return

    try {
      setDeleting(true)
      const updatedPlatforms = platforms.filter(p => p.id !== platformToDelete.id)

      const ok = await savePlatformList(updatedPlatforms)
      if (ok) {
        setPlatforms(updatedPlatforms)
        setShowDeleteModal(false)
        setPlatformToDelete(null)
      } else {
        alert('删除平台失败，请重试')
      }
    } catch (error) {
      console.error('删除平台失败:', error)
      alert('删除平台失败，请重试')
    } finally {
      setDeleting(false)
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteModal(false)
    setPlatformToDelete(null)
  }

  return {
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
  }
}
