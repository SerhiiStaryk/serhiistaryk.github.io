import { GRAMMAR_TOPICS } from './constants.js';
import { escapeHtml, highlightText } from './utils.js';

// ============================================================================
// MAIN CONTENT RENDERER (TOPIC VIEW, SEARCH VIEW, OR USE-IT-RIGHT VIEW)
// ============================================================================

export function renderContent({
  state,
  renderSection,
  renderQuiz,
  renderUseItRightBox,
}) {
  const container = document.getElementById('contentContainer');

  // 1. "Only Use it right!" global view
  if (state.onlyUseItRight) {
    const allTips = [];
    GRAMMAR_TOPICS.forEach((t) => {
      t.sections.forEach((s) => {
        if (s.type === 'use-it-right') {
          allTips.push({ topic: t, section: s });
        }
      });
    });

    container.innerHTML = `
                    <div class="space-y-6 fade-in">
                        <div class="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <span class="text-xs font-bold uppercase tracking-wider text-amber-600">Зведена шпаргалка винятків</span>
                                <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Усі поради «Use it right!»</h2>
                                <p class="text-sm text-slate-500 mt-1">Найважливіші граматичні нюанси та типові помилки рівня B2 з усіх розділів.</p>
                            </div>
                            <button onclick="toggleUseItRightFilter()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors">
                                ← Повернутися до тем
                            </button>
                        </div>
                        <div class="space-y-6">
                            ${allTips
                              .map(
                                (item) => `
                                <div>
                                    <div class="flex items-center justify-between mb-2">
                                        <span class="text-xs font-bold text-indigo-600 uppercase tracking-wider">Модуль ${item.topic.number}: ${item.topic.title}</span>
                                        <button onclick="selectTopic('${item.topic.id}')" class="text-xs text-slate-500 hover:text-indigo-600 underline">Перейти до теми →</button>
                                    </div>
                                    ${renderUseItRightBox(item.section.tips, item.section.topicTitle, state.searchQuery)}
                                </div>
                            `,
                              )
                              .join('')}
                        </div>
                    </div>
                `;
    return;
  }

  // 2. Global Search View
  const q = state.searchQuery.trim().toLowerCase();
  if (q.length > 0) {
    const matchedTopics = GRAMMAR_TOPICS.filter((t) =>
      JSON.stringify(t).toLowerCase().includes(q),
    );
    container.innerHTML = `
                    <div class="space-y-6 fade-in">
                        <div class="flex items-center justify-between">
                            <div>
                                <h2 class="text-xl font-extrabold text-slate-900">Результати пошуку: «${escapeHtml(state.searchQuery)}»</h2>
                                <p class="text-xs text-slate-500 mt-0.5">Знайдено модулів: ${matchedTopics.length}</p>
                            </div>
                        </div>
                        ${
                          matchedTopics.length === 0
                            ? `
                            <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                                <p class="text-slate-500 text-sm">Нічого не знайдено. Спробуйте інше ключове слово (наприклад: <em>perfect, modal, gerund, unless, causative</em>).</p>
                            </div>
                        `
                            : matchedTopics
                                .map(
                                  (topic) => `
                            <div class="space-y-4 pt-4 border-t border-slate-200 first:border-0 first:pt-0">
                                <div class="flex items-center justify-between">
                                    <h3 class="text-lg font-extrabold text-indigo-900">${topic.number}. ${highlightText(topic.title, state.searchQuery)}</h3>
                                    <button onclick="selectTopic('${topic.id}')" class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                                        Відкрити модуль →
                                    </button>
                                </div>
                                <div class="space-y-4">
                                    ${topic.sections.map((sec) => renderSection(sec)).join('')}
                                </div>
                            </div>
                        `,
                                )
                                .join('')
                        }
                    </div>
                `;
    return;
  }

  // 3. Standard Single Topic View
  const topicIndex = GRAMMAR_TOPICS.findIndex(
    (t) => t.id === state.currentTopicId,
  );
  const topic = GRAMMAR_TOPICS[topicIndex] || GRAMMAR_TOPICS[0];
  const isCompleted = state.completedTopics.includes(topic.id);
  const prevTopic = topicIndex > 0 ? GRAMMAR_TOPICS[topicIndex - 1] : null;
  const nextTopic =
    topicIndex < GRAMMAR_TOPICS.length - 1
      ? GRAMMAR_TOPICS[topicIndex + 1]
      : null;

  container.innerHTML = `
                <div class="space-y-6 fade-in">
                    <!-- Topic Header -->
                    <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-2xs">
                        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <div class="flex items-center gap-2 mb-2">
                                    <span class="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-mono text-xs font-bold border border-indigo-100">
                                        Модуль ${topic.number}
                                    </span>
                                    <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                                        ${escapeHtml(topic.badge)}
                                    </span>
                                </div>
                                <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">${escapeHtml(topic.title)}</h2>
                                <p class="text-sm text-slate-500 mt-1">${escapeHtml(topic.subtitle)}</p>
                            </div>

                            <button onclick="toggleTopicCompleted('${topic.id}')"
                                class="self-start md:self-center px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all border ${
                                  isCompleted
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-emerald-700'
                                }">
                                <span>${isCompleted ? '✓ Вивчено' : '○ Позначити як вивчене'}</span>
                            </button>
                        </div>

                        <!-- Study Mode Tabs -->
                        <div class="flex items-center gap-2 mt-6 pt-5 border-t border-slate-100">
                            <button onclick="switchTab('theory')"
                                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                                  state.activeTab === 'theory'
                                    ? 'bg-slate-900 text-white shadow-2xs'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }">
                                📖 Теорія та приклади
                            </button>
                            <button onclick="switchTab('quiz')"
                                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                                  state.activeTab === 'quiz'
                                    ? 'bg-indigo-600 text-white shadow-2xs'
                                    : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                                }">
                                <span>🎯 Перевірка знань</span>
                                <span class="px-1.5 py-0.2 rounded-md text-[11px] ${state.activeTab === 'quiz' ? 'bg-white/20 text-white' : 'bg-indigo-200/70 text-indigo-900'}">
                                    ${topic.quiz.length}
                                </span>
                            </button>
                        </div>
                    </div>

                    <!-- Tab Content -->
                    ${
                      state.activeTab === 'theory'
                        ? `<div class="space-y-6">${topic.sections.map((sec) => renderSection(sec)).join('')}</div>`
                        : renderQuiz(topic)
                    }

                    <!-- Next / Previous Topic Footer -->
                    <div class="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-200">
                        ${
                          prevTopic
                            ? `
                            <button onclick="selectTopic('${prevTopic.id}')" class="px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-left transition-all group">
                                <div class="text-[11px] text-slate-400">← Попередня тема</div>
                                <div class="text-sm font-bold text-slate-800 group-hover:text-indigo-600">${prevTopic.number}. ${prevTopic.title}</div>
                            </button>
                        `
                            : '<div></div>'
                        }
                        ${
                          nextTopic
                            ? `
                            <button onclick="selectTopic('${nextTopic.id}')" class="px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-right transition-all group">
                                <div class="text-[11px] text-slate-400">Наступна тема →</div>
                                <div class="text-sm font-bold text-slate-800 group-hover:text-indigo-600">${nextTopic.number}. ${nextTopic.title}</div>
                            </button>
                        `
                            : ''
                        }
                    </div>
                </div>
            `;
}
