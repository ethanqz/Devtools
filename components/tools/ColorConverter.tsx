import React, { useState, useEffect } from 'react';

export const ColorConverter: React.FC = () => {
  const [color, setColor] = useState('#3b82f6');
  const [rgb, setRgb] = useState('');

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }

  useEffect(() => {
    // Valid Hex check
    if (/^#[0-9A-F]{6}$/i.test(color)) {
      const c = hexToRgb(color);
      if (c) setRgb(`rgb(${c.r}, ${c.g}, ${c.b})`);
    } else {
        setRgb('Invalid Hex');
    }
  }, [color]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full max-w-2xl mx-auto">
      <div 
        className="aspect-square rounded-2xl shadow-2xl flex items-center justify-center border-4 border-slate-700"
        style={{ backgroundColor: /^#[0-9A-F]{6}$/i.test(color) ? color : '#000' }}
      >
        <span className="bg-black/20 backdrop-blur px-4 py-2 rounded text-white font-mono font-bold">
            预览
        </span>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">HEX Color</label>
          <div className="flex gap-2 items-center">
            <span className="text-2xl text-slate-500">#</span>
            <input 
              type="text" 
              maxLength={7}
              value={color.replace('#', '')}
              onChange={(e) => setColor('#' + e.target.value)}
              className="w-full bg-slate-800 border-b-2 border-slate-600 focus:border-blue-500 px-2 py-2 text-2xl font-mono outline-none bg-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">RGB</label>
          <input 
            type="text" 
            readOnly
            value={rgb}
            className="w-full bg-slate-900 border border-slate-700 rounded p-3 font-mono text-slate-300"
          />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">常用颜色</label>
            <div className="flex flex-wrap gap-2">
                {['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'].map(c => (
                    <button 
                        key={c}
                        onClick={() => setColor(c)}
                        className="w-8 h-8 rounded-full border border-slate-600 hover:scale-110 transition-transform"
                        style={{backgroundColor: c}}
                    />
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};