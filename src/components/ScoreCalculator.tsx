/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MockExamRecord } from '../types';
import { Calculator, Plus, Eye, BarChart2, Star, Trash2, TrendingUp, Sparkles } from 'lucide-react';

interface ScoreCalculatorProps {
  records: MockExamRecord[];
  onAddRecord: (record: Omit<MockExamRecord, 'id'>) => void;
  onDeleteRecord: (id: string) => void;
}

// Pre-populated reports
export const INITIAL_RECORDS: MockExamRecord[] = [
  {
    id: "rec-1",
    date: "2026-05-31",
    title: "第一阶段：5.31 半量模考",
    listening: 6.5,
    reading: 6.5,
    writing: 5.5,
    speaking: 6.0,
    overall: 6.0,
    notes: "首次测试，时间稍显紧张，写作结构要继续扩充。"
  },
  {
    id: "rec-2",
    date: "2026-06-07",
    title: "第二阶段：6.07 完整真题自测 (C19-T1)",
    listening: 7.0,
    reading: 7.0,
    writing: 6.0,
    speaking: 6.0,
    overall: 6.5,
    notes: "听力填空反应速度上升，写作逻辑衔接连贯。"
  },
  {
    id: "rec-3",
    date: "2026-06-14",
    title: "第三阶段：6.14 模拟大考 (C18-T3)",
    listening: 7.5,
    reading: 7.0,
    writing: 6.0,
    speaking: 6.5,
    overall: 7.0,
    notes: "听力单选突破，口语 Part 2 卡壳明显减少，流畅度提高。"
  }
];

// Conversions for 40-question section to 1-9 bands (IELTS Academic)
const getBandFromCorrectAnswers = (correct: number, module: 'reading' | 'listening'): number => {
  if (correct >= 39) return 9.0;
  if (correct >= 37) return 8.5;
  if (correct >= 35) return 8.0;
  if (correct >= 32) return 7.5;
  if (correct >= 30) return 7.0;
  if (correct >= 27) return 6.5;
  if (correct >= 23) return 6.0;
  if (correct >= 19) return 5.5;
  if (correct >= 15) return 5.0;
  if (correct >= 13) return 4.5;
  if (correct >= 10) return 4.0;
  return 3.5;
};

// Precise IELTS overall brand rounding rules:
const calculateIeltsOverall = (l: number, r: number, w: number, s: number): number => {
  const avg = (l + r + w + s) / 4;
  const decimal = avg - Math.floor(avg);
  
  if (decimal < 0.25) {
    return Math.floor(avg);
  } else if (decimal < 0.75) {
    return Math.floor(avg) + 0.5;
  } else {
    return Math.floor(avg) + 1.0;
  }
};

export default function ScoreCalculator({
  records,
  onAddRecord,
  onDeleteRecord,
}: ScoreCalculatorProps) {
  // Calculator Interactive state
  const [calcLCorrect, setCalcLCorrect] = useState<number>(27);
  const [calcRCorrect, setCalcRCorrect] = useState<number>(30);
  const [calcWScore, setCalcWScore] = useState<number>(6.0);
  const [calcSScore, setCalcSScore] = useState<number>(6.0);

  // Form record state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newL, setNewL] = useState<number>(7.0);
  const [newR, setNewR] = useState<number>(7.0);
  const [newW, setNewW] = useState<number>(6.0);
  const [newS, setNewS] = useState<number>(6.0);
  const [newNotes, setNewNotes] = useState('');

  // Derived scores for calculator
  const calcLBand = getBandFromCorrectAnswers(calcLCorrect, 'listening');
  const calcRBand = getBandFromCorrectAnswers(calcRCorrect, 'reading');
  const calcOverall = calculateIeltsOverall(calcLBand, calcRBand, calcWScore, calcSScore);

  // Handle save report
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const computedOverall = calculateIeltsOverall(newL, newR, newW, newS);

    onAddRecord({
      date: new Date().toISOString().split('T')[0],
      title: newTitle.trim(),
      listening: newL,
      reading: newR,
      writing: newW,
      speaking: newS,
      overall: computedOverall,
      notes: newNotes.trim() || undefined
    });

    setNewTitle('');
    setNewNotes('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn" id="score-calculator-container">
      {/* 2-Column layout: Instant calculator & Progress Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Instant IELTS Estimator */}
        <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl shadow-sm text-slate-200">
          <div className="flex items-center gap-2.5 mb-4 pb-4 border-b border-slate-800">
            <Calculator className="w-5 h-5 text-teal-400 animate-pulse" />
            <h3 className="font-black text-slate-100 text-sm">雅思总分与答题数瞬间换算器</h3>
          </div>

          <div className="space-y-4">
            {/* Listening count to band */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-bold">听力答对题数 (Listening)</span>
                <span className="text-teal-400 font-black font-mono">{calcLCorrect} 题 → Band {calcLBand}</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={calcLCorrect}
                onChange={(e) => setCalcLCorrect(parseInt(e.target.value))}
                className="w-full accent-teal-600 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-550 font-semibold font-mono mt-0.5">
                <span>0题</span>
                <span>15题 (5.0)</span>
                <span>23题 (6.0)</span>
                <span>30题 (7.0)</span>
                <span>32题 (7.5)</span>
                <span>40题 (9.0)</span>
              </div>
            </div>

            {/* Reading count to band */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-bold">学术类阅读答对题数 (Reading)</span>
                <span className="text-teal-400 font-black font-mono">{calcRCorrect} 题 → Band {calcRBand}</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                 value={calcRCorrect}
                onChange={(e) => setCalcRCorrect(parseInt(e.target.value))}
                className="w-full accent-teal-600 bg-slate-955 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-550 font-semibold font-mono mt-0.5">
                <span>0题</span>
                <span>15题 (5.0)</span>
                <span>23题 (6.0)</span>
                <span>30题 (7.0)</span>
                <span>35题 (8.0)</span>
                <span>40题 (9.0)</span>
              </div>
            </div>

            {/* Writing scale */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-bold">写作自估分 (Writing)</span>
                <span className="text-amber-400 font-black font-mono">Band {calcWScore}</span>
              </div>
              <input
                type="range"
                min="3.0"
                max="9.0"
                step="0.5"
                value={calcWScore}
                onChange={(e) => setCalcWScore(parseFloat(e.target.value))}
                className="w-full accent-teal-600 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Speaking scale */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-bold">口语自估分 (Speaking)</span>
                <span className="text-emerald-400 font-black font-mono">Band {calcSScore}</span>
              </div>
              <input
                type="range"
                min="3.0"
                max="9.0"
                step="0.5"
                value={calcSScore}
                onChange={(e) => setCalcSScore(parseFloat(e.target.value))}
                className="w-full accent-teal-600 bg-slate-955 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Computed Result Box */}
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between text-slate-205 shadow-inner">
              <div>
                <span className="text-[10px] text-slate-450 uppercase font-black tracking-widest block font-mono">ESTIMATED OVERALL BRAND</span>
                <span className="text-xs text-slate-400 block mt-0.5 font-bold font-sans">
                  算术均值分: {((calcLBand + calcRBand + calcWScore + calcSScore) / 4).toFixed(3)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black text-teal-400 font-mono">{calcOverall}</span>
                <span className="text-xs text-slate-400 ml-1 font-bold">分 (Bands)</span>
              </div>
            </div>
          </div>
        </div>

        {/* SVG Progress trend score chart */}
        <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl shadow-sm text-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-teal-400" />
              <h3 className="font-black text-slate-100 text-sm">阶段全模自测分数趋势曲线</h3>
            </div>
            <p className="text-xs text-slate-400 leading-normal mb-4 font-semibold">
              以下曲线绘制了你在 32 天冲刺特训不同阶段大测的 Overall Band 演变。推荐冲刺目标：7.5。
            </p>
          </div>

          {records.length < 2 ? (
            <div className="flex-grow flex flex-col items-center justify-center py-6 text-slate-500 text-xs text-center font-bold">
              <p>需要登记至少 2 条模考记录以生成折化趋势图</p>
            </div>
          ) : (
            <div className="w-full h-44 bg-slate-950 rounded-xl p-3 border border-slate-850 relative flex items-end shadow-inner">
              {/* Simple Custom SVG Sparkline */}
              <svg className="w-full h-full" viewBox="0 0 400 130" preserveAspectRatio="none">
                {/* Horizontal reference Lines */}
                <line x1="0" y1="20" x2="400" y2="20" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" /> {/* 7.5 target */}
                <line x1="0" y1="45" x2="400" y2="45" stroke="#14b8a6" strokeWidth="1" strokeDasharray="2,2" opacity="0.3" /> {/* 7.0 target */}
                <line x1="0" y1="85" x2="400" y2="85" stroke="#64748b" strokeWidth="1" strokeDasharray="1,2" opacity="0.2" /> {/* 5.0 */}

                {/* Grid text labels */}
                <text x="350" y="16" fill="#10b981" fontSize="8" className="font-mono font-black font-bold">Target 7.5</text>
                <text x="5" y="42" fill="#2dd4bf" fontSize="8" className="font-mono font-bold">Band 7.0</text>
                <text x="5" y="82" fill="#94a3b8" fontSize="8" className="font-mono font-bold">Band 5.0</text>

                {/* Score lines */}
                {(() => {
                  const padding = 50;
                  const step = (400 - padding * 2) / Math.max(1, records.length - 1);
                  const maxBand = 9.0;
                  const minBand = 4.0;
                  
                  // Map band score to SVG Y coordinates
                  const getPercentY = (band: number) => {
                    return 110 - ((band - minBand) / (maxBand - minBand)) * 95;
                  };

                  const points = records.map((rec, idx) => {
                    const x = padding + idx * step;
                    const y = getPercentY(rec.overall);
                    return { x, y, overall: rec.overall, label: rec.date.substring(5) };
                  });

                  const dPath = points.reduce((acc, p, idx) => {
                    return acc + (idx === 0 ? `M ${p.x} ${p.y}` : ` L ${p.x} ${p.y}`);
                  }, "");

                  return (
                    <g>
                      {/* Connection path line */}
                      <path d={dPath} fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />

                      {/* Score Dots */}
                      {points.map((p, i) => (
                        <g key={i}>
                          <circle cx={p.x} cy={p.y} r="5" fill="#2dd4bf" stroke="#0d9488" strokeWidth="2" />
                          {/* Value Bubble text */}
                          <text x={p.x} y={p.y - 10} fill="#2dd4bf" fontSize="9" fontWeight="bold" textAnchor="middle" className="font-mono font-black font-bold">
                            {p.overall}
                          </text>
                          {/* Date text underneath */}
                          <text x={p.x} y="125" fill="#94a3b8" fontSize="8" textAnchor="middle" className="font-mono font-bold">
                            {p.label}
                          </text>
                        </g>
                      ))}
                    </g>
                  );
                })()}
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Historical Logs and Log Input Entry */}
      <div className="bg-[#111827] border border-slate-800 p-6 rounded-2xl shadow-sm text-slate-100">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-teal-400" />
            <h3 className="font-black text-slate-100 text-sm">阶段性大考与全模考成绩单</h3>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            id="btn-toggle-score-form"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-855 text-slate-205 text-slate-300 rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-teal-400" />
            <span>{showAddForm ? '取消' : '登记新成绩'}</span>
          </button>
        </div>

        {/* Create Score Record Form */}
        {showAddForm && (
          <form onSubmit={handleAddSubmit} className="mb-6 p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-4 animate-fadeIn" id="add-score-form">
            <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest">记录我的雅思正考或全真自测模分</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-400 font-bold mb-1">测试系列名称（例如：6.15 全真模考二期）</label>
                <input
                  type="text"
                  required
                  placeholder="如：6.14 第三阶段自测真题 (C18-T3)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs text-slate-400 font-bold mb-1">听力 (Listening)</label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="9"
                  required
                  value={newL}
                  onChange={(e) => setNewL(parseFloat(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 font-bold mb-1">阅读 (Reading)</label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="9"
                  required
                  value={newR}
                  onChange={(e) => setNewR(parseFloat(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 font-bold mb-1">写作 (Writing)</label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="9"
                  required
                  value={newW}
                  onChange={(e) => setNewW(parseFloat(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 font-bold mb-1">口语 (Speaking)</label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="9"
                  required
                  value={newS}
                  onChange={(e) => setNewS(parseFloat(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 font-bold mb-1">此番考后优劣复盘备注描述</label>
              <textarea
                placeholder="在此记下听力S4需要抓单词拼写、阅读对匹配题目敏感度、写作耗时分配等干货总结..."
                rows={2}
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                className="w-full bg-slate-955 bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3.5 py-2 text-xs text-slate-200 outline-none resize-none"
              ></textarea>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-bold cursor-pointer"
              >
                保存大考成绩
              </button>
            </div>
          </form>
        )}

        {/* History Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-850" id="score-table-scroll-container">
          <table className="w-full text-left text-slate-300 text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-850 text-slate-400 font-black bg-slate-950">
                <th className="py-3 px-4 font-bold">测试日期</th>
                <th className="py-3 px-4 font-bold">测试系列批次</th>
                <th className="py-3 px-2 text-center font-bold">听 L</th>
                <th className="py-3 px-2 text-center font-bold">阅 R</th>
                <th className="py-3 px-2 text-center font-bold">写 W</th>
                <th className="py-3 px-2 text-center font-bold">口 S</th>
                <th className="py-3 px-4 text-center font-bold">折合总分 Overall</th>
                <th className="py-3 px-4 font-bold">分项优缺复盘手札</th>
                <th className="py-3 px-4 text-center font-bold">管理</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr key={rec.id} className="border-b border-slate-855 border-slate-800/50 hover:bg-slate-850/30 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-400 font-bold">{rec.date}</td>
                  <td className="py-3 px-4 font-black text-slate-100">{rec.title}</td>
                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-200">{rec.listening}</td>
                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-200">{rec.reading}</td>
                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-200">{rec.writing}</td>
                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-200">{rec.speaking}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="bg-teal-950/45 border border-teal-800/60 px-2.5 py-0.5 rounded-full text-xs font-black text-teal-400 font-mono shadow-sm">
                      {rec.overall}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-400 font-medium max-w-[200px] truncate" title={rec.notes}>
                    {rec.notes || '--'}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onDeleteRecord(rec.id)}
                      className="p-1 text-slate-500 hover:text-rose-500 rounded transition cursor-pointer"
                      title="删除记录"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
export { getBandFromCorrectAnswers, calculateIeltsOverall };
