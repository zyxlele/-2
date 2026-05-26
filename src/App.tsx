/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DayPlan, Task, ParaphraseItem, MockExamRecord, EssayDraft } from './types';
import { INITIAL_SCHEDULE } from './scheduleData';
import CalendarSidebar from './components/CalendarSidebar';
import StatsDashboard from './components/StatsDashboard';
import DailyTaskCard from './components/DailyTaskCard';
import ParaphraseRegistry, { PRE_POPULATED_PARAPHRASES } from './components/ParaphraseRegistry';
import ScoreCalculator, { INITIAL_RECORDS } from './components/ScoreCalculator';
import EssayDraftBox from './components/EssayDraftBox';
import { 
  Trophy, BookOpen, PenTool, BarChart2, Flame, 
  MapPin, Settings, HelpCircle, CheckSquare, RefreshCw, Layers, Award
} from 'lucide-react';

export default function App() {
  // Main states
  const [schedule, setSchedule] = useState<DayPlan[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("2026-05-26");
  const [paraphrases, setParaphrases] = useState<ParaphraseItem[]>([]);
  const [records, setRecords] = useState<MockExamRecord[]>([]);
  const [drafts, setDrafts] = useState<EssayDraft[]>([]);
  const [activeTab, setActiveTab] = useState<'study_board' | 'essay_sandbox' | 'vocab_registry' | 'score_hub'>('study_board');

  // Load from localStorage on mount
  useEffect(() => {
    // 1. Load Schedule
    const cachedSchedule = localStorage.getItem('ielts-schedule-v1');
    if (cachedSchedule) {
      try {
        setSchedule(JSON.parse(cachedSchedule));
      } catch (e) {
        setSchedule(INITIAL_SCHEDULE);
      }
    } else {
      setSchedule(INITIAL_SCHEDULE);
    }

    // 2. Load Synonyms Vocabulary
    const cachedParaphrase = localStorage.getItem('ielts-paraphrases-v1');
    if (cachedParaphrase) {
      try {
        setParaphrases(JSON.parse(cachedParaphrase));
      } catch (e) {
        setParaphrases(PRE_POPULATED_PARAPHRASES);
      }
    } else {
      setParaphrases(PRE_POPULATED_PARAPHRASES);
    }

    // 3. Load Score records
    const cachedRecords = localStorage.getItem('ielts-records-v1');
    if (cachedRecords) {
      try {
        setRecords(JSON.parse(cachedRecords));
      } catch (e) {
        setRecords(INITIAL_RECORDS);
      }
    } else {
      setRecords(INITIAL_RECORDS);
    }

    // 4. Load Essays
    const cachedEssays = localStorage.getItem('ielts-essays-v1');
    if (cachedEssays) {
      try {
        setDrafts(JSON.parse(cachedEssays));
      } catch (e) {
        setDrafts([]);
      }
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (schedule.length > 0) {
      localStorage.setItem('ielts-schedule-v1', JSON.stringify(schedule));
    }
  }, [schedule]);

  useEffect(() => {
    if (paraphrases.length > 0) {
      localStorage.setItem('ielts-paraphrases-v1', JSON.stringify(paraphrases));
    }
  }, [paraphrases]);

  useEffect(() => {
    if (records.length > 0) {
      localStorage.setItem('ielts-records-v1', JSON.stringify(records));
    }
  }, [records]);

  useEffect(() => {
    if (drafts.length > 0) {
      localStorage.setItem('ielts-essays-v1', JSON.stringify(drafts));
    }
  }, [drafts]);

  // Handle task checkbox toggle
  const handleToggleTask = (taskId: string) => {
    setSchedule((prevSchedule) => {
      return prevSchedule.map((day) => {
        const hasTask = day.tasks.some((t) => t.id === taskId);
        if (!hasTask) return day;

        const updatedTasks = day.tasks.map((task) => {
          if (task.id === taskId) {
            return { ...task, completed: !task.completed };
          }
          return task;
        });

        return { ...day, tasks: updatedTasks };
      });
    });
  };

  // Handle individual correct answers count update (Reading/Listening)
  const handleUpdateTaskScore = (taskId: string, correctNumber: number) => {
    setSchedule((prevSchedule) => {
      return prevSchedule.map((day) => {
        const hasTask = day.tasks.some((t) => t.id === taskId);
        if (!hasTask) return day;

        const updatedTasks = day.tasks.map((task) => {
          if (task.id === taskId) {
            return { ...task, score: correctNumber, completed: true }; // automatically mark true on scoring!
          }
          return task;
        });

        return { ...day, tasks: updatedTasks };
      });
    });
  };

  // Handle Day study notes input persistency
  const handleUpdateNotes = (dateString: string, textNotes: string) => {
    setSchedule((prevSchedule) => {
      return prevSchedule.map((day) => {
        if (day.dateString === dateString) {
          return { ...day, notes: textNotes };
        }
        return day;
      });
    });
  };

  // Add vocabulary synonymous card
  const handleAddParaphrase = (newItem: Omit<ParaphraseItem, 'id'>) => {
    const item: ParaphraseItem = {
      ...newItem,
      id: "raw-vocab-" + Date.now()
    };
    setParaphrases((prev) => [item, ...prev]);
  };

  const handleDeleteParaphrase = (id: string) => {
    setParaphrases((prev) => prev.filter((p) => p.id !== id));
  };

  // Add simulated/real IELTS record score
  const handleAddRecord = (newRec: Omit<MockExamRecord, 'id'>) => {
    const report: MockExamRecord = {
      ...newRec,
      id: "raw-report-" + Date.now()
    };
    setRecords((prev) => [...prev, report].sort((a, b) => a.date.localeCompare(b.date)));
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  // Save writing draft sandbox essays text
  const handleSaveDraft = (editedDraft: Omit<EssayDraft, 'id' | 'lastEdited'>) => {
    setDrafts((prevDrafts) => {
      const idx = prevDrafts.findIndex((d) => d.taskTitle === editedDraft.taskTitle);
      const rightNow = new Date().toLocaleTimeString();

      if (idx >= 0) {
        // Edit existing draft
        const list = [...prevDrafts];
        list[idx] = {
          ...list[idx],
          draftText: editedDraft.draftText,
          wordCount: editedDraft.wordCount,
          lastEdited: rightNow
        };
        return list;
      } else {
        // Create new draft
        const item: EssayDraft = {
          id: "draft-" + Date.now(),
          taskTitle: editedDraft.taskTitle,
          draftText: editedDraft.draftText,
          wordCount: editedDraft.wordCount,
          lastEdited: rightNow
        };
        return [...prevDrafts, item];
      }
    });

    // Automatically check off task in schedule as well when saving draft of that name!
    setSchedule((prevSchedule) => {
      return prevSchedule.map((day) => {
        const correspondingTask = day.tasks.find(
          t => t.category === 'writing' && t.title.toLowerCase().includes(editedDraft.taskTitle.toLowerCase())
        );
        if (!correspondingTask) return day;

        return {
          ...day,
          tasks: day.tasks.map((t) => {
            if (t.id === correspondingTask.id) {
              return { ...t, completed: true };
            }
            return t;
          })
        };
      });
    });
  };

  // Fast redirect from Task cards to writing sandbox tab
  const handleOpenWritingSandbox = (taskTitle: string) => {
    // Extract short clean title
    let segment = taskTitle;
    if (taskTitle.includes('Task 2:')) segment = taskTitle.split('Task 2:')[1];
    else if (taskTitle.includes('Task 1:')) segment = taskTitle.split('Task 1:')[1];
    else if (taskTitle.includes('写作 Task 2:')) segment = taskTitle.split('写作 Task 2:')[1];
    else if (taskTitle.includes('写作 Task 1:')) segment = taskTitle.split('写作 Task 1:')[1];

    handleSaveDraft({
      taskTitle: segment.trim(),
      draftText: drafts.find(d => d.taskTitle === segment.trim())?.draftText || '',
      wordCount: drafts.find(d => d.taskTitle === segment.trim())?.wordCount || 0
    });
    setActiveTab('essay_sandbox');
  };

  // Find currently active day plan
  const activeDayPlan = schedule.find((day) => day.dateString === selectedDate) || schedule[0];

  return (
    <div className="flex flex-col h-screen min-h-screen bg-[#0b0f19] text-slate-100 font-sans tracking-tight antialiased" id="main-application-grid">
      
      {/* Upper Main Brand Header segment */}
      <header className="bg-[#0f172a] border-b border-slate-800 shrink-0 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Logo brand & Motto segment */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-teal-500 to-indigo-600 shadow-md rounded-xl text-white flex items-center justify-center">
              <Award className="w-5.5 h-5.5 font-bold text-teal-50 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-black tracking-normal uppercase text-slate-100">雅思精锐 32 天高能提分打卡系统</h1>
                <span className="text-[9px] bg-slate-800 border border-slate-700/80 text-teal-400 font-mono font-bold px-1.5 py-0.2 rounded">
                  2026 OFFICIAL
                </span>
              </div>
              <p className="text-[10.5px] text-slate-400 font-medium">
                May 26 - June 26 · 计划科学，每日打卡，高效复盘雅思同义改写 pairing
              </p>
            </div>
          </div>

          {/* Action Tabs Menu */}
          <nav className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 gap-0.5" id="header-tabs-nav">
            <button
              onClick={() => setActiveTab('study_board')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all select-none cursor-pointer ${
                activeTab === 'study_board'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              <span>特训任务</span>
            </button>
            <button
              onClick={() => setActiveTab('essay_sandbox')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all select-none cursor-pointer ${
                activeTab === 'essay_sandbox'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>写作沙盒</span>
            </button>
            <button
              onClick={() => setActiveTab('vocab_registry')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all select-none cursor-pointer ${
                activeTab === 'vocab_registry'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>替换词本</span>
            </button>
            <button
              onClick={() => setActiveTab('score_hub')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all select-none cursor-pointer ${
                activeTab === 'score_hub'
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>成绩对折器</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container Workspace */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden max-w-7xl w-full mx-auto" id="workspace-layout-canvas">
        
        {/* Left Side Navigation Sidebar */}
        {schedule.length > 0 && (
          <CalendarSidebar
            schedule={schedule}
            selectedDate={selectedDate}
            onSelectDate={(date) => setSelectedDate(date)}
          />
        )}

        {/* Right Main Body Segment */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800" id="main-content-display">
          
          {/* Main Visual Progress Statistics Block */}
          {schedule.length > 0 && <StatsDashboard schedule={schedule} />}

          {/* Render Active Sub Tab Content */}
          {activeTab === 'study_board' && activeDayPlan && (
            <div className="space-y-6 animate-fadeIn" id="study-board-tab-view">
              <DailyTaskCard
                dayPlan={activeDayPlan}
                onToggleTask={handleToggleTask}
                onUpdateTaskScore={handleUpdateTaskScore}
                onUpdateNotes={handleUpdateNotes}
                onOpenWritingSandbox={handleOpenWritingSandbox}
              />
            </div>
          )}

          {activeTab === 'essay_sandbox' && (
            <div className="space-y-6 animate-fadeIn" id="essay-sandbox-tab-view">
              <EssayDraftBox
                currentDayWritingTaskTitle={
                  activeDayPlan?.tasks.find(t => t.category === 'writing')?.title || "C7-Test1-Task2"
                }
                onSaveDraft={handleSaveDraft}
                drafts={drafts}
              />
            </div>
          )}

          {activeTab === 'vocab_registry' && (
            <div className="space-y-6 animate-fadeIn" id="vocab-registry-tab-view">
              <ParaphraseRegistry
                paraphrases={paraphrases}
                onAddParaphrase={handleAddParaphrase}
                onDeleteParaphrase={handleDeleteParaphrase}
              />
            </div>
          )}

          {activeTab === 'score_hub' && (
            <div className="space-y-6 animate-fadeIn" id="score-hub-tab-view">
              <ScoreCalculator
                records={records}
                onAddRecord={handleAddRecord}
                onDeleteRecord={handleDeleteRecord}
              />
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
