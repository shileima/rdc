import { pinyin } from 'pinyin-pro'

export const isChinese = (text: string): boolean => {
  return /[一-龥]/.test(text)
}

export const chineseToPinyin = (text: string): string => {
  const chars = text.split('')
  const result: string[] = []

  for (const char of chars) {
    if (/[一-龥]/.test(char)) {
      const py = pinyin(char, {
        toneType: 'none',
        pattern: 'pinyin',
      })
      if (py) {
        result.push(py.toLowerCase())
      }
    } else if (/[a-zA-Z0-9]/.test(char)) {
      result.push(char.toLowerCase())
    } else if (/[\s\-_]+/.test(char)) {
      if (result.length > 0 && result[result.length - 1] !== '_') {
        result.push('_')
      }
    }
  }

  return result
    .filter(item => item.length > 0)
    .join('_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
}

export const generatePlatformValue = (name: string): string => {
  if (!name.trim()) {
    return ''
  }

  let result = ''

  if (isChinese(name)) {
    result = chineseToPinyin(name)
  } else {
    result = name
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .replace(/_+/g, '_')
  }

  if (result && !/^[a-z]/.test(result)) {
    result = result.replace(/^[0-9_]+/, '')
    if (!result || !/^[a-z]/.test(result)) {
      result = 'platform_' + result.replace(/^_+/, '')
    }
  }

  return result
}
