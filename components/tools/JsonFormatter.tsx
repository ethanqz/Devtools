import React, { useState, useEffect } from 'react';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';

export const JsonFormatter: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const format = () => {
    try {
      if (!input.trim()) {
        setOutput('');
        setError(null);
        return;
      }
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const compress = () => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex gap-2">
        <Button onClick={format}>美化 (Pretty)</Button>
        <Button variant="secondary" onClick={compress}>压缩 (Minify)</Button>
        <Button variant="ghost" onClick={() => { setInput(''); setOutput(''); setError(null); }}>清空</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-[400px]">
        <TextArea 
          label="输入 JSON" 
          placeholder='{"key": "value"}'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="h-full resize-none"
        />
        <div className="flex flex-col gap-2 h-full">
          <TextArea 
            label="结果" 
            readOnly 
            copyable
            value={output}
            className={`h-full resize-none ${error ? 'border-red-500/50' : ''}`}
          />
          {error && <div className="text-red-400 text-xs px-2">{error}</div>}
        </div>
      </div>
    </div>
  );
};