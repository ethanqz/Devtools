import { ToolCategory, ToolItem } from './types';

// Category Definitions
export const CATEGORIES = [
  { id: ToolCategory.ALL, name: '全部工具', icon: '🔍' },
  { id: ToolCategory.DEV, name: '开发辅助', icon: '💻' },
  { id: ToolCategory.ENCODE, name: '编码解码', icon: '🔐' },
  { id: ToolCategory.TEXT, name: '文本处理', icon: '📝' },
  { id: ToolCategory.MATH, name: '数学计算', icon: '🧮' },
];

// Tool Definitions - The central registry
export const TOOLS: ToolItem[] = [
  {
    id: 'json-format',
    name: 'JSON 格式化',
    description: '美化或压缩 JSON 数据，支持语法错误检测。',
    category: ToolCategory.DEV,
    icon: 'JSON',
    keywords: ['json', 'pretty', 'format', 'lint'],
  },
  {
    id: 'timestamp',
    name: '时间戳转换',
    description: 'Unix 时间戳与日期时间相互转换。',
    category: ToolCategory.DEV,
    icon: '⏰',
    keywords: ['time', 'date', 'unix', 'timestamp'],
  },
  {
    id: 'base64',
    name: 'Base64 编解码',
    description: '文本与 Base64 格式互相转换。',
    category: ToolCategory.ENCODE,
    icon: 'B64',
    keywords: ['base64', 'encode', 'decode'],
  },
  {
    id: 'url-encode',
    name: 'URL 编解码',
    description: '将 URL 特殊字符进行转义或还原。',
    category: ToolCategory.ENCODE,
    icon: '🔗',
    keywords: ['url', 'percent', 'encode', 'decode'],
  },
  {
    id: 'hash-gen',
    name: 'Hash 计算',
    description: '计算文本的 MD5, SHA-1, SHA-256 哈希值。(浏览器原生)',
    category: ToolCategory.ENCODE,
    icon: '#️⃣',
    keywords: ['hash', 'md5', 'sha', 'crypto'],
  },
  {
    id: 'word-count',
    name: '字数统计',
    description: '统计字符数、单词数、行数及字节大小。',
    category: ToolCategory.TEXT,
    icon: '📊',
    keywords: ['count', 'length', 'char', 'word'],
  },
  {
    id: 'text-diff',
    name: '大小写/全半角转换',
    description: '文本大小写转换，全角半角符号转换。',
    category: ToolCategory.TEXT,
    icon: 'Aa',
    keywords: ['case', 'upper', 'lower', 'width'],
  },
  {
    id: 'color-convert',
    name: '颜色转换',
    description: 'Hex 与 RGB/HSL 颜色值互相转换。',
    category: ToolCategory.DEV,
    icon: '🎨',
    keywords: ['color', 'hex', 'rgb', 'hsl'],
  },
];