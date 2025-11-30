import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

export const TimestampTool: React.FC = () => {
  const [now, setNow] = useState<number>(Math.floor(Date.now() / 1000));
  const [tsInput, setTsInput] = useState<string>('');
  const [tsResult, setTsResult] = useState<string>('');
  const [dateInput, setDateInput] = useState<string>('');
  const [dateResult, setDateResult] = useState<string>('');
  
  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);

  const convertTsToDate = () => {
    const ts = parseInt(tsInput);
    if (isNaN(ts)) {
      setTsResult('无效的时间戳');
      return;
    }
    // Simple logic: guess if it's seconds or milliseconds based on length
    // Usually seconds are 10 digits, ms are 13.
    const date = new Date(tsInput.length > 11 ? ts : ts * 1000);
    setTsResult(date.toLocaleString());
  };

  const convertDateToTs = () => {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) {
      setDateResult('无效的日期格式');
      return;
    }
    setDateResult(Math.floor(date.getTime() / 1000).toString());
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center">
        <div className="text-slate-400 text-sm mb-1">当前 Unix 时间戳</div>
        <div className="text-4xl font-mono text-blue-400 font-bold tracking-wider">{now}</div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Timestamp -> Date */}
        <div className="space-y-4 bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">时间戳转日期</h3>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="例如: 1678888888" 
              className="flex-1 bg-slate-800 border border-slate-600 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
              value={tsInput}
              onChange={(e) => setTsInput(e.target.value)}
            />
            <Button size="sm" onClick={convertTsToDate}>转换</Button>
          </div>
          <div className="p-3 bg-slate-800 rounded border border-slate-700 min-h-[46px] flex items-center text-sm">
             <span className="text-slate-200">{tsResult}</span>
          </div>
        </div>

        {/* Date -> Timestamp */}
        <div className="space-y-4 bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">日期转时间戳</h3>
          <div className="flex gap-2">
            <input 
              type="datetime-local" 
              className="flex-1 bg-slate-800 border border-slate-600 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none text-slate-200"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
            />
            <Button size="sm" onClick={convertDateToTs}>转换</Button>
          </div>
          <div className="p-3 bg-slate-800 rounded border border-slate-700 min-h-[46px] flex items-center text-sm">
             <span className="text-slate-200">{dateResult}</span>
          </div>
        </div>
      </div>
    </div>
  );
};