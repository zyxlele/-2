/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { EssayDraft } from '../types';
import { Edit3, CheckCircle, FileText, Sparkles, BookOpen, AlertCircle, Save } from 'lucide-react';

interface EssayDraftBoxProps {
  currentDayWritingTaskTitle: string;
  onSaveDraft: (draft: Omit<EssayDraft, 'id' | 'lastEdited'>) => void;
  drafts: EssayDraft[];
}

const IELTS_TEMPLATES = [
  {
    type: "Task 1: 图表描述高分架构 (The Overview)",
    content: "The line graph / bar chart / table illustrates the differences in... according to... \n\nOverall, it is clear that... was significantly higher than..., whereas... experienced the opposite trend. \n\nIn detail, standard figures started at... in [year], before climbing steadily to reach a peak of... by [year]..."
  },
  {
    type: "Task 2: 利弊探讨万能模板 (Pros & Cons)",
    content: "These days, a growing number of individuals opt to... This essay will examine whether the benefits of this trend outweigh its drawbacks.\n\nOn the one hand, there are clear merits to... Perhaps the primary advantage is that... \n\nOn the other hand, certain disadvantages cannot be overlooked. For instance, ...\n\nTo conclude, although there are minor drawbacks associated with..., I am of the opinion that the benefits of ... are far more significant."
  },
  {
    type: "Task 2: 同意与否经典表达 (Agree/Disagree)",
    content: "It is often argued that... While there are some valid points in favor of such measures, I strongly believe that... \n\nFirstly, there are several reasons why... \n\nSecondly, another point to consider is that... \n\nIn conclusion, although some people support the view that..., I remain convinced that..."
  }
];

export default function EssayDraftBox({
  currentDayWritingTaskTitle,
  onSaveDraft,
  drafts,
}: EssayDraftBoxProps) {
  // Select active draft based on current active day's task title
  const [selectedTask, setSelectedTask] = useState(currentDayWritingTaskTitle || "C7-Test1-Task2");
  const [draftText, setDraftText] = useState('');
  const [activeTab, setActiveTab] = useState<'write' | 'templates'>('write');

  // Load existing draft if exists
  useEffect(() => {
    setSelectedTask(currentDayWritingTaskTitle || "C7-Test1-Task2");
  }, [currentDayWritingTaskTitle]);

  useEffect(() => {
    const existing = drafts.find(d => d.taskTitle === selectedTask);
    if (existing) {
      setDraftText(existing.draftText);
    } else {
      setDraftText('');
    }
  }, [selectedTask, drafts]);

  // Count words helper
  const getWordCount = (text: string) => {
    const clean = text.trim().replace(/\s+/g, ' ');
    if (clean === '') return 0;
    return clean.split(' ').length;
  };

  const wordCount = getWordCount(draftText);
  const isTask2 = selectedTask.toLowerCase().includes('task2') || selectedTask.toLowerCase().includes('task 2') || selectedTask.toLowerCase().includes('0455') || selectedTask.toLowerCase().includes('0389') || selectedTask.toLowerCase().includes('0101') || selectedTask.toLowerCase().includes('0129') || selectedTask.toLowerCase().includes('0313') || selectedTask.toLowerCase().includes('0083');
  const targetWords = isTask2 ? 250 : 150;
  const targetPercent = Math.min(100, Math.round((wordCount / targetWords) * 100));

  // Handle save
  const handleSave = () => {
    onSaveDraft({
      taskTitle: selectedTask,
      draftText: draftText,
      wordCount: wordCount
    });
  };

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-sm text-slate-100 animate-fadeIn" id="draft-box-wrapper">
      {/* Draft top menu */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-5 border-b border-slate-800/80">
        <div>
          <h2 className="text-base font-black text-slate-100 flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-teal-400 animate-pulse" />
            <span>雅思高能写作拟作仿真沙盒 (Sandbox)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            雅思大/小作文要求严谨逻辑与充足词数。你可以在此手拟写作，并快速引入高分连贯性连接范式。
          </p>
        </div>

        {/* Action Toggle Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 gap-0.5">
          <button
            onClick={() => setActiveTab('write')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold select-none transition-all cursor-pointer ${
              activeTab === 'write' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            作答工作区
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold select-none transition-all cursor-pointer ${
              activeTab === 'templates' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            高标万能句式库
          </button>
        </div>
      </div>

      {activeTab === 'templates' ? (
        <div className="space-y-4 font-sans animate-fadeIn" id="templates-list-box">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>雅思考官推荐连接性框架（点击一键导入首段/第二段段落骨架）：</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {IELTS_TEMPLATES.map((tpl, i) => (
              <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between shadow-sm">
                <div>
                  <h4 className="text-xs font-black text-teal-400 flex items-center gap-1.5 mb-2.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{tpl.type}</span>
                  </h4>
                  <pre className="text-[11px] text-slate-350 font-mono whitespace-pre-wrap leading-relaxed h-48 overflow-y-auto pr-1 scrollbar-thin">
                    {tpl.content}
                  </pre>
                </div>
                <button
                  onClick={() => {
                    setDraftText(prev => prev + (prev ? '\n\n' : '') + tpl.content);
                    setActiveTab('write');
                  }}
                  className="w-full mt-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-teal-300 border border-slate-800/80 text-xs font-bold rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  一键拼接至答案下方
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 animate-fadeIn" id="writable-draft-sandbox">
          {/* Active target selection row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400">选择写作真题:</span>
              <select
                value={selectedTask}
                onChange={(e) => setSelectedTask(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 rounded-lg px-3 py-1.5 outline-none max-w-[280px] cursor-pointer focus:border-teal-500"
              >
                <option value={currentDayWritingTaskTitle}>{currentDayWritingTaskTitle} (当前日程科目)</option>
                {drafts.map(d => d.taskTitle !== currentDayWritingTaskTitle && (
                  <option key={d.taskTitle} value={d.taskTitle}>{d.taskTitle}</option>
                ))}
                <option value="C7-Test1-Task2">C7-Test1-Task2 (Argumentative)</option>
                <option value="C15-Test1-Task1">C15-Test1-Task1 (Academic Chart)</option>
                <option value="C20-Test3-Task2">C20-Test3-Task2 (Discussion Essay)</option>
              </select>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              {/* Word Count limits */}
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 font-semibold">类型:</span>
                <span className="text-teal-400 bg-teal-950/30 border border-teal-900/30 px-2 py-0.5 rounded text-[10px] font-bold">
                  {isTask2 ? 'Task 2 (大作文结构)' : 'Task 1 (小作文结构)'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 font-semibold">标准大纲字数:</span>
                <span className="text-amber-400 font-black">{targetWords} 字</span>
              </div>
            </div>
          </div>

          {/* Typing Area */}
          <div className="relative">
            <textarea
              className="w-full bg-slate-950 border border-slate-850 focus:border-teal-500 rounded-xl p-4 text-sm text-slate-200 placeholder-slate-650 outline-none leading-relaxed font-sans min-h-[220px] shadow-inner"
              placeholder="请在此处英文纯文本拟写作文草稿... 本沙盒将为您实时智能统计英文字数比例与核心动作达标。"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
            ></textarea>

            {/* Float visual checklist target */}
            <div className="absolute right-3 bottom-3 flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className={`px-2 py-1 rounded flex items-center gap-1 font-bold ${
                wordCount >= targetWords
                  ? 'bg-emerald-950/40 text-emerald-350 border border-emerald-900/30'
                  : 'bg-amber-950/40 text-amber-350 border border-amber-900/30'
              }`}>
                {wordCount >= targetWords ? (
                  <CheckCircle className="w-3.5 h-3.5 fill-emerald-500/10 text-emerald-400" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                )}
                <span>{wordCount} / {targetWords} 词</span>
              </span>
              <button
                onClick={handleSave}
                className="flex items-center gap-1 px-3 py-1 bg-teal-600 hover:bg-teal-500 text-white rounded font-bold cursor-pointer transition-all shadow-sm"
              >
                <Save className="w-3.5 h-3.5" />
                <span>保存此大纲</span>
              </button>
            </div>
          </div>

          {/* Dynamic Progress indicator */}
          <div className="w-full bg-slate-900 p-3 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-305 shadow-sm">
            <div className="flex-grow pr-4">
              <div className="flex justify-between font-mono mb-1 text-[10px] text-slate-400 font-semibold">
                <span>英文字数达标比例</span>
                <span>{targetPercent}%</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    wordCount >= targetWords ? 'bg-teal-500' : 'bg-slate-700'
                  }`}
                  style={{ width: `${targetPercent}%` }}
                ></div>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-1.5 text-[11px] bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 shadow-sm font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-slate-300">
                {wordCount === 0 ? '手打输入，完成后点击“保存此大纲”可同步备考大纲。' :
                 wordCount < targetWords ? `字数尚未满足雅思基础，请继续拟写 ${targetWords - wordCount} 词达到完篇水平。` :
                 '达标！字线已超过雅思要求基数。请仔细检查段内逻辑和连接词多样性！'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
