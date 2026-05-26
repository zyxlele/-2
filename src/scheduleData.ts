/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DayPlan } from './types';

export const INITIAL_SCHEDULE: DayPlan[] = [
  {
    dateString: "2026-05-26",
    dayOfWeek: "周二",
    isMockDay: false,
    tasks: [
      { id: "26-r1", category: "reading", title: "限时篇: C12-Test5-Passage1", completed: false },
      { id: "26-r2", category: "reading", title: "精读篇: C20-Test3-Passage3 机器人与我们", focus: "重点: 概念释义、意见匹配", completed: false },
      { id: "26-l1", category: "listening", title: "听力训练: C15-Test2-Section4", completed: false },
      { id: "26-l2", category: "listening", title: "听力训练: C16-Test2-Part1", completed: false },
      { id: "26-w1", category: "writing", title: "写作 Task 2: C7-Test1-Task2", completed: false },
      { id: "26-s1", category: "speaking", title: "口语 P1: 业余 (Leisure) & 工作或学习 (Work/Study)", completed: false },
      { id: "26-s2", category: "speaking", title: "口语 P2: 为家人骄傲的人", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-05-27",
    dayOfWeek: "周三",
    isMockDay: false,
    tasks: [
      { id: "27-r1", category: "reading", title: "限时篇: C13-Test4-Passage1", completed: false },
      { id: "27-r2", category: "reading", title: "精读篇: C11-Test2-Passage3", focus: "重点: 标题、抽象概念", completed: false },
      { id: "27-l1", category: "listening", title: "听力训练: C13-Test1-Part1", completed: false },
      { id: "27-l2", category: "listening", title: "听力训练: C14-Test1-Part4", completed: false },
      { id: "27-w1", category: "writing", title: "写作 Task 1: C15-Test1-Task1", completed: false },
      { id: "27-s1", category: "speaking", title: "口语 P1: 音乐 & 你居住的城市", completed: false },
      { id: "27-s2", category: "speaking", title: "口语 P2: 喜欢种植物的人", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-05-28",
    dayOfWeek: "周四",
    isMockDay: false,
    tasks: [
      { id: "28-r1", category: "reading", title: "限时篇: C16-Test2-Passage1", completed: false },
      { id: "28-r2", category: "reading", title: "精读篇: C17-Test1-Passage2", focus: "重点: 匹配信息", completed: false },
      { id: "28-l1", category: "listening", title: "听力训练: C16-Test3-Part1", completed: false },
      { id: "28-l2", category: "listening", title: "听力训练: C9-Test1-Section4", completed: false },
      { id: "28-w1", category: "writing", title: "写作 Task 2: C12-Test7-Task2", completed: false },
      { id: "28-s1", category: "speaking", title: "口语 P1: 礼物 & 阅读", completed: false },
      { id: "28-s2", category: "speaking", title: "口语 P2: 环保法律", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-05-29",
    dayOfWeek: "周五",
    isMockDay: false,
    tasks: [
      { id: "29-r1", category: "reading", title: "限时篇: C18-Test1-Passage1", completed: false },
      { id: "29-r2", category: "reading", title: "精读篇: C16-Test2-Passage2", focus: "重点: 句子匹配", completed: false },
      { id: "29-l1", category: "listening", title: "听力训练: C15-Test4-Section4", completed: false },
      { id: "29-l2", category: "listening", title: "听力训练: C19-Test2-Part2", completed: false },
      { id: "29-w1", category: "writing", title: "写作 Task 1: C17-Test3-Task1", completed: false },
      { id: "29-s1", category: "speaking", title: "口语 P1: 艺术 & 耳机", completed: false },
      { id: "29-s2", category: "speaking", title: "口语 P2: 对家庭重要的东西", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-05-30",
    dayOfWeek: "周六",
    isMockDay: false,
    tasks: [
      { id: "30-r1", category: "reading", title: "限时篇: C14-Test1-Passage2", completed: false },
      { id: "30-r2", category: "reading", title: "精读篇: C18-Test1-Passage2", focus: "重点: 段落逻辑", completed: false },
      { id: "30-l1", category: "listening", title: "听力训练: C11-Test2-Section4", completed: false },
      { id: "30-l2", category: "listening", title: "听力训练: C17-Test1-Part2", completed: false },
      { id: "30-w1", category: "writing", title: "写作 Task 2: C17-Test2-Task2", completed: false },
      { id: "30-s1", category: "speaking", title: "口语 P1: 记忆 & 科学", completed: false },
      { id: "30-s2", category: "speaking", title: "口语 P2: 很久没回复的信息", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-05-31",
    dayOfWeek: "周日",
    isMockDay: true,
    tasks: [
      { id: "31-r1", category: "mock", title: "半模考阅读 P1: C18-Test2-Passage1", details: "限时完成", completed: false },
      { id: "31-r2", category: "mock", title: "半模考阅读 P2: C18-Test2-Passage2", details: "限时完成", completed: false },
      { id: "31-l1", category: "mock", title: "半模考听力: C18-Test1-Section1+2", completed: false },
      { id: "31-w1", category: "mock", title: "模考写作 Task 1: C18-Test2-Task1", completed: false },
      { id: "31-s1", category: "speaking", title: "口语 P1: 食物 & 梦想与抱负", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-01",
    dayOfWeek: "周一",
    isMockDay: false,
    tasks: [
      { id: "01-r1", category: "reading", title: "限时篇: C13-Test4-Passage1", completed: false },
      { id: "01-r2", category: "reading", title: "精读篇: C20-Test1-Passage3", focus: "重点: Passage 3 推理", completed: false },
      { id: "01-l1", category: "listening", title: "听力训练: C19-Test1-Part3", completed: false },
      { id: "01-l2", category: "listening", title: "听力训练: C10-Test4-Section1", completed: false },
      { id: "01-w1", category: "writing", title: "写作 Task 1: C7-Test1-Task1", completed: false },
      { id: "01-s1", category: "speaking", title: "口语 P1: 早晨 & 社交媒体", completed: false },
      { id: "01-s2", category: "speaking", title: "口语 P2: 想颁布的新法律", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-02",
    dayOfWeek: "周二",
    isMockDay: false,
    tasks: [
      { id: "02-r1", category: "reading", title: "限时篇: C15-Test3-Passage1", completed: false },
      { id: "02-r2", category: "reading", title: "精读篇: C16-Test4-Passage3", focus: "重点: 态度问题", completed: false },
      { id: "02-l1", category: "listening", title: "听力训练: C13-Test1-Part2", completed: false },
      { id: "02-l2", category: "listening", title: "听力训练: C20-Test4-Part4", completed: false },
      { id: "02-w1", category: "writing", title: "写作 Task 2: C10-Test3-Task2", completed: false },
      { id: "02-s1", category: "speaking", title: "口语 P1: 镜子 & 历史", completed: false },
      { id: "02-s2", category: "speaking", title: "口语 P2: 河流/湖泊", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-03",
    dayOfWeek: "周三",
    isMockDay: false,
    tasks: [
      { id: "03-r1", category: "reading", title: "限时篇: C17-Test4-Passage1", completed: false },
      { id: "03-r2", category: "reading", title: "精读篇: C9-Test3-Passage2", focus: "重点: 匹配特征", completed: false },
      { id: "03-l1", category: "listening", title: "听力训练: C16-Test1-Part2", completed: false },
      { id: "03-l2", category: "listening", title: "听力训练: C14-Test4-Section2", completed: false },
      { id: "03-w1", category: "writing", title: "写作 Task 1: C5-Test1-Task1", completed: false },
      { id: "03-s1", category: "speaking", title: "口语 P1: 爱好 & 体育项目", completed: false },
      { id: "03-s2", category: "speaking", title: "口语 P2: 喜欢的城市", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-04",
    dayOfWeek: "周四",
    isMockDay: false,
    tasks: [
      { id: "04-r1", category: "reading", title: "限时篇: C20-Test1-Passage1", completed: false },
      { id: "04-r2", category: "reading", title: "精读篇: C15-Test3-Passage3", focus: "重点: 难解的释义", completed: false },
      { id: "04-l1", category: "listening", title: "听力训练: C14-Test2-Part1", completed: false },
      { id: "04-l2", category: "listening", title: "听力训练: C15-Test3-Part1", completed: false },
      { id: "04-w1", category: "writing", title: "写作 Task 2: C8-Test3-Task2", completed: false },
      { id: "04-s1", category: "speaking", title: "口语 P1: 家乡 & 生命阶段", completed: false },
      { id: "04-s2", category: "speaking", title: "口语 P2: 动物故事", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-05",
    dayOfWeek: "周五",
    isMockDay: false,
    tasks: [
      { id: "05-r1", category: "reading", title: "限时篇: C13-Test3-Passage1", completed: false },
      { id: "05-r2", category: "reading", title: "精读篇: C19-Test2-Passage2", focus: "重点: Passage 3 同义替换", completed: false },
      { id: "05-l1", category: "listening", title: "听力训练: C17-Test3-Part2", completed: false },
      { id: "05-l2", category: "listening", title: "听力训练: C19-Test2-Part3", completed: false },
      { id: "05-w1", category: "writing", title: "写作 Task 1: C18-Test2-Task1", completed: false },
      { id: "05-s1", category: "speaking", title: "口语 P1: 汽车 & 儿童活动", completed: false },
      { id: "05-s2", category: "speaking", title: "口语 P2: 安静的地方", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-06",
    dayOfWeek: "周六",
    isMockDay: false,
    tasks: [
      { id: "06-r1", category: "reading", title: "限时篇: C18-Test4-Passage1", completed: false },
      { id: "06-r2", category: "reading", title: "精读篇: C17-Test4-Passage3", focus: "重点: 抽象概念", completed: false },
      { id: "06-l1", category: "listening", title: "听力训练: C20-Test3-Part2", completed: false },
      { id: "06-l2", category: "listening", title: "听力训练: C19-Test1-Part2", completed: false },
      { id: "06-w1", category: "writing", title: "写作 Task 2: C20-Test4-Task2", completed: false },
      { id: "06-s1", category: "speaking", title: "口语 P1: 步行 & 建筑", completed: false },
      { id: "06-s2", category: "speaking", title: "口语 P2: 喜欢的电视节目", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-07",
    dayOfWeek: "周日",
    isMockDay: true,
    tasks: [
      { id: "07-r1", category: "mock", title: "完整模考阅读: C19-Test1", completed: false },
      { id: "07-l1", category: "mock", title: "完整模考听力: C19-Test1", completed: false },
      { id: "07-w1", category: "mock", title: "模考写作 & 模考复盘", completed: false }
    ],
    reviewPoints: []
  },
  {
    dateString: "2026-06-08",
    dayOfWeek: "周一",
    isMockDay: false,
    tasks: [
      { id: "08-r1", category: "reading", title: "限时篇: C16-Test1-Passage2", completed: false },
      { id: "08-r2", category: "reading", title: "精读篇: C17-Test4-Passage3", focus: "重点: 作者的态度、概念释义", completed: false },
      { id: "08-l1", category: "listening", title: "听力训练: C8-Test3-Section4", completed: false },
      { id: "08-l2", category: "listening", title: "听力训练: C10-Test2-Part1", completed: false },
      { id: "08-w1", category: "writing", title: "写作 Task 1: C8-Test4-Task1", completed: false },
      { id: "08-s1", category: "speaking", title: "口语 P1: 手表 & 电影/影院", completed: false },
      { id: "08-s2", category: "speaking", title: "口语 P2: 在团队中工作", completed: false },
      { id: "08-v1", category: "review", title: "🔁 复盘: Passage3 错题分析表", completed: false }
    ],
    reviewPoints: ["Passage3 错题分析"]
  },
  {
    dateString: "2026-06-09",
    dayOfWeek: "周二",
    isMockDay: false,
    tasks: [
      { id: "09-r1", category: "reading", title: "限时篇: C16-Test4-Passage1", completed: false },
      { id: "09-r2", category: "reading", title: "精读篇: C12-Test8-Passage3", focus: "重点: 段落匹配、摘要替换", completed: false },
      { id: "09-l1", category: "listening", title: "听力训练: C7-Test1-Section4", completed: false },
      { id: "09-l2", category: "listening", title: "听力训练: C14-Test4-Section1", completed: false },
      { id: "09-w1", category: "writing", title: "写作 Task 2: 0455 新闻媒体的重要性及影响", completed: false },
      { id: "09-s1", category: "speaking", title: "口语 P1: 傍晚 & 购物", completed: false },
      { id: "09-s2", category: "speaking", title: "口语 P2: 环保法律", completed: false },
      { id: "09-v1", category: "review", title: "🔁 复盘: 听力S4 精听", completed: false }
    ],
    reviewPoints: ["听力S4 精听训练"]
  },
  {
    dateString: "2026-06-10",
    dayOfWeek: "周三",
    isMockDay: false,
    tasks: [
      { id: "10-r1", category: "reading", title: "限时篇: C15-Test3-Passage2", completed: false },
      { id: "10-r2", category: "reading", title: "精读篇: C7-Test1-Passage3", focus: "重点: 难句、作者观点", completed: false },
      { id: "10-l1", category: "listening", title: "听力训练: C19-Test4-Part1", completed: false },
      { id: "10-l2", category: "listening", title: "听力训练: C18-Test2-Part1", completed: false },
      { id: "10-w1", category: "writing", title: "写作 Task 1: C20-Test4-Task1", completed: false },
      { id: "10-s1", category: "speaking", title: "口语 P1: 歌唱 & 公园", completed: false },
      { id: "10-s2", category: "speaking", title: "口语 P2: 乐于助人的人", completed: false },
      { id: "10-v1", category: "review", title: "🔁 复盘: 阅读同义替换整理", completed: false }
    ],
    reviewPoints: ["阅读同义替换整理"]
  },
  {
    dateString: "2026-06-11",
    dayOfWeek: "周四",
    isMockDay: false,
    tasks: [
      { id: "11-r1", category: "reading", title: "限时篇: C6-Test1-Passage1", completed: false },
      { id: "11-r2", category: "reading", title: "精读篇: C18-Test3-Passage2", focus: "重点: 匹配信息、逻辑链", completed: false },
      { id: "11-l1", category: "listening", title: "听力训练: C14-Test3-Section4", completed: false },
      { id: "11-l2", category: "listening", title: "听力训练: C13-Test3-Part1", completed: false },
      { id: "11-w1", category: "writing", title: "写作 Task 2: 0389 道路安全处罚方式", completed: false },
      { id: "11-s1", category: "speaking", title: "口语 P1: 宠物 & 笑话和喜剧", completed: false },
      { id: "11-s2", category: "speaking", title: "口语 P2: 发挥想象力的人", completed: false },
      { id: "11-v1", category: "review", title: "🔁 复盘: Passage3 长难句拆解", completed: false }
    ],
    reviewPoints: ["Passage3 长难句拆解"]
  },
  {
    dateString: "2026-06-12",
    dayOfWeek: "周五",
    isMockDay: false,
    tasks: [
      { id: "12-r1", category: "reading", title: "限时篇: C15-Test4-Passage3", completed: false },
      { id: "12-r2", category: "reading", title: "精读篇: C17-Test2-Passage2", focus: "重点: 态度、隐藏含义", completed: false },
      { id: "12-l1", category: "listening", title: "听力训练: C15-Test3-Section2", completed: false },
      { id: "12-l2", category: "listening", title: "听力训练: C12-Test8-Section1", completed: false },
      { id: "12-w1", category: "writing", title: "写作 Task 1: 40494 航班取消投诉", completed: false },
      { id: "12-s1", category: "speaking", title: "口语 P1: 运动队 & 整洁", completed: false },
      { id: "12-s2", category: "speaking", title: "口语 P2: 给别人建议", completed: false },
      { id: "12-v1", category: "review", title: "🔁 复盘: 听力场景词整理", completed: false }
    ],
    reviewPoints: ["听力场景词整理"]
  },
  {
    dateString: "2026-06-13",
    dayOfWeek: "周六",
    isMockDay: false,
    tasks: [
      { id: "13-r1", category: "reading", title: "限时篇: C7-Test3-Passage2", completed: false },
      { id: "13-r2", category: "reading", title: "精读篇: C9-Test1-Passage3", focus: "重点: 推理、概念释义", completed: false },
      { id: "13-l1", category: "listening", title: "听力训练: C15-Test1-Part2", completed: false },
      { id: "13-l2", category: "listening", title: "听力训练: C10-Test3-Section3", completed: false },
      { id: "13-w1", category: "writing", title: "写作 Task 2: 0101 广告对个性的影响", completed: false },
      { id: "13-s1", category: "speaking", title: "口语 P1: 教师", completed: false },
      { id: "13-s2", category: "speaking", title: "口语 P2: 特别场合的食物", completed: false },
      { id: "13-v1", category: "review", title: "🔁 复盘: 阅读错题分析表", completed: false }
    ],
    reviewPoints: ["阅读错题分析表"]
  },
  {
    dateString: "2026-06-14",
    dayOfWeek: "周日",
    isMockDay: true,
    tasks: [
      { id: "14-r1", category: "mock", title: "完整模考阅读: C18-测试3", completed: false },
      { id: "14-l1", category: "mock", title: "完整模考听力: C18-测试3", completed: false },
      { id: "14-w1", category: "mock", title: "模考写作模考复盘", completed: false },
      { id: "14-s1", category: "speaking", title: "口语 P1: 衣服", completed: false },
      { id: "14-s2", category: "speaking", title: "口语 P2: 近期看过的电影", completed: false }
    ],
    reviewPoints: ["模考复盘与全套总结"]
  },
  {
    dateString: "2026-06-15",
    dayOfWeek: "周一",
    isMockDay: false,
    tasks: [
      { id: "15-r1", category: "reading", title: "限时篇: C17-Test1-Passage3", completed: false },
      { id: "15-r2", category: "reading", title: "精读篇: C15-Test3-Passage3", focus: "重点: 作者立场、难解的释义", completed: false },
      { id: "15-l1", category: "listening", title: "听力训练: C8-Test2-Section4", completed: false },
      { id: "15-l2", category: "listening", title: "听力训练: C13-Test3-Section2", completed: false },
      { id: "15-w1", category: "writing", title: "写作 Task 1: 40185 国际学生人数", completed: false },
      { id: "15-s1", category: "speaking", title: "口语 P1: 旅行", completed: false },
      { id: "15-s2", category: "speaking", title: "口语 P2: 最近改变的计划", completed: false },
      { id: "15-v1", category: "review", title: "🔁 复盘: 高频替换整理", completed: false }
    ],
    reviewPoints: ["高频替换词整理"]
  },
  {
    dateString: "2026-06-16",
    dayOfWeek: "周二",
    isMockDay: false,
    tasks: [
      { id: "16-r1", category: "reading", title: "限时篇: C12-Test8-Passage2", completed: false },
      { id: "16-r2", category: "reading", title: "精读篇: C20-Test2-Passage2", focus: "重点: 科学逻辑、段落关系", completed: false },
      { id: "16-l1", category: "listening", title: "听力训练: C11-Test3-Section2", completed: false },
      { id: "16-l2", category: "listening", title: "听力训练: C6-Test4-Section4", completed: false },
      { id: "16-w1", category: "writing", title: "写作 Task 2: 0129 中学教育内容", completed: false },
      { id: "16-s1", category: "speaking", title: "口语 P1: 决策", completed: false },
      { id: "16-s2", category: "speaking", title: "口语 P2: 重要决定", completed: false },
      { id: "16-v1", category: "review", title: "🔁 复盘: Passage3 概念替换", completed: false }
    ],
    reviewPoints: ["Passage3 概念替换词整理"]
  },
  {
    dateString: "2026-06-17",
    dayOfWeek: "周三",
    isMockDay: false,
    tasks: [
      { id: "17-r1", category: "reading", title: "限时篇: C15-Test2-Passage3", completed: false },
      { id: "17-r2", category: "reading", title: "精读篇: C19-Test2-Passage1", focus: "重点: 逻辑映射", completed: false },
      { id: "17-l1", category: "listening", title: "听力训练: C13-Test4-Section3", completed: false },
      { id: "17-l2", category: "listening", title: "听力训练: C20-Test3-Part4", completed: false },
      { id: "17-w1", category: "writing", title: "写作 Task 1: 40197 气温变化", completed: false },
      { id: "17-s1", category: "speaking", title: "口语 P1: 沟通", completed: false },
      { id: "17-s2", category: "speaking", title: "口语 P2: 医疗行业的人", completed: false },
      { id: "17-v1", category: "review", title: "🔁 复盘: 听力Section4 精听", completed: false }
    ],
    reviewPoints: ["听力S4精听与场景拼写"]
  },
  {
    dateString: "2026-06-18",
    dayOfWeek: "周四",
    isMockDay: false,
    tasks: [
      { id: "18-r1", category: "reading", title: "限时篇: C11-Test4-Passage1", completed: false },
      { id: "18-r2", category: "reading", title: "精读篇: C9-Test3-Passage3", focus: "重点: 抽象概念", completed: false },
      { id: "18-l1", category: "listening", title: "听力训练: C8-Test1-Part4", completed: false },
      { id: "18-l2", category: "listening", title: "听力训练: C15-Test4-Section3", completed: false },
      { id: "18-w1", category: "writing", title: "写作 Task 2: 0313 网购趋势", completed: false },
      { id: "18-s1", category: "speaking", title: "口语 P1: 网上购物", completed: false },
      { id: "18-s2", category: "speaking", title: "口语 P2: 快乐活动", completed: false },
      { id: "18-v1", category: "review", title: "🔁 复盘: 阅读定位问题复盘", completed: false }
    ],
    reviewPoints: ["阅读快速定位能力复盘"]
  },
  {
    dateString: "2026-06-19",
    dayOfWeek: "周五",
    isMockDay: false,
    tasks: [
      { id: "19-r1", category: "reading", title: "限时篇: C19-Test1-Passage1", completed: false },
      { id: "19-r2", category: "reading", title: "精读篇: C12-Test6-Passage3", focus: "重点: 推理、意见匹配", completed: false },
      { id: "19-l1", category: "listening", title: "听力训练: C7-Test2-Section2", completed: false },
      { id: "19-l2", category: "listening", title: "听力训练: C19-Test2-Part4", completed: false },
      { id: "19-w1", category: "writing", title: "写作 Task 1: C11-Test1-Task1", completed: false },
      { id: "19-s1", category: "speaking", title: "口语 P1: 工作", completed: false },
      { id: "19-s2", category: "speaking", title: "口语 P2: 有趣视频", completed: false },
      { id: "19-v1", category: "review", title: "🔁 复盘: Task1 overview 训练", completed: false }
    ],
    reviewPoints: ["Task 1 Overview段落结构精炼"]
  },
  {
    dateString: "2026-06-20",
    dayOfWeek: "周六",
    isMockDay: false,
    tasks: [
      { id: "20-r1", category: "reading", title: "限时篇: C7-Test1-Passage2", completed: false },
      { id: "20-r2", category: "reading", title: "精读篇: C19-Test1-Passage3", focus: "重点: 隐藏的态度", completed: false },
      { id: "20-l1", category: "listening", title: "听力训练: C8-Test4-Section4", completed: false },
      { id: "20-l2", category: "listening", title: "听力训练: C14-Test2-Part2", completed: false },
      { id: "20-w1", category: "writing", title: "写作 Task 2: C15-Test3-Task2", completed: false },
      { id: "20-s1", category: "speaking", title: "口语 P1: 校园", completed: false },
      { id: "20-s2", category: "speaking", title: "口语 P2: 体育赛事", completed: false },
      { id: "20-v1", category: "review", title: "🔁 复盘: 高频concept paraphrase", completed: false }
    ],
    reviewPoints: ["考官高频Concept Paraphrase整理"]
  },
  {
    dateString: "2026-06-21",
    dayOfWeek: "周日",
    isMockDay: true,
    tasks: [
      { id: "21-r1", category: "mock", title: "完整模考阅读: C20-测试1", completed: false },
      { id: "21-l1", category: "mock", title: "完整模考听力: C20-测试1", completed: false },
      { id: "21-w1", category: "mock", title: "模考写作与复盘", completed: false },
      { id: "21-s1", category: "speaking", title: "口语 P1: 技术", completed: false },
      { id: "21-s2", category: "speaking", title: "口语 P2: 环境问题", completed: false }
    ],
    reviewPoints: ["模考全面漏洞剖析"]
  },
  {
    dateString: "2026-06-22",
    dayOfWeek: "周一",
    isMockDay: false,
    tasks: [
      { id: "22-r1", category: "reading", title: "限时篇: C13-Test4-Passage1", completed: false },
      { id: "22-r2", category: "reading", title: "精读篇: C20-Test3-Passage2", focus: "重点: 摘要完成", completed: false },
      { id: "22-l1", category: "listening", title: "听力训练: C16-Test3-Part2", completed: false },
      { id: "22-l2", category: "listening", title: "听力训练: C19-Test4-Part3", completed: false },
      { id: "22-w1", category: "writing", title: "写作 Task 1: 40181 报考大学因素", completed: false },
      { id: "22-s1", category: "speaking", title: "口语 P1: 大学", completed: false },
      { id: "22-s2", category: "speaking", title: "口语 P2: 航空旅行", completed: false },
      { id: "22-v1", category: "review", title: "🔁 复盘: 阅读错题表", completed: false }
    ],
    reviewPoints: ["阅读各题型错题总结"]
  },
  {
    dateString: "2026-06-23",
    dayOfWeek: "周二",
    isMockDay: false,
    tasks: [
      { id: "23-r1", category: "reading", title: "限时篇: C10-Test2-Passage2", completed: false },
      { id: "23-r2", category: "reading", title: "精读篇: C14-Test2-Passage3", focus: "重点: 难解的释义", completed: false },
      { id: "23-l1", category: "listening", title: "听力训练: C18-Test2-Part4", completed: false },
      { id: "23-l2", category: "listening", title: "听力训练: C20-Test4-Part2", completed: false },
      { id: "23-w1", category: "writing", title: "写作 Task 2: 0083 自然环境旅游影响", completed: false },
      { id: "23-s1", category: "speaking", title: "口语 P1: 环境", completed: false },
      { id: "23-s2", category: "speaking", title: "口语 P2: 旅游地点", completed: false },
      { id: "23-v1", category: "review", title: "🔁 复盘: Passage3 精读复盘", completed: false }
    ],
    reviewPoints: ["Passage3 核心词和精读段落分析"]
  },
  {
    dateString: "2026-06-24",
    dayOfWeek: "周三",
    isMockDay: false,
    tasks: [
      { id: "24-r1", category: "reading", title: "限时篇: C14-Test4-Passage2", completed: false },
      { id: "24-r2", category: "reading", title: "精读篇: C15-Test1-Passage3", focus: "重点: 概念理解", completed: false },
      { id: "24-l1", category: "listening", title: "听力训练: C19-Test1-Part4", completed: false },
      { id: "24-l2", category: "listening", title: "听力训练: C8-Test3-Section1", completed: false },
      { id: "24-w1", category: "writing", title: "写作 Task 1: 40497 家电统计", completed: false },
      { id: "24-s1", category: "speaking", title: "口语 P1: 运动的", completed: false },
      { id: "24-s2", category: "speaking", title: "口语 P2: 艺术课程", completed: false },
      { id: "24-v1", category: "review", title: "🔁 复盘: 高频替换回顾", completed: false }
    ],
    reviewPoints: ["核心词替换与考官思路对比"]
  },
  {
    dateString: "2026-06-25",
    dayOfWeek: "周四",
    isMockDay: false,
    tasks: [
      { id: "25-r1", category: "reading", title: "限时篇: C17-Test2-Passage1", completed: false },
      { id: "25-r2", category: "reading", title: "精读篇: C20-Test1-Passage2", focus: "重点: 逻辑关系", completed: false },
      { id: "25-l1", category: "listening", title: "听力训练: C12-Test7-Section1", completed: false },
      { id: "25-l2", category: "listening", title: "听力训练: C11-Test3-Section4", completed: false },
      { id: "25-w1", category: "writing", title: "写作 Task 2: C9-Test3-Task2", completed: false },
      { id: "25-s1", category: "speaking", title: "口语 P1: 学校", completed: false },
      { id: "25-s2", category: "speaking", title: "口语 P2: 科技发展", completed: false },
      { id: "25-v1", category: "review", title: "🔁 复盘: Task2 模板定型", completed: false }
    ],
    reviewPoints: ["Task 2 核心句型、逻辑模板成型"]
  },
  {
    dateString: "2026-06-26",
    dayOfWeek: "周五",
    isMockDay: false,
    tasks: [
      { id: "26-r1-f", category: "reading", title: "限时篇: C16-Test3-Passage3", completed: false },
      { id: "26-r2-f", category: "reading", title: "精读篇: C15-Test4-Passage2", focus: "重点: 最终Passage3 复盘", completed: false },
      { id: "26-l1-f", category: "listening", title: "听力训练: C12-Test5-Section1", completed: false },
      { id: "26-l2-f", category: "listening", title: "听力训练: C14-Test4-Section4", completed: false },
      { id: "26-w1-f", category: "writing", title: "写作 Task 1: 40188 被赡养人数统计", completed: false },
      { id: "26-s1-f", category: "speaking", title: "口语 P1: 未来计划", completed: false },
      { id: "26-s2-f", category: "speaking", title: "口语 P2: 成功的人", completed: false },
      { id: "26-v1-f", category: "review", title: "🔁 最终复盘: 错题总整理、高频替换总复习、S4高频词、Task2模板整理", completed: false }
    ],
    reviewPoints: ["阅读错题总整理", "高频替换总复习", "Section 4 听写高频词", "Task 2 开头结尾模板整理"]
  }
];
