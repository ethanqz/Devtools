import React, { useState, useMemo } from 'react';
import { TextArea } from '../ui/TextArea';

export const WordCount: React.FC = () => {
  const [text, setText] = useState('');

  const stats = useMemo(() => {
    const s = text;
    // Simple logical implementation
    const cnChars = (s.match(/[\u4e00-\u9fa5]/g) || []).length;
    const enWords = (s.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[a-zA-Z0-9_\u0392-\u03c9\u0400-\u04FF]+|[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/g) || []).length;
    const lines = s.length > 0 ? s.split(/\r\n|\r|\n/).length : 0;
    
    return {
      total: s.length,
      chinese: cnChars,
      words: enWords, // Approximation
      lines: lines,
      noSpace: s.replace(/\s/g, '').length
    };
  }, [text]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 h-full">
        <TextArea 
          placeholder="在此输入文本..." 
          className="h-[400px]"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div className="space-y-4">
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            <h3 className="text-lg font-bold mb-4 text-white border-b border-slate-600 pb-2">统计结果</h3>
            <ul className="space-y-3">
              <StatRow label="总字符数" value={stats.total} />
              <StatRow label="非空字符" value={stats.noSpace} />
              <StatRow label="中文字符" value={stats.chinese} />
              <StatRow label="单词数 (估)" value={stats.words} />
              <StatRow label="行数" value={stats.lines} />
            </ul>
         </div>
         <div className="text-xs text-slate-500 px-2">
            * 单词数统计仅作参考，混合排版可能存在误差。
         </div>
      </div>
    </div>
  );
};

const StatRow = ({ label, value }: { label: string, value: number }) => (
  <li className="flex justify-between items-center text-sm">
    <span className="text-slate-400">{label}</span>
    <span className="font-mono text-blue-400 font-bold text-lg">{value}</span>
  </li>
);