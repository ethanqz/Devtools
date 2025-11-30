import React, { useState, useMemo } from 'react';
import { CATEGORIES, TOOLS } from './constants';
import { ToolCategory, ToolItem } from './types';

// Import Tool Components
import { JsonFormatter } from './components/tools/JsonFormatter';
import { StringConverter } from './components/tools/StringConverters';
import { TimestampTool } from './components/tools/TimestampTool';
import { WordCount } from './components/tools/WordCount';
import { HashCalc } from './components/tools/HashCalc';
import { ColorConverter } from './components/tools/ColorConverter';
import { TextArea } from './components/ui/TextArea';

// --- Icons (Simple SVG inline for zero dependency) ---
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const HomeIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
);
const BackIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
);

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>(ToolCategory.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);

  // Filter Logic
  const filteredTools = useMemo(() => {
    return TOOLS.filter(tool => {
      const matchesCategory = activeCategory === ToolCategory.ALL || tool.category === activeCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Tool Renderer Factory
  const renderTool = (toolId: string) => {
    switch (toolId) {
      case 'json-format': return <JsonFormatter />;
      case 'base64': return <StringConverter mode="base64" />;
      case 'url-encode': return <StringConverter mode="url" />;
      case 'timestamp': return <TimestampTool />;
      case 'word-count': return <WordCount />;
      case 'hash-gen': return <HashCalc />;
      case 'color-convert': return <ColorConverter />;
      case 'text-diff': return (
        <div className="space-y-4">
             <TextArea placeholder="输入文本..." onChange={(e) => {
                 const val = e.target.value;
                 // Dummy implementation for demo, since complex logic isn't the focus of this file structure
                 // Ideally this would be its own component like StringConverter
             }} />
             <div className="text-slate-500 text-center">通用文本转换功能正在开发中... 请尝试 Base64 或 JSON 工具。</div>
        </div>
      );
      default: return <div className="text-center text-slate-500 py-20">工具加载中或暂未实现...</div>;
    }
  };

  const selectedTool = TOOLS.find(t => t.id === selectedToolId);

  return (
    <div className="flex h-screen overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-darker border-r border-slate-800 hidden md:flex flex-col z-20">
        <div className="p-6 border-b border-slate-800 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/30">
                DB
            </div>
            <span className="text-xl font-bold tracking-tight text-white">DevBox</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">分类</div>
            {CATEGORIES.map(cat => (
                <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setSelectedToolId(null); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        activeCategory === cat.id && !selectedToolId
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                    }`}
                >
                    <span className="text-lg">{cat.icon}</span>
                    {cat.name}
                </button>
            ))}
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
            &copy; 2024 DevBox Local
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-dark min-w-0 relative">
        
        {/* Top Bar */}
        <header className="h-16 border-b border-slate-800 bg-dark/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
            <div className="flex items-center gap-4 flex-1">
                {/* Mobile Menu / Back Button */}
                {selectedToolId && (
                     <button 
                        onClick={() => setSelectedToolId(null)}
                        className="md:hidden p-2 text-slate-400 hover:text-white"
                     >
                        <BackIcon />
                     </button>
                )}
                
                {/* Search */}
                <div className="relative w-full max-w-md group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                        <SearchIcon />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-full leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm transition-all"
                        placeholder="搜索工具 (例如: JSON, Base64...)"
                        value={searchQuery}
                        onChange={(e) => { setSearchQuery(e.target.value); if(selectedToolId) setSelectedToolId(null); }}
                    />
                </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
               {/* Optional Header Actions */}
               <div className="text-sm text-slate-500">v1.0.0</div>
            </div>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
            
            {/* View: Tool Detail */}
            {selectedToolId && selectedTool ? (
                <div className="max-w-6xl mx-auto animate-fadeIn">
                    <div className="mb-8">
                        <button 
                            onClick={() => setSelectedToolId(null)} 
                            className="text-sm text-slate-500 hover:text-blue-400 flex items-center gap-1 mb-4 transition-colors"
                        >
                            <BackIcon /> 返回列表
                        </button>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-2xl border border-slate-700">
                                {selectedTool.icon}
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">{selectedTool.name}</h1>
                                <p className="text-slate-400">{selectedTool.description}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-card rounded-2xl border border-slate-800 p-6 md:p-8 shadow-xl min-h-[500px]">
                        {renderTool(selectedToolId)}
                    </div>
                </div>
            ) : (
                /* View: Dashboard / Grid */
                <div className="max-w-7xl mx-auto">
                    {!searchQuery && (
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold text-white mb-2">欢迎使用 DevBox</h2>
                            <p className="text-slate-400">选择左侧分类或直接搜索您需要的工具。</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredTools.map(tool => (
                            <div 
                                key={tool.id}
                                onClick={() => setSelectedToolId(tool.id)}
                                className="group bg-card hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/10 flex flex-col"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-xl border border-slate-700 group-hover:scale-110 transition-transform">
                                        {tool.icon}
                                    </div>
                                    <span className="text-xs font-medium px-2 py-1 rounded bg-slate-900 text-slate-500 border border-slate-700">
                                        {CATEGORIES.find(c => c.id === tool.category)?.name}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-slate-200 mb-2 group-hover:text-blue-400 transition-colors">
                                    {tool.name}
                                </h3>
                                <p className="text-sm text-slate-500 line-clamp-2">
                                    {tool.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {filteredTools.length === 0 && (
                        <div className="text-center py-20">
                            <div className="text-4xl mb-4">🛸</div>
                            <h3 className="text-xl text-slate-300 font-medium">未找到相关工具</h3>
                            <p className="text-slate-500 mt-2">尝试更换关键词搜索</p>
                        </div>
                    )}
                </div>
            )}
        </div>
      </main>
    </div>
  );
};

export default App;