import { GRAMMAR_TOPICS } from './constants.js';
import { renderContent } from './content.js';
import {
  renderConditionalsTable,
  renderMixedDiagram,
  renderModalsCards,
  renderPassiveComparison,
  renderReportedOverview,
  renderReportedQuestions,
  renderReportingVerbs,
  renderTable,
  renderTensesGrid,
  renderUseItRightBox,
  renderVerbLists,
} from './section.js';
import { renderSidebar } from './sidebar.js';
import { escapeHtml } from './utils.js';

// ============================================================================
// APPLICATION STATE & PERSISTENCE
// ============================================================================
let state = {
  currentTopicId: 'present-tenses',
  activeTab: 'theory', // 'theory' | 'quiz'
  searchQuery: '',
  onlyUseItRight: false,
  completedTopics: JSON.parse(
    localStorage.getItem('b2_grammar_completed') || '[]',
  ),
  quizAnswers: {}, // { topicId: { qIndex: selectedOptionIndex } }
  modalReveal: {}, // { 'CAN-1': true } for interactive self-testing on modal cards
};

function saveCompleted() {
  localStorage.setItem(
    'b2_grammar_completed',
    JSON.stringify(state.completedTopics),
  );
  updateProgressUI();
}

function toggleTopicCompleted(topicId) {
  const idx = state.completedTopics.indexOf(topicId);

  if (idx === -1) {
    state.completedTopics.push(topicId);
  } else {
    state.completedTopics.splice(idx, 1);
  }

  saveCompleted();
  renderSidebar(state);
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
}

function updateProgressUI() {
  const total = GRAMMAR_TOPICS.length;
  const done = state.completedTopics.length;
  const pct = Math.round((done / total) * 100);

  document.getElementById('progressText').textContent =
    `${pct}% (${done}/${total})`;
  document.getElementById('progressBar').style.width = `${pct}%`;
  document.getElementById('mobileProgressBadge').textContent =
    `${done}/${total} вивчено`;
}

function selectTopic(topicId) {
  state.currentTopicId = topicId;
  state.activeTab = 'theory';
  state.onlyUseItRight = false;
  state.searchQuery = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('clearSearchBtn').classList.add('hidden');

  updateFilterBtnUI();
  closeMobileSidebar();
  renderSidebar(state);
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleAllModalHints() {
  const anyHidden = Object.values(state.modalReveal).some((v) => v === true);

  const modalsSection = GRAMMAR_TOPICS.find((t) => t.id === 'modals')
    .sections[0];

  modalsSection.modals.forEach((m) => {
    m.pairs.forEach((p) => {
      state.modalReveal[`${m.verb}-${p.num}`] = !anyHidden;
    });
  });

  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
}

// ============================================================================
// QUIZ RENDERER
// ============================================================================
function renderQuiz(topic) {
  const answers = state.quizAnswers[topic.id] || {};
  const totalQ = topic.quiz.length;
  const answeredCount = Object.keys(answers).length;
  let score = 0;
  topic.quiz.forEach((q, idx) => {
    if (answers[idx] === q.correct) score++;
  });

  return `
                <div class="space-y-5 fade-in">
                    <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
                        <div>
                            <h3 class="font-bold text-slate-900 text-base">Самоперевірка по темі: ${escapeHtml(topic.title)}</h3>
                            <p class="text-xs text-slate-500 mt-0.5">Оберіть правильний варіант відповіді, щоб перевірити знання правил та винятків.</p>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-sm font-bold px-3.5 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                                Результат: ${score} / ${totalQ}
                            </span>
                            ${
                              answeredCount > 0
                                ? `
                                <button onclick="resetTopicQuiz('${topic.id}')" class="text-xs font-semibold text-slate-500 hover:text-slate-800 underline">
                                    Пройти знову
                                </button>
                            `
                                : ''
                            }
                        </div>
                    </div>

                    ${topic.quiz
                      .map((q, qIdx) => {
                        const userChoice = answers[qIdx];
                        const isAnswered = userChoice !== undefined;
                        return `
                            <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
                                <div class="flex items-start gap-3">
                                    <span class="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                        ${qIdx + 1}
                                    </span>
                                    <h4 class="font-semibold text-slate-900 text-base leading-snug">${escapeHtml(q.q)}</h4>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-10">
                                    ${q.options
                                      .map((opt, oIdx) => {
                                        let btnClass =
                                          'border-slate-200 bg-slate-50/70 hover:bg-indigo-50/60 hover:border-indigo-300 text-slate-800';
                                        if (isAnswered) {
                                          if (oIdx === q.correct) {
                                            btnClass =
                                              'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-500';
                                          } else if (oIdx === userChoice) {
                                            btnClass =
                                              'border-rose-400 bg-rose-50 text-rose-950';
                                          } else {
                                            btnClass =
                                              'border-slate-100 bg-slate-50/40 text-slate-400';
                                          }
                                        }
                                        return `
                                            <button onclick="answerQuiz('${topic.id}', ${qIdx}, ${oIdx})"
                                                class="text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 ${btnClass}">
                                                <span>${escapeHtml(opt)}</span>
                                                ${isAnswered && oIdx === q.correct ? '<span class="text-emerald-600 font-bold">✓</span>' : ''}
                                                ${isAnswered && oIdx === userChoice && oIdx !== q.correct ? '<span class="text-rose-600 font-bold">✕</span>' : ''}
                                            </button>
                                        `;
                                      })
                                      .join('')}
                                </div>
                                ${
                                  isAnswered
                                    ? `
                                    <div class="sm:ml-10 p-3.5 rounded-xl text-xs leading-relaxed ${
                                      userChoice === q.correct
                                        ? 'bg-emerald-50/80 border border-emerald-200 text-emerald-900'
                                        : 'bg-amber-50/80 border border-amber-200 text-amber-950'
                                    }">
                                        <span class="font-bold">Пояснення:</span> ${escapeHtml(q.explanation)}
                                    </div>
                                `
                                    : ''
                                }
                            </div>
                        `;
                      })
                      .join('')}
                </div>
            `;
}

function answerQuiz(topicId, qIdx, oIdx) {
  if (!state.quizAnswers[topicId]) state.quizAnswers[topicId] = {};
  state.quizAnswers[topicId][qIdx] = oIdx;
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
}

function resetTopicQuiz(topicId) {
  delete state.quizAnswers[topicId];
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
}

// ============================================================================
// RENDER SECTION DISPATCHER
// ============================================================================
function renderSection(sec) {
  switch (sec.type) {
    case 'tenses-grid':
      return renderTensesGrid(sec.items, state.searchQuery);
    case 'use-it-right':
      return renderUseItRightBox(sec.tips, sec.topicTitle, state.searchQuery);
    case 'table':
      return renderTable(sec.headers, sec.rows, state.searchQuery);
    case 'modals-cards':
      return renderModalsCards(sec.modals, state.searchQuery);
    case 'verb-lists':
      return renderVerbLists(sec.categories, state.searchQuery);
    case 'conditionals-table':
      return renderConditionalsTable(sec.items, state.searchQuery);
    case 'mixed-diagram':
      return renderMixedDiagram();
    case 'reported-overview':
      return renderReportedOverview(state.searchQuery);
    case 'reported-questions':
      return renderReportedQuestions();
    case 'reporting-verbs':
      return renderReportingVerbs(state.searchQuery);
    case 'passive-comparison':
      return renderPassiveComparison(state.searchQuery);
    default:
      return '';
  }
}

function switchTab(tab) {
  state.activeTab = tab;
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
}

function toggleUseItRightFilter() {
  state.onlyUseItRight = !state.onlyUseItRight;
  if (state.onlyUseItRight) {
    state.searchQuery = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('clearSearchBtn').classList.add('hidden');
  }
  updateFilterBtnUI();
  renderSidebar(state);
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
}

function updateFilterBtnUI() {
  const btn = document.getElementById('useItRightFilterBtn');
  if (state.onlyUseItRight) {
    btn.className =
      'px-3.5 py-2.5 rounded-xl text-xs font-bold border border-amber-500 bg-amber-400 text-amber-950 shadow-2xs flex items-center gap-1.5';
  } else {
    btn.className =
      'px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100 transition-colors flex items-center gap-1.5';
  }
}

// ============================================================================
// MOBILE DRAWER & EVENT LISTENERS
// ============================================================================
function openMobileSidebar() {
  document.getElementById('sidebar').classList.remove('-translate-x-full');
  document.getElementById('sidebarOverlay').classList.remove('hidden');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.add('-translate-x-full');
  document.getElementById('sidebarOverlay').classList.add('hidden');
}

document
  .getElementById('mobileMenuBtn')
  .addEventListener('click', openMobileSidebar);
document
  .getElementById('closeSidebarBtn')
  .addEventListener('click', closeMobileSidebar);
document
  .getElementById('sidebarOverlay')
  .addEventListener('click', closeMobileSidebar);

document
  .getElementById('useItRightFilterBtn')
  .addEventListener('click', toggleUseItRightFilter);

const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');

searchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  if (state.searchQuery.trim().length > 0) {
    state.onlyUseItRight = false;
    updateFilterBtnUI();
    clearSearchBtn.classList.remove('hidden');
  } else {
    clearSearchBtn.classList.add('hidden');
  }
  renderSidebar(state);
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
});

clearSearchBtn.addEventListener('click', () => {
  state.searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.classList.add('hidden');
  renderSidebar(state);
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
});

document.getElementById('resetProgressBtn').addEventListener('click', () => {
  state.completedTopics = [];
  saveCompleted();
  renderSidebar(state);
  renderContent({
    state,
    renderSection,
    renderQuiz,
    renderUseItRightBox,
  });
});

Object.assign(window, {
  answerQuiz,
  resetTopicQuiz,
  selectTopic,
  switchTab,
  toggleAllModalHints,
  toggleTopicCompleted,
  toggleUseItRightFilter,
});

// Initial render
updateProgressUI();
renderSidebar(state);
renderContent({
  state,
  renderSection,
  renderQuiz,
  renderUseItRightBox,
});
