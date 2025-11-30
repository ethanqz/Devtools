import React, { useState } from 'react';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';

interface ConverterProps {
  mode: 'base64' | 'url';
}

export const StringConverter: React.FC<ConverterProps> = ({ mode }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const process = (action: 'encode' | 'decode') => {
    try {
      if (!input) {
        setOutput('');
        return;
      }
      let result = '';
      if (mode === 'base64') {
        // Handle UTF-8 strings for Base64 correctly
        if (action === 'encode') {
           result = btoa(unescape(encodeURIComponent(input)));
        } else {
           result = decodeURIComponent(escape(atob(input)));
        }
      } else {
        if (action === 'encode') {
          result = encodeURIComponent(input);
        } else {
          result = decodeURIComponent(input);
        }
      }
      setOutput(result);
    } catch (e) {
      setOutput('转换错误: 输入格式不正确');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4">
        <TextArea 
          label="输入内容" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
        />
        
        <div className="flex gap-4 justify-center">
          <Button onClick={() => process('encode')}>↓ 编码 (Encode)</Button>
          <Button variant="secondary" onClick={() => process('decode')}>↑ 解码 (Decode)</Button>
        </div>

        <TextArea 
          label="输出结果" 
          readOnly 
          copyable
          value={output}
          rows={5}
        />
      </div>
    </div>
  );
};