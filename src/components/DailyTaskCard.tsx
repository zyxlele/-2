/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DayPlan, Task } from '../types';
import { getBandFromCorrectAnswers } from './ScoreCalculator';
import { 
  BookOpen, Headphones, PenTool, MessageSquare, 
  HelpCircle, CheckCircle2, Circle, Clock, Flame, 
  Play, Pause, RotateCcw, NotebookTabs, Mic, Check
} from 'lucide-react';

interface DailyTaskCardProps {
  dayPlan: DayPlan;
  onToggleTask: (taskId: string) => void;
  onUpdateTaskScore: (taskId: string, score: number) => void;
  onUpdateNotes: (dateString: string, notes: string) => void;
  onOpenWritingSandbox: (taskTitle: string) => void;
}

export default function DailyTaskCard({
  dayPlan,
  onToggleTask,
  onUpdateTaskScore,
  onUpdateNotes,
  onOpenWritingSandbox,
}: DailyTaskCardProps) {
  const [dailyNotes, setDailyNotes] = useState(dayPlan.notes || '');

  // Speaking timer states
  const [timerMode, setTimerMode] = useState<'prep' | 'speak' | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [timerActive, setTimerActive] = useState(false);
  const [micActive, setMicActive] = useState(false);

  // Sync notes when dayPlan changes
  useEffect(() => {
    setDailyNotes(dayPlan.notes || '');
  }, [dayPlan]);

  // Handle local notes change and notify parent
  const handleNotesBlur = () => {
    onUpdateNotes(dayPlan.dateString, dailyNotes);
  };

  // Timer interval hook
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
      // toggle mode
      if (timerMode === 'prep') {
        // Preparation finished, auto go to speak mode (2 minutes)
        setTimerMode('speak');
        setTimeLeft(120);
        setTimerActive(true);
      } else {
        setTimerMode(null);
      }
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft, timerMode]);

  // Start Preparation Timer (1 minute)
  const startPrepTimer = () => {
    setTimerMode('prep');
    setTimeLeft(60);
    setTimerActive(true);
  };

  // Start Speaking Timer (2 minutes)
  const startSpeakingTimer = () => {
    setTimerMode('speak');
    setTimeLeft(120);
    setTimerActive(true);
  };

  const toggleTimer = () => {
    setTimerActive(!timerActive);
  };

  const resetTimer = () => {
    setTimerActive(false);
    setTimerMode(null);
    setTimeLeft(60);
    setMicActive(false);
  };

  const toggleMicSimulation = () => {
    setMicActive(!micActive);
  };

  // Coordinated themes for subjects
  const getCategoryTheme = (category: Task['category']) => {
    switch (category) {
      case 'reading':
        return {
          icon: <BookOpen className="w-4 h-4 text-cyan-400" />,
          bgColor: 'bg-cyan-950/40 text-cyan-300 border border-cyan-800/40 border-l-4 border-l-cyan-500',
          hoverColor: 'border-cyan-505/40'
        };
      case 'listening':
        return {
          icon: <Headphones className="w-4 h-4 text-indigo-400" />,
          bgColor: 'bg-indigo-950/40 text-indigo-300 border border-indigo-800/40 border-l-4 border-l-indigo-500',
          hoverColor: 'border-indigo-505/40'
        };
      case 'writing':
        return {
          icon: <PenTool className="w-4 h-4 text-amber-400" />,
          bgColor: 'bg-amber-950/40 text-amber-300 border border-amber-800/40 border-l-4 border-l-amber-500',
          hoverColor: 'border-amber-505/40'
        };
      case 'speaking':
        return {
          icon: <MessageSquare className="w-4 h-4 text-emerald-400" />,
          bgColor: 'bg-emerald-950/40 text-emerald-300 border border-emerald-800/40 border-l-4 border-l-emerald-500',
          hoverColor: 'border-emerald-505/40'
        };
      default:
        return {
          icon: <NotebookTabs className="w-4 h-4 text-slate-400" />,
          bgColor: 'bg-slate-900 text-slate-350 border border-slate-700/60 border-l-4 border-l-slate-400',
          hoverColor: 'border-slate-600/40'
        };
    }
  };

  // Tasks completion count
  const completedCount = dayPlan.tasks.filter(t => t.completed).length;
  const totalCount = dayPlan.tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Nice human formatted date string (2026-05-26 -> 5月26日)
  const getFormatDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    const m = parseInt(parts[1]);
    const d = parseInt(parts[2]);
    return `${m} 月 ${d} 日`;
  };

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 text-slate-100 animate-fadeIn" id={`daily-task-card-${dayPlan.dateString}`}>
      
      {/* Dynamic Selected Day Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
              <Clock className="w-5.5 h-5.5 text-teal-400" />
              <span>{getFormatDate(dayPlan.dateString)}（{dayPlan.dayOfWeek}）</span>
            </h2>
            {dayPlan.dateString === "2026-05-26" && (
              <span className="text-[10px] bg-teal-500/15 text-teal-400 font-mono font-black uppercase px-2.5 py-0.5 rounded-full select-none border border-teal-500/25">
                🌟 今日首日
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1 font-medium leading-normal">
            今天的雅思特训涵盖 {totalCount} 个精析任务，执行并及时打卡获得积极反馈！
          </p>
        </div>

        {/* Date progress indicator circle */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">当日完成比例</span>
            <p className="text-xs font-black text-slate-200 font-mono mt-0.5">{completedCount} / {totalCount} 动作</p>
          </div>
          <div className="relative w-11 h-11 shrink-0 bg-slate-800 rounded-full border border-slate-700/65 flex items-center justify-center">
            {/* SVG circle */}
            <svg className="absolute w-full h-full transform -rotate-90">
              <circle
                cx="22"
                cy="22"
                r="18"
                stroke="#1e293b"
                strokeWidth="2.5"
                fill="transparent"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                stroke="#0d9488"
                strokeWidth="2.5"
                fill="transparent"
                strokeDasharray={113}
                strokeDashoffset={113 - (113 * progressPercent) / 100}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            <span className="text-xs font-black text-slate-200 font-mono z-10">{progressPercent}%</span>
          </div>
        </div>
      </div>

      {/* Grid of study tasks */}
      <div className="space-y-3.5" id="study-tasks-list">
        {dayPlan.tasks.map((task) => {
          const theme = getCategoryTheme(task.category);
          const hasScoreTracker = task.category === 'reading' || task.category === 'listening';

          return (
            <div
              key={task.id}
              className={`p-4 bg-slate-900 border border-slate-800/90 hover:border-slate-700/50 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-200 ${
                task.completed ? 'opacity-55 bg-slate-900/60' : ''
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0 flex-grow">
                {/* Checkbox button */}
                <button
                  onClick={() => onToggleTask(task.id)}
                  id={`btn-checkbox-${task.id}`}
                  className="mt-1 sm:mt-0 shrink-0 text-slate-500 hover:text-slate-350 transition cursor-pointer"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5.5 h-5.5 text-teal-505 text-teal-500 fill-slate-800/40" />
                  ) : (
                    <Circle className="w-5.5 h-5.5 hover:scale-105 transition text-slate-700" />
                  )}
                </button>

                {/* Task Details */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded font-bold uppercase shrink-0 ${theme.bgColor}`}>
                      {theme.icon}
                      <span>
                        {task.category === 'reading' ? '阅读' : task.category === 'listening' ? '听力' : task.category === 'writing' ? '写作' : task.category === 'speaking' ? '口语' : '复盘'}
                      </span>
                    </span>
                    {task.focus && (
                      <span className="text-[10px] bg-slate-850/80 border border-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono font-semibold">
                        {task.focus}
                      </span>
                    )}
                  </div>
                  <h4 className={`text-slate-200 text-sm font-bold mt-1.5 ${task.completed ? 'line-through text-slate-500 font-medium' : 'text-slate-200'}`}>
                    {task.title}
                  </h4>
                  {task.details && (
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-normal font-medium">{task.details}</p>
                  )}
                </div>
              </div>

              {/* Task Specialized interactive items (Scorers, Links) */}
              <div className="shrink-0 flex items-center gap-2 w-full sm:w-auto justify-end border-t border-slate-800 pt-3 sm:pt-0 sm:border-t-0">
                {/* 1. Correct numbers tracker for reading/listening */}
                {hasScoreTracker && (
                  <div className="flex items-center gap-2 bg-slate-950 px-2.5 py-1 text-slate-400 border border-slate-800 rounded-lg shadow-inner">
                    <span className="text-[10px] uppercase font-mono font-black tracking-tighter">正确数</span>
                    <input
                      type="number"
                      min="0"
                      max="40"
                      value={task.score || 0}
                      onChange={(e) => {
                        const val = Math.min(40, Math.max(0, parseInt(e.target.value) || 0));
                        onUpdateTaskScore(task.id, val);
                      }}
                      className="w-8 bg-slate-900 border border-slate-800 text-slate-200 text-xs font-bold font-mono text-center outline-none focus:border-teal-600 rounded p-0.5 font-bold font-mono"
                    />
                    {task.score ? (
                      <span className="text-[11px] font-bold text-teal-400 font-mono bg-teal-950/40 border border-teal-900/40 px-1.5 rounded whitespace-nowrap">
                        Band {getBandFromCorrectAnswers(task.score, task.category as any)}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-600 font-mono">--</span>
                    )}
                  </div>
                )}

                {/* 2. Shortcuts for Writing to trigger sandbox */}
                {task.category === 'writing' && (
                  <button
                    onClick={() => onOpenWritingSandbox(task.title)}
                    className="px-3 py-1 bg-amber-950/40 hover:bg-amber-900/40 text-amber-400 text-[11px] border border-amber-900/30 rounded-lg font-bold transition-colors cursor-pointer select-none"
                  >
                    去草稿箱作答 &gt;
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* IELTS Oral Practice Countdown Widget Container */}
      <div className="p-4 bg-slate-900/70 border border-slate-850 rounded-xl space-y-4 shadow-sm" id="oral-timely-widget">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h3 className="text-xs font-black text-slate-200 uppercase tracking-widest flex items-center gap-2">
            <Mic className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>口语速练模拟计时沙盒</span>
          </h3>
          <span className="text-[10px] text-slate-400 font-mono font-semibold bg-slate-950 border border-slate-800 px-2 py-0.5 rounded">
            Part 2 准备: 1min | 表达: 2min
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={startPrepTimer}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold select-none transition-colors border cursor-pointer ${
                timerMode === 'prep' 
                  ? 'bg-emerald-950 text-emerald-400 border-emerald-800' 
                  : 'bg-slate-950 text-slate-450 text-slate-300 border-slate-800/80 hover:bg-slate-800'
              }`}
            >
              ① Part 2 读题备考 (1分钟)
            </button>
            <button
              onClick={startSpeakingTimer}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold select-none transition-colors border cursor-pointer ${
                timerMode === 'speak' 
                  ? 'bg-indigo-950 text-indigo-400 border-indigo-800' 
                  : 'bg-slate-950 text-slate-300 border-slate-800/80 hover:bg-slate-800'
              }`}
            >
              ② Part 2 答点论述 (2分钟)
            </button>
          </div>

          {/* Core countdown timer layout */}
          <div className="flex items-center gap-4">
            {timerMode && (
              <div className="flex items-center gap-3 bg-slate-950/80 p-2.5 rounded-lg border border-slate-850 shadow-sm animate-fadeIn">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                  {timerMode === 'prep' ? '🔍 Part 2 准备中' : '🗣️ Part 2 开启英语作答'}
                </span>
                <span className="text-xl font-black font-mono text-slate-200">
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </span>

                {/* Control elements */}
                <div className="flex items-center gap-1 border-l border-slate-800 pl-2">
                  <button onClick={toggleTimer} className="p-1 text-slate-400 hover:text-slate-200 cursor-pointer">
                    {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button onClick={resetTimer} className="p-1 text-slate-400 hover:text-rose-400 cursor-pointer">
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Simulated Live wave amplitude layout */}
            {timerMode === 'speak' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMicSimulation}
                  className={`p-2 rounded-full border transition-all cursor-pointer ${
                    micActive 
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-400 animate-pulse' 
                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                  title={micActive ? "拾音中..." : "开启模拟录音波"}
                >
                  <Mic className="w-4 h-4" />
                </button>
                {micActive && (
                  <div className="flex items-center gap-1 h-3 shrink-0">
                    <div className="w-0.5 bg-emerald-500 rounded h-1 animate-[bounce_0.6s_infinite_100ms]" style={{ minHeight: '4px' }}></div>
                    <div className="w-0.5 bg-emerald-500 rounded h-2.5 animate-[bounce_0.6s_infinite_200ms]" style={{ minHeight: '6px' }}></div>
                    <div className="w-0.5 bg-emerald-500 rounded h-1.5 animate-[bounce_0.6s_infinite_300ms]" style={{ minHeight: '4px' }}></div>
                    <div className="w-0.5 bg-emerald-500 rounded h-3 animate-[bounce_0.6s_infinite_400ms]" style={{ minHeight: '8px' }}></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Daily Reflection Notebook logs */}
      <div className="space-y-2">
        <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">当日复盘手札与备考笔记录入</label>
        <textarea
          className="w-full bg-slate-950 border border-slate-850 focus:border-slate-700/80 rounded-xl p-3.5 text-xs text-slate-200 placeholder-slate-600 outline-none leading-relaxed resize-none shadow-inner min-h-[90px]"
          placeholder="在此处记录今天精学长难句、场景生词、新替换或口语Part 2闪光句型等笔记（系统自动关联日期，随时切换无压力）..."
          rows={3}
          value={dailyNotes}
          onChange={(e) => setDailyNotes(e.target.value)}
          onBlur={handleNotesBlur}
        ></textarea>
        <span className="text-[10px] text-slate-500 text-right block italic font-semibold">
          雅思重在归纳，移开焦点后系统会自动保存手札并与 {getFormatDate(dayPlan.dateString)} 专属存档绑定。
        </span>
      </div>

    </div>
  );
}
