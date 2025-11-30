import React, { useState } from 'react';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';

export const HashCalc: React.FC = () => {
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState({
    sha1: '',
    sha256: '',
    sha512: ''
  });

  const calculate = async () => {
    if (!input) return;
    const encoder = new TextEncoder();
    const data = encoder.encode(input);

    const hashBufferToHex = (buffer: ArrayBuffer) => {
      return Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    };

    try {
      const sha1 = await crypto.subtle.digest('SHA-1', data);
      const sha256 = await crypto.subtle.digest('SHA-256', data);
      const sha512 = await crypto.subtle.digest('SHA-512', data);

      setHashes({
        sha1: hashBufferToHex(sha1),
        sha256: hashBufferToHex(sha256),
        sha512: hashBufferToHex(sha512),
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <TextArea 
        label="输入文本" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={3}
      />
      <Button onClick={calculate}>计算 Hash</Button>
      
      <div className="space-y-4">
        <HashRow label="SHA-1" value={hashes.sha1} />
        <HashRow label="SHA-256" value={hashes.sha256} />
        <HashRow label="SHA-512" value={hashes.sha512} />
      </div>
      <p className="text-xs text-slate-500">注意: 仅支持现代浏览器 (使用 Web Crypto API)。</p>
    </div>
  );
};

const HashRow = ({ label, value }: { label: string, value: string }) => (
  <div className="space-y-1">
    <div className="text-xs font-semibold text-slate-400">{label}</div>
    <div className="relative">
      <input 
        readOnly 
        className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-xs font-mono text-slate-300 outline-none" 
        value={value} 
      />
    </div>
  </div>
);