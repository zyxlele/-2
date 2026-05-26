/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ParaphraseItem } from '../types';
import { Plus, Search, HelpCircle, Trash2, BookOpen, AlertCircle } from 'lucide-react';

interface ParaphraseRegistryProps {
  paraphrases: ParaphraseItem[];
  onAddParaphrase: (item: Omit<ParaphraseItem, 'id'>) => void;
  onDeleteParaphrase: (id: string) => void;
}

const PRE_POPULATED_PARAPHRASES: ParaphraseItem[] = [
  {
    id: "pre-1",
    date: "2026-05-26",
    original: "be aware of / recognize",
    paraphrase: "perceive / distinguish / discern",
    category: "reading",
    source: "C20-Test3-Passage3"
  },
  {
    id: "pre-2",
    date: "2026-05-26",
    original: "robot / machine",
    paraphrase: "autonomous agents / mechanized units",
    category: "reading",
    source: "C20-Test3-Passage3"
  },
  {
    id: "pre-3",
    date: "2026-05-27",
    original: "vital part",
    paraphrase: "pivotal element / indispensable core",
    category: "writing",
    source: "C15-Test1-Task1"
  },
  {
    id: "pre-4",
    date: "2026-05-28",
    original: "protect the environment",
    paraphrase: "preserve the ecological balance / mitigate degradation",
    category: "speaking",
    source: "环保法律 P2"
  }
];

export default function ParaphraseRegistry({
  paraphrases,
  onAddParaphrase,
  onDeleteParaphrase,
}: ParaphraseRegistryProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'reading' | 'listening' | 'writing' | 'speaking'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form states
  const [original, setOriginal] = useState('');
  const [paraphraseText, setParaphraseText] = useState('');
  const [category, setCategory] = useState<'reading' | 'listening' | 'writing' | 'speaking' | 'general'>('reading');
  const [source, setSource] = useState('');

  // Handle submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!original.trim() || !paraphraseText.trim()) return;
    
    onAddParaphrase({
      date: new Date().toISOString().split('T')[0],
      original: original.trim(),
      paraphrase: paraphraseText.trim(),
      category,
      source: source.trim() || undefined
    });

    // Reset Form
    setOriginal('');
    setParaphraseText('');
    setCategory('reading');
    setSource('');
    setShowAddForm(false);
  };

  const filteredItems = paraphrases.filter((item) => {
    const matchesTab = activeTab === 'all' || item.category === activeTab;
    const matchesSearch = 
      item.original.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.paraphrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.source && item.source.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-sm text-slate-100 animate-fadeIn" id="paraphrase-registry-wrap">
      {/* Top Title & Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-black text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-400" />
            <span>雅思考点同义替换改写库 (Paraphrase Registry)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            雅思的高分核心是“同义替换 (Paraphrase)”。积累定位词改写是听力和阅读提分的决定性基本功。
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          id="btn-toggle-add-vocab"
          className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-xl text-xs font-bold shadow-sm transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4 text-teal-400" />
          <span>{showAddForm ? '取消录入' : '记笔新替换'}</span>
        </button>
      </div>

      {/* Add Paraphrase Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-4 animate-fadeIn" id="add-paraphrase-form">
          <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-1">录入新的同义替换 pairing</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">原文/题干词/Question</label>
              <input
                type="text"
                required
                placeholder="例如: robot or machine"
                value={original}
                onChange={(e) => setOriginal(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-655 placeholder-slate-600 outline-none rounded-lg px-3 py-2 text-sm focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">替换词/文内词/Passage</label>
              <input
                type="text"
                required
                placeholder="例如: autonomous agents"
                value={paraphraseText}
                onChange={(e) => setParaphraseText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-655 placeholder-slate-600 outline-none rounded-lg px-3 py-2 text-sm focus:border-teal-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">改写发生科目</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 outline-none rounded-lg px-3 py-2 text-sm focus:border-teal-500 cursor-pointer"
              >
                <option value="reading" className="bg-slate-955 text-slate-200">📖 阅读 (Reading)</option>
                <option value="listening" className="bg-slate-955 text-slate-200">👂 听力 (Listening)</option>
                <option value="writing" className="bg-slate-955 text-slate-200">✍️ 写作 (Writing)</option>
                <option value="speaking" className="bg-slate-955 text-slate-200">🗣️ 口语 (Speaking)</option>
                <option value="general" className="bg-slate-955 text-slate-200">💼 综合通用 (General)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">真题出处（如 C16-T2-P3，选填）</label>
              <input
                type="text"
                placeholder="例如: C20-Test3-Passage3"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 outline-none rounded-lg px-3 py-2 text-sm focus:border-teal-505"
              />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-bold cursor-pointer shadow-sm"
            >
              保存至考点库
            </button>
          </div>
        </form>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5 pb-5 border-b border-slate-800">
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 w-full sm:w-auto overflow-x-auto gap-0.5 scrollbar-none">
          {(['all', 'reading', 'listening', 'writing', 'speaking'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab
                  ? 'bg-teal-600/20 text-teal-300 border border-teal-500/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab === 'all' ? '全部改写' : tab === 'reading' ? '阅读' : tab === 'listening' ? '听力' : tab === 'writing' ? '写作' : '口语'}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder="搜索定位词/改写词/真题号"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-205 placeholder-slate-505 placeholder-slate-600 outline-none shadow-sm"
          />
        </div>
      </div>

      {/* Grid of cards */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-10 bg-slate-900/35 border border-dashed border-slate-800 rounded-xl animate-fadeIn" id="empty-paraphrase-state">
          <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-400 text-xs font-bold">暂未发现匹配检索的同义改写记录</p>
          <p className="text-slate-550 text-[11px] mt-1 font-medium">点击右上角“记笔新替换”即可在此持久化备考干货！</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="paraphrase-cards-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800/80 p-4.5 rounded-xl flex items-start justify-between gap-4 hover:border-slate-700/60 transition-colors shadow-sm"
            >
              <div className="space-y-2 flex-grow min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase ${
                    item.category === 'reading' ? 'bg-cyan-950/50 text-cyan-400 border border-cyan-800/40' :
                    item.category === 'listening' ? 'bg-indigo-950/50 text-indigo-400 border border-indigo-800/40' :
                    item.category === 'writing' ? 'bg-amber-950/50 text-amber-400 border border-amber-805/40' :
                    item.category === 'speaking' ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-805/40' :
                    'bg-slate-850 text-slate-400 border border-slate-750'
                  }`}>
                    {item.category === 'reading' ? '阅读' : item.category === 'listening' ? '听力' : item.category === 'writing' ? '写作' : item.category === 'speaking' ? '口语' : '综合'}
                  </span>
                  {item.source && (
                    <span className="text-[10px] text-slate-505 font-bold font-mono truncate max-w-[150px]">
                      @{item.source}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {/* Question Original */}
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest block mb-1">题干/Question 词原形</span>
                    <span className="text-slate-200 font-mono font-bold line-clamp-2">{item.original}</span>
                  </div>

                  {/* Reformulated Paraphrase */}
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                    <span className="text-[9px] text-teal-400/80 uppercase font-black tracking-widest block mb-1 font-bold">文章/Passage 同义替换</span>
                    <span className="text-teal-300 font-mono font-black line-clamp-2">{item.paraphrase}</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => onDeleteParaphrase(item.id)}
                className="p-1 text-slate-600 hover:text-rose-500 rounded transition-colors self-start shrink-0 cursor-pointer"
                title="删除记录"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export { PRE_POPULATED_PARAPHRASES };
