/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DayPlan } from '../types';
import { Calendar, CheckCircle2, Award, ClipboardList } from 'lucide-react';

interface CalendarSidebarProps {
  schedule: DayPlan[];
  selectedDate: string;
  onSelectDate: (dateString: string) => void;
}

export default function CalendarSidebar({
  schedule,
  selectedDate,
  onSelectDate,
}: CalendarSidebarProps) {
  // Helper to parse week groups
  const getWeekGroup = (dateStr: string) => {
    const day = parseInt(dateStr.split('-')[2]);
    const month = parseInt(dateStr.split('-')[1]);
    
    if (month === 5) {
      return '第一周 (5.26 - 5.31)';
    } else if (day <= 7) {
      return '第二周 (6.01 - 6.07)';
    } else if (day <= 14) {
      return '第三周 (6.08 - 6.14)';
    } else if (day <= 21) {
      return '第四周 (6.15 - 6.21)';
    } else {
      return '第五周 (6.22 - 6.26)';
    }
  };

  // Group by week
  const weeks: { [key: string]: DayPlan[] } = {};
  schedule.forEach((day) => {
    const week = getWeekGroup(day.dateString);
    if (!weeks[week]) {
      weeks[week] = [];
    }
    weeks[week].push(day);
  });

  // Calculate day progress percentage
  const getDayProgress = (day: DayPlan) => {
    if (day.tasks.length === 0) return 0;
    const completed = day.tasks.filter((t) => t.completed).length;
    return Math.round((completed / day.tasks.length) * 100);
  };

  return (
    <div className="w-full md:w-80 bg-[#0e1726] text-slate-100 flex flex-col h-full border-r border-slate-800" id="calendar-sidebar-container">
      {/* Calendar Header */}
      <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-900/40">
        <div className="p-2 bg-teal-600 text-white rounded-lg shadow-sm shadow-teal-600/20">
          <Calendar className="w-5 h-5 text-teal-100 animate-pulse" />
        </div>
        <div>
          <h2 className="font-black text-sm tracking-wide text-slate-100 uppercase">备考日程导航</h2>
          <p className="text-xs text-slate-400 font-medium">May 26 - June 26, 2026</p>
        </div>
      </div>

      {/* Week Navigation List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6 select-none scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {Object.entries(weeks).map(([weekName, days]) => (
          <div key={weekName} className="space-y-2">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-1 flex justify-between items-center">
              <span>{weekName}</span>
              <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-teal-400 border border-slate-700/40">
                {days.length}天
              </span>
            </h3>
            <div className="space-y-1">
              {days.map((day) => {
                const isSelected = day.dateString === selectedDate;
                const progress = getDayProgress(day);
                const isCompleted = progress === 100;
                const month = day.dateString.split('-')[1];
                const datePart = day.dateString.split('-')[2];

                return (
                  <button
                     key={day.dateString}
                     onClick={() => onSelectDate(day.dateString)}
                     id={`sidebar-btn-${day.dateString}`}
                     className={`w-full text-left p-2.5 rounded-lg flex items-center justify-between transition-all duration-200 group relative ${
                       isSelected
                         ? 'bg-teal-600 text-white font-bold shadow-md shadow-teal-600/10'
                         : 'hover:bg-slate-800/60 text-slate-300'
                     }`}
                  >
                     <div className="flex items-center gap-3">
                       {/* Date Indicator badge */}
                       <div
                         className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center border font-mono shrink-0 transition-colors ${
                           isSelected
                             ? 'bg-teal-700 border-teal-500/30 text-white'
                             : day.isMockDay
                             ? 'bg-rose-950/50 border border-rose-500/40 text-rose-300'
                             : 'bg-slate-900 border-slate-800 group-hover:border-slate-700 text-slate-400'
                         }`}
                       >
                        <span className="text-[9px] uppercase tracking-tighter opacity-70">
                          {month === '05' ? 'May' : 'Jun'}
                        </span>
                        <span className="text-xs font-bold leading-none mt-0.5">{datePart}</span>
                      </div>

                      {/* Weekday & Title */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-xs font-bold ${
                              isSelected ? 'text-white' : 'text-slate-200'
                            }`}
                          >
                            {day.dateString === '2026-05-26' ? '今日首日' : `星期${day.dayOfWeek === '周二' ? '二' : day.dayOfWeek === '周三' ? '三' : day.dayOfWeek === '周四' ? '四' : day.dayOfWeek === '周五' ? '五' : day.dayOfWeek === '周六' ? '六' : day.dayOfWeek === '周日' ? '日' : '一'}`}
                          </span>
                          {day.isMockDay && (
                            <span className="text-[10px] px-1 py-0.2 rounded bg-rose-950/65 border border-rose-500/30 text-rose-300 font-mono font-black uppercase whitespace-nowrap">
                              模考
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-[11px] truncate mt-0.5 leading-tight ${
                            isSelected ? 'text-teal-100' : 'text-slate-400'
                          }`}
                        >
                          {day.tasks[0]?.title || '无备考任务'}
                        </p>
                      </div>
                    </div>

                    {/* Progress indicator */}
                    <div className="flex items-center gap-1.5 shrink-0 pl-1">
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : progress > 0 ? (
                        <span className={`text-[10px] font-mono px-1 py-0.5 rounded border ${
                          isSelected ? 'bg-teal-700 text-teal-100 border-teal-500/30' : 'bg-slate-800 text-slate-350 border-slate-700/80'
                        }`}>
                          {progress}%
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">
                          未开始
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
