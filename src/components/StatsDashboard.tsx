/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DayPlan } from '../types';
import { 
  Flame, BookOpen, Headphones, PenTool, 
  MessageSquare, Calendar, Award, CheckSquare, BarChart, BarChart3, TrendingUp
} from 'lucide-react';

interface StatsDashboardProps {
  schedule: DayPlan[];
}

export default function StatsDashboard({ schedule }: StatsDashboardProps) {
  // Calculations
  const totalDays = schedule.length;
  const currentDayIndex = schedule.findIndex(day => day.dateString === "2026-05-26");
  const passedDays = currentDayIndex >= 0 ? currentDayIndex + 1 : 1;
  const daysRemaining = Math.max(0, totalDays - passedDays);

  // Task statistics
  let totalTasksCount = 0;
  let completedTasksCount = 0;
  let readingTotal = 0, readingComp = 0;
  let listeningTotal = 0, listeningComp = 0;
  let writingTotal = 0, writingComp = 0;
  let speakingTotal = 0, speakingComp = 0;
  let reviewTotal = 0, reviewComp = 0;

  schedule.forEach((day) => {
    day.tasks.forEach((task) => {
      totalTasksCount++;
      if (task.completed) {
        completedTasksCount++;
      }

      const cat = task.category;
      if (cat === 'reading') {
        readingTotal++;
        if (task.completed) readingComp++;
      } else if (cat === 'listening') {
        listeningTotal++;
        if (task.completed) listeningComp++;
      } else if (cat === 'writing') {
        writingTotal++;
        if (task.completed) writingComp++;
      } else if (cat === 'speaking') {
        speakingTotal++;
        if (task.completed) speakingComp++;
      } else if (cat === 'review' || cat === 'mock') {
        reviewTotal++;
        if (task.completed) reviewComp++;
      }
    });
  });

  const overallProgress = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  // Calculate Streak
  let streak = 0;
  let maxStreak = 0;
  
  // Sort schedule by date
  const sortedSchedule = [...schedule].sort((a, b) => a.dateString.localeCompare(b.dateString));
  
  for (const day of sortedSchedule) {
    const isDayFullyCompleted = day.tasks.length > 0 && day.tasks.every(t => t.completed);
    if (isDayFullyCompleted) {
      streak++;
      if (streak > maxStreak) {
        maxStreak = streak;
      }
    } else {
      if (day.dateString <= "2026-05-26") {
        streak = 0; // reset for active streak up to today
      }
    }
  }

  // Calculate current active streak
  let activeStreak = 0;
  for (let i = sortedSchedule.length - 1; i >= 0; i--) {
    const day = sortedSchedule[i];
    const isDayFullyCompleted = day.tasks.length > 0 && day.tasks.every(t => t.completed);
    if (day.dateString <= "2026-05-26") {
      if (isDayFullyCompleted) {
        activeStreak++;
      } else if (activeStreak > 0) {
        break; // break immediately
      }
    }
  }

  // Percentages for categories
  const rPercent = readingTotal > 0 ? Math.round((readingComp / readingTotal) * 100) : 0;
  const lPercent = listeningTotal > 0 ? Math.round((listeningComp / listeningTotal) * 100) : 0;
  const wPercent = writingTotal > 0 ? Math.round((writingComp / writingTotal) * 100) : 0;
  const sPercent = speakingTotal > 0 ? Math.round((speakingComp / speakingTotal) * 100) : 0;
  const revPercent = reviewTotal > 0 ? Math.round((reviewComp / reviewTotal) * 100) : 0;

  return (
    <div className="space-y-6" id="stats-dashboard-cohesive-container">
      {/* Upper Cards Metric Row with beautiful ocean/slate theme */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5" id="stats-summary-cards">
        
        {/* Card 1: Study Schedule Progress */}
        <div className="bg-[#1e293b] border border-slate-700/50 p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden shadow-md text-slate-100">
          <div className="absolute right-[-15px] top-[-15px] w-20 h-20 bg-teal-500/10 rounded-full blur-xl"></div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-mono font-black tracking-widest text-teal-400">备考阶段日程</span>
              <div className="p-2 bg-slate-800 text-teal-400 rounded-lg">
                <Calendar className="w-4.5 h-4.5" />
              </div>
            </div>
            <h3 className="text-2.5xl font-black text-slate-100 font-sans tracking-tight">
              第 1 / 32 <span className="text-xs font-semibold text-slate-400 tracking-normal ml-0.5">天特训阶段</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1.5 font-medium">
              <span>今日：2026年5月26日 (周二首日)</span>
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>剩余天数</span>
            <span className="font-bold text-slate-200 font-mono">{daysRemaining} 天</span>
          </div>
        </div>

        {/* Card 2: Main Task Completion Stats */}
        <div className="bg-[#1e293b] border border-slate-700/50 p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden shadow-md text-slate-100">
          <div className="absolute right-[-15px] top-[-15px] w-20 h-20 bg-indigo-500/10 rounded-full blur-xl"></div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-mono font-black tracking-widest text-indigo-400">总备考通关进度</span>
              <div className="p-2 bg-slate-800 text-indigo-400 rounded-lg">
                <CheckSquare className="w-4.5 h-4.5" />
              </div>
            </div>
            <h3 className="text-2.5xl font-black text-slate-100 font-mono tracking-tight flex items-baseline gap-2">
              <span>{overallProgress}%</span>
              <span className="text-xs font-semibold text-slate-400 font-sans tracking-normal">
                ({completedTasksCount}/{totalTasksCount} 动作)
              </span>
            </h3>
            {/* Smooth bar */}
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-teal-500 via-indigo-500 to-indigo-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>未尽任务</span>
            <span className="font-bold text-teal-400 font-mono text-sm">{totalTasksCount - completedTasksCount} 个</span>
          </div>
        </div>

        {/* Card 3: Continuous Streak Counter */}
        <div className="bg-[#1e293b] border border-slate-700/50 p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden shadow-md text-slate-100">
          <div className="absolute right-[-15px] top-[-15px] w-20 h-20 bg-amber-500/10 rounded-full blur-xl"></div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-mono font-black tracking-widest text-amber-400">高效自律卡律</span>
              <div className="p-2 bg-slate-800 text-amber-400 rounded-lg">
                <Flame className="w-4.5 h-4.5" />
              </div>
            </div>
            <h3 className="text-2.5xl font-black text-slate-100 font-sans tracking-tight">
              {activeStreak} <span className="text-xs font-semibold text-slate-400 tracking-normal">天连续全勤</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-2 font-medium">
              每日所有任务全部打勾即为“全勤通关天”
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>最大历史全勤</span>
            <span className="font-bold text-amber-400 font-mono">{maxStreak} 天</span>
          </div>
        </div>

      </div>

      {/* NEW BAR CHART GRID SECTION: Custom Responsive visual charts, not only black & purple */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5" id="stats-charts-grid">
        
        {/* Left Side: Horizontal Bar Charts for Category Progress */}
        <div className="lg:col-span-7 bg-[#111827] border border-slate-800 p-5 rounded-2xl shadow-sm text-slate-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <BarChart className="w-4.5 h-4.5 text-teal-400" />
              <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider font-sans">
                各科目备考进度直观对比 (百分比柱状图)
              </h4>
            </div>
            <span className="text-[10px] text-slate-500 font-mono font-semibold">
              TASK COMPLETION %
            </span>
          </div>

          <div className="space-y-4 pt-1">
            
            {/* Reading Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-455 bg-cyan-500 block"></span>
                  📖 阅读特写 (Reading)
                </span>
                <span className="font-bold text-cyan-400 font-mono">
                  {rPercent}% <span className="text-[10px] text-slate-500 font-normal">({readingComp}/{readingTotal})</span>
                </span>
              </div>
              <div className="w-full bg-slate-800 h-4 rounded-lg overflow-hidden flex items-stretch">
                <div 
                  className="bg-gradient-to-r from-cyan-600 to-cyan-450 h-full rounded-l-lg transition-all duration-500 cursor-pointer hover:brightness-110 flex items-center justify-end pr-2 text-[9px] text-cyan-100 font-mono"
                  style={{ width: `${Math.max(4, rPercent)}%` }}
                >
                  {rPercent >= 10 && `${rPercent}%`}
                </div>
                <div className="flex-grow bg-slate-800"></div>
              </div>
            </div>

            {/* Listening Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-505 bg-indigo-505 bg-indigo-500 block"></span>
                  👂 听力磨耳朵 (Listening)
                </span>
                <span className="font-bold text-indigo-400 font-mono">
                  {lPercent}% <span className="text-[10px] text-slate-500 font-normal">({listeningComp}/{listeningTotal})</span>
                </span>
              </div>
              <div className="w-full bg-slate-800 h-4 rounded-lg overflow-hidden flex items-stretch">
                <div 
                  className="bg-gradient-to-r from-indigo-600 to-indigo-455 h-full rounded-l-lg transition-all duration-500 cursor-pointer hover:brightness-110 flex items-center justify-end pr-2 text-[9px] text-indigo-100 font-mono"
                  style={{ width: `${Math.max(4, lPercent)}%` }}
                >
                  {lPercent >= 10 && `${lPercent}%`}
                </div>
                <div className="flex-grow bg-slate-800"></div>
              </div>
            </div>

            {/* Writing Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block"></span>
                  ✍️ 写作拟作 (Writing)
                </span>
                <span className="font-bold text-amber-400 font-mono">
                  {wPercent}% <span className="text-[10px] text-slate-500 font-normal">({writingComp}/{writingTotal})</span>
                </span>
              </div>
              <div className="w-full bg-slate-800 h-4 rounded-lg overflow-hidden flex items-stretch">
                <div 
                  className="bg-gradient-to-r from-amber-600 to-amber-450 h-full rounded-l-lg transition-all duration-500 cursor-pointer hover:brightness-110 flex items-center justify-end pr-2 text-[9px] text-amber-100 font-mono"
                  style={{ width: `${Math.max(4, wPercent)}%` }}
                >
                  {wPercent >= 10 && `${wPercent}%`}
                </div>
                <div className="flex-grow bg-slate-800"></div>
              </div>
            </div>

            {/* Speaking Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block"></span>
                  🗣️ 口语输出 (Speaking)
                </span>
                <span className="font-bold text-emerald-400 font-mono">
                  {sPercent}% <span className="text-[10px] text-slate-500 font-normal">({speakingComp}/{speakingTotal})</span>
                </span>
              </div>
              <div className="w-full bg-slate-800 h-4 rounded-lg overflow-hidden flex items-stretch">
                <div 
                  className="bg-gradient-to-r from-emerald-600 to-emerald-450 h-full rounded-l-lg transition-all duration-500 cursor-pointer hover:brightness-110 flex items-center justify-end pr-2 text-[9px] text-emerald-100 font-mono"
                  style={{ width: `${Math.max(4, sPercent)}%` }}
                >
                  {sPercent >= 10 && `${sPercent}%`}
                </div>
                <div className="flex-grow bg-slate-800"></div>
              </div>
            </div>

            {/* Mock / Review Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 block"></span>
                  🎓 精细复盘 & 统综模考 (Mock & Rev)
                </span>
                <span className="font-bold text-rose-400 font-mono">
                  {revPercent}% <span className="text-[10px] text-slate-500 font-normal">({reviewComp}/{reviewTotal})</span>
                </span>
              </div>
              <div className="w-full bg-slate-800 h-4 rounded-lg overflow-hidden flex items-stretch">
                <div 
                  className="bg-gradient-to-r from-rose-600 to-rose-450 h-full rounded-l-lg transition-all duration-500 cursor-pointer hover:brightness-110 flex items-center justify-end pr-2 text-[9px] text-rose-100 font-mono"
                  style={{ width: `${Math.max(4, revPercent)}%` }}
                >
                  {revPercent >= 10 && `${revPercent}%`}
                </div>
                <div className="flex-grow bg-slate-800"></div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Columns / Vertical Bar Chart representing Training Weights */}
        <div className="lg:col-span-5 bg-[#111827] border border-slate-800 p-5 rounded-2xl shadow-sm text-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4.5 h-4.5 text-indigo-400" />
                <h4 className="text-xs font-black text-slate-200 uppercase tracking-wider font-sans">
                  32天特训科目负载柱状图 (以动作量计)
                </h4>
              </div>
              <span className="text-[9px] bg-slate-800 text-slate-400 font-bold px-1.5 py-0.5 rounded uppercase">
                LOAD RATIO
              </span>
            </div>
            
            <p className="text-[11.5px] text-slate-400 leading-relaxed mb-4">
              反映了32天雅思大纲中各科目的练习总频率分布，高度代表目标练习总量（已作/未作）。
            </p>
          </div>

          {/* Handcraft Solid Columns Vertical Bar Chart */}
          <div className="h-44 flex items-end justify-around gap-2 px-1 relative">
            
            {/* Grid Line guides */}
            <div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between pointer-events-none opacity-[0.05]">
              <div className="w-full border-t border-slate-400"></div>
              <div className="w-full border-t border-slate-400"></div>
              <div className="w-full border-t border-slate-400"></div>
              <div className="w-full border-t border-slate-400"></div>
            </div>

            {/* Reading Column */}
            <div className="flex flex-col items-center flex-1 group">
              <span className="text-[9.5px] font-mono font-bold text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1">{readingTotal}个</span>
              <div className="w-full max-w-[28px] bg-slate-800 rounded-t-md overflow-hidden h-32 flex flex-col justify-end">
                {/* Done/Remaining Stacked bar chart */}
                <div 
                  className="bg-cyan-500 hover:bg-cyan-400 transition-all cursor-pointer rounded-t-sm"
                  style={{ height: `${readingTotal > 0 ? (readingComp / Math.max(1, readingTotal)) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-cyan-950/65 flex-1"
                  title={`阅读共 ${readingTotal} 个训练，已完成 ${readingComp} 个`}
                ></div>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-bold font-sans">阅</span>
            </div>

            {/* Listening Column */}
            <div className="flex flex-col items-center flex-1 group">
              <span className="text-[9.5px] font-mono font-bold text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1">{listeningTotal}个</span>
              <div className="w-full max-w-[28px] bg-slate-800 rounded-t-md overflow-hidden h-32 flex flex-col justify-end">
                <div 
                  className="bg-indigo-500 hover:bg-indigo-400 transition-all cursor-pointer rounded-t-sm"
                  style={{ height: `${listeningTotal > 0 ? (listeningComp / Math.max(1, listeningTotal)) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-indigo-950/65 flex-1"
                  title={`听力共 ${listeningTotal} 个训练，已完成 ${listeningComp} 个`}
                ></div>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-bold font-sans">听</span>
            </div>

            {/* Writing Column */}
            <div className="flex flex-col items-center flex-1 group">
              <span className="text-[9.5px] font-mono font-bold text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1">{writingTotal}个</span>
              <div className="w-full max-w-[28px] bg-slate-800 rounded-t-md overflow-hidden h-32 flex flex-col justify-end">
                <div 
                  className="bg-amber-500 hover:bg-amber-400 transition-all cursor-pointer rounded-t-sm"
                  style={{ height: `${writingTotal > 0 ? (writingComp / Math.max(1, writingTotal)) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-amber-955/65 flex-1"
                  title={`写作共 ${writingTotal} 个训练，已完成 ${writingComp} 个`}
                ></div>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-bold font-sans">写</span>
            </div>

            {/* Speaking Column */}
            <div className="flex flex-col items-center flex-1 group">
              <span className="text-[9.5px] font-mono font-bold text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1">{speakingTotal}个</span>
              <div className="w-full max-w-[28px] bg-slate-800 rounded-t-md overflow-hidden h-32 flex flex-col justify-end">
                <div 
                  className="bg-emerald-500 hover:bg-emerald-400 transition-all cursor-pointer rounded-t-sm"
                  style={{ height: `${speakingTotal > 0 ? (speakingComp / Math.max(1, speakingTotal)) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-emerald-955/65 flex-1"
                  title={`口语共 ${speakingTotal} 个训练，已完成 ${speakingComp} 个`}
                ></div>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-bold font-sans">口</span>
            </div>

            {/* Review Column */}
            <div className="flex flex-col items-center flex-1 group">
              <span className="text-[9.5px] font-mono font-bold text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity mb-1">{reviewTotal}个</span>
              <div className="w-full max-w-[28px] bg-slate-800 rounded-t-md overflow-hidden h-32 flex flex-col justify-end">
                <div 
                  className="bg-rose-500 hover:bg-rose-400 transition-all cursor-pointer rounded-t-sm"
                  style={{ height: `${reviewTotal > 0 ? (reviewComp / Math.max(1, reviewTotal)) * 100 : 0}%` }}
                ></div>
                <div 
                  className="bg-rose-955/65 flex-1"
                  title={`复盘共 ${reviewTotal} 个规划，已完成 ${reviewComp} 个`}
                ></div>
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-bold font-sans">考/评</span>
            </div>

          </div>

          <div className="mt-4 text-[10.5px] text-slate-400/80 bg-slate-900/40 p-2 border border-slate-800/40 rounded-lg flex items-center gap-1">
            <span className="font-bold text-slate-300">💡 图形导引：</span>
            <span>高亮纯色阶梯为“已打卡动作数”，阴影暗色部分为“未尽大纲分派”。</span>
          </div>

        </div>

      </div>
    </div>
  );
}
