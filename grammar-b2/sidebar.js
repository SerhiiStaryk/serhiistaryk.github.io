// ============================================================================
// RENDER SIDEBAR NAVIGATION
// ============================================================================

import { GRAMMAR_TOPICS } from './constants.js';

export function renderSidebar(state) {
  const nav = document.getElementById('topicNav');

  nav.innerHTML = GRAMMAR_TOPICS.map((topic) => {
    const isActive =
      !state.onlyUseItRight &&
      !state.searchQuery &&
      state.currentTopicId === topic.id;
    const isDone = state.completedTopics.includes(topic.id);

    return `
                    <button onclick="selectTopic('${topic.id}')"
                        class="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-all group ${
                          isActive
                            ? 'bg-indigo-50 text-indigo-900 font-semibold shadow-2xs ring-1 ring-indigo-200/70'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }">
                        <span class="w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-emerald-500 text-white'
                            : isActive
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                        }">
                            ${isDone ? '✓' : topic.number}
                        </span>
                        <div class="min-w-0 flex-1">
                            <div class="text-sm truncate">${topic.title}</div>
                            <div class="text-[11px] text-slate-400 truncate">${topic.badge}</div>
                        </div>
                    </button>
                `;
  }).join('');
}
