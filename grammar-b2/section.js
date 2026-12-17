import {
  escapeHtml,
  formatMultiline as formatMultilineWithQuery,
  highlightText as highlightTextWithQuery,
} from './utils.js';

import {
  CAUSATIVE_TENSES,
  COLOR_MAP,
  COLOR_STYLES,
  PASSIVE_TENSES,
  PATTERNS,
  SHIFTS,
  TIME_SHIFTS,
} from './constants.js';

// ============================================================================
// SECTION RENDERERS
// ============================================================================

export function renderUseItRightBox(tips, topicTitle = null, searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
                <div class="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs">
                    <div class="flex items-center gap-2.5 mb-4">
                        <span class="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-700 flex items-center justify-center text-lg">💡</span>
                        <div>
                            <h3 class="font-bold text-amber-950 text-base">Use it right!</h3>
                            ${topicTitle ? `<p class="text-xs text-amber-700 font-medium">${escapeHtml(topicTitle)}</p>` : ''}
                        </div>
                    </div>
                    <div class="space-y-4">
                        ${tips
                          .map(
                            (tip) => `
                            <div class="bg-white/80 rounded-xl p-4 border border-amber-200/60">
                                <p class="text-sm font-semibold text-slate-800 leading-relaxed">${highlightText(tip.rule)}</p>
                                <div class="mt-2.5 space-y-1.5 pl-3 border-l-2 border-amber-400">
                                    ${tip.examples
                                      .map(
                                        (ex) => `
                                        <p class="text-sm text-slate-700 italic">${highlightText(ex)}</p>
                                    `,
                                      )
                                      .join('')}
                                </div>
                            </div>
                        `,
                          )
                          .join('')}
                    </div>
                </div>
            `;
}

export function renderTensesGrid(items, searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    ${items
                      .map((tense) => {
                        const c = COLOR_MAP[tense.color] || COLOR_MAP.indigo;
                        return `
                            <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col">
                                <div class="${c.bg} border-b ${c.border} px-5 py-4 flex flex-wrap items-center justify-between gap-2">
                                    <h3 class="font-bold text-lg ${c.text}">${highlightText(tense.name)}</h3>
                                    <span class="font-mono text-xs font-semibold px-3 py-1 rounded-lg ${c.badge} shadow-2xs">
                                        ${highlightText(tense.form)}
                                    </span>
                                </div>
                                <div class="p-5 flex-1 space-y-4">
                                    ${tense.uses
                                      .map(
                                        (u) => `
                                        <div class="space-y-1">
                                            <div class="text-sm font-semibold text-slate-800">${highlightText(u.title)}</div>
                                            <div class="text-sm text-slate-600 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 italic">
                                                ${highlightText(u.example)}
                                            </div>
                                        </div>
                                    `,
                                      )
                                      .join('')}
                                </div>
                                <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100">
                                    <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Time Markers / Signal Words</div>
                                    <div class="flex flex-wrap gap-1.5">
                                        ${tense.markers
                                          .map(
                                            (m) => `
                                            <span class="text-xs bg-white text-slate-700 px-2.5 py-1 rounded-md border border-slate-200 font-medium">
                                                ${highlightText(m)}
                                            </span>
                                        `,
                                          )
                                          .join('')}
                                    </div>
                                </div>
                            </div>
                        `;
                      })
                      .join('')}
                </div>
            `;
}

export function renderTable(headers, rows, searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  const formatMultiline = (text) => formatMultilineWithQuery(text, searchQuery);
  return `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div class="overflow-x-auto">
                  <table class="w-full text-left border-collapse">
                      <thead>
                          <tr class="bg-slate-900 text-white text-xs uppercase tracking-wider">
                              ${headers.map((h) => `<th class="py-3.5 px-5 font-semibold">${highlightText(h)}</th>`).join('')}
                          </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-200 text-sm">
                          ${rows
                            .map(
                              (row, idx) => `
                              <tr class="${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-indigo-50/30 transition-colors">
                                  ${row
                                    .map(
                                      (cell, cIdx) => `
                                      <td class="py-3.5 px-5 align-top ${cIdx === 0 ? 'font-mono font-semibold text-indigo-900 whitespace-pre-line' : 'text-slate-700 whitespace-pre-line'}">
                                          ${formatMultiline(cell)}
                                      </td>
                                  `,
                                    )
                                    .join('')}
                              </tr>
                          `,
                            )
                            .join('')}
                      </tbody>
                  </table>
              </div>
          </div>
        `;
}

export function renderModalsCards(modals, searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
          <div class="space-y-6">
              <div class="bg-indigo-50/70 border border-indigo-100 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div class="text-sm text-indigo-900">
                      <span class="font-bold">Інтерактивні картки з документа:</span> натисніть на функцію праворуч, щоб приховати або відкрити її для самоперевірки.
                  </div>
                  <button onclick="toggleAllModalHints()" class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                      Приховати / Показати всі функції
                  </button>
              </d
              ${modals
                .map(
                  (m) => `
                  <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                      <div class="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
                          <h3 class="font-extrabold text-lg tracking-wide font-mono">${highlightText(m.verb)}</h3>
                          <span class="text-xs text-slate-300">${m.pairs.length} значень</span>
                      </div>
                      <div class="p-4 sm:p-5 space-y-2.5">
                          ${m.pairs
                            .map((p) => {
                              return `
                                  <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
                                      <div class="bg-teal-500/15 border border-teal-500/30 rounded-xl px-4 py-3 text-sm text-slate-900 flex items-start gap-2.5">
                                          <span>${p.sentence}</span>
                                      </div>
                                      <div class="text-left bg-teal-500/20 border border-teal-500/40 rounded-xl px-4 py-3 text-sm font-medium text-slate-900 flex items-center justify-between transition-colors">
                                          <div class="flex items-center gap-2.5">
                                              <span>
                                                  ${p.func}
                                              </span>
                                          </div>
                                      </div>
                                  </div>
                              `;
                            })
                            .join('')}
                      </div>
                  </div>
              `,
                )
                .join('')}
          </div>
        `;
}

export function renderVerbLists(categories, searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
          <div class="space-y-6">
              ${categories
                .map((cat) => {
                  const cs = COLOR_STYLES[cat.color] || COLOR_STYLES.indigo;
                  return `
                      <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                          <div class="${cs.header} px-5 py-3.5 font-extrabold tracking-wide text-base">
                              ${highlightText(cat.title)}
                          </div>
                          <div class="p-5 divide-y divide-slate-100 space-y-5">
                              ${cat.groups
                                .map(
                                  (g, idx) => `
                                  <div class="${idx > 0 ? 'pt-5' : ''}">
                                      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                                          <h4 class="font-bold text-slate-900 text-sm">${highlightText(g.label)}</h4>
                                          <span class="text-xs italic text-slate-600 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
                                              e.g.: ${highlightText(g.example)}
                                          </span>
                                      </div>
                                      ${
                                        g.words.length > 0
                                          ? `
                                          <div class="flex flex-wrap gap-1.5 mt-2">
                                              ${g.words
                                                .map(
                                                  (w) => `
                                                  <span class="text-xs font-mono font-medium px-2.5 py-1 rounded-lg border ${cs.pill}">
                                                      ${highlightText(w)}
                                                  </span>
                                              `,
                                                )
                                                .join('')}
                                          </div>
                                      `
                                          : ''
                                      }
                                  </div>
                              `,
                                )
                                .join('')}
                          </div>
                      </div>
                  `;
                })
                .join('')}
          </div>
        `;
}

export function renderConditionalsTable(items, searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
          <div class="space-y-5">
              ${items
                .map(
                  (item) => `
                  <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                      <div class="bg-slate-900 text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <h3 class="font-bold text-lg">${highlightText(item.type)}</h3>
                          <span class="text-xs bg-white/15 text-slate-100 px-3 py-1 rounded-full font-medium">
                              ${highlightText(item.rule)}
                          </span>
                      </div>
                      <div class="overflow-x-auto">
                          <table class="w-full text-left border-collapse text-sm">
                              <thead>
                                  <tr class="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                                      <th class="py-2.5 px-5 w-1/2">If-clause</th>
                                      <th class="py-2.5 px-5 w-1/2">Main clause</th>
                                  </tr>
                              </thead>
                              <tbody class="divide-y divide-slate-100">
                                  <tr class="bg-indigo-50/50 font-mono text-xs font-bold text-indigo-900">
                                      <td class="py-2.5 px-5">${highlightText(item.patterns[0].ifClause)}</td>
                                      <td class="py-2.5 px-5">${highlightText(item.patterns[0].mainClause)}</td>
                                  </tr>
                                  ${item.patterns
                                    .map(
                                      (p, idx) => `
                                      ${
                                        idx > 0 &&
                                        p.mainClause !==
                                          item.patterns[idx - 1].mainClause
                                          ? `
                                          <tr class="bg-indigo-50/50 font-mono text-xs font-bold text-indigo-900">
                                              <td class="py-2.5 px-5">${highlightText(p.ifClause)}</td>
                                              <td class="py-2.5 px-5">${highlightText(p.mainClause)}</td>
                                          </tr>
                                      `
                                          : ''
                                      }
                                      <tr class="hover:bg-slate-50">
                                          <td class="py-3 px-5 text-slate-700">${highlightText(p.exIf)}</td>
                                          <td class="py-3 px-5 text-slate-800 font-medium">${highlightText(p.exMain)}</td>
                                      </tr>
                                  `,
                                    )
                                    .join('')}
                              </tbody>
                          </table>
                      </div>
                  </div>
              `,
                )
                .join('')}
          </div>
        `;
}

export function renderMixedDiagram() {
  return `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
              <h3 class="font-bold text-slate-900 mb-4 text-base">Як утворюються Mixed Conditionals (перехресний зв'язок часу)</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
                      <div class="text-xs font-bold uppercase tracking-wider text-indigo-600">Hypothetical Present / Future (2nd) → Past Result (3rd)</div>
                      <p class="text-sm font-medium text-slate-800">
                          <span class="underline decoration-indigo-400">If I didn’t like English,</span> (теперішнє) → <span class="font-bold text-indigo-900">I wouldn’t have come to this language school.</span> (минуле)
                      </p>
                  </div>
                  <div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                      <div class="text-xs font-bold uppercase tracking-wider text-emerald-600">Hypothetical Past (3rd) → Present Result (2nd)</div>
                      <p class="text-sm font-medium text-slate-800">
                          <span class="underline decoration-emerald-400">If I hadn’t decided to learn English,</span> (минуле) → <span class="font-bold text-emerald-900">I wouldn’t be attending these courses.</span> (теперішнє)
                      </p>
                  </div>
              </div>
          </div>
        `;
}

export function renderReportedOverview(searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
          <div class="space-y-6">
              <!-- Direct vs Reported Intro -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                      <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">Direct Speech</span>
                      <p class="text-sm text-slate-600 mt-1">Точні слова мовця (у лапках):</p>
                      <p class="mt-2 font-medium text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          ${highlightText('“I pronounce you husband and wife.”')}
                      </p>
                  </div>
                  <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                      <span class="text-xs font-bold uppercase tracking-wider text-emerald-600">Reported Speech</span>
                      <p class="text-sm text-slate-600 mt-1">Переказ слів без лапок (зі зсувом часу назад):</p>
                      <p class="mt-2 font-medium text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          ${highlightText('The priest said (that) he pronounced us husband and wife.')}
                      </p>
                  </div>
              </div>

              <!-- Tense Backshift & Time Markers Side-by-Side -->
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                      <div class="bg-slate-900 text-white px-5 py-3.5 font-bold text-sm">
                          Зсув часів (Tense Backshift) та приклади
                      </div>
                      <div class="p-5 space-y-4">
                          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              ${SHIFTS.map(
                                ([from, to]) => `
                                  <div class="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/80 font-mono">
                                      <span class="text-slate-600">${highlightText(from)}</span>
                                      <span class="text-indigo-600 font-bold">→</span>
                                      <span class="font-bold text-slate-900">${highlightText(to)}</span>
                                  </div>
                              `,
                              ).join('')}
                          </div>
                          <div class="space-y-2 pt-2 border-t border-slate-100 text-sm">
                              <p class="text-slate-700">${highlightText('• “I have called my sister,” she said. → She said (that) she had called her sister.')}</p>
                              <p class="text-slate-700">${highlightText('• “I’m angry,” she said. → She told me (that) she was angry.')}</p>
                              <p class="text-slate-700">${highlightText('• ”I am speaking on the phone now,” he said. → He said (that) he was speaking on the phone at that moment.')}</p>
                              <p class="text-slate-700">${highlightText('• “I saw her yesterday,” John claimed. → John claimed (that) he had seen her the day before.')}</p>
                              <p class="text-slate-700">${highlightText('• “She won’t arrive tomorrow,” he said. → He said (that) she wouldn’t arrive the following day.')}</p>
                              <p class="text-slate-700">${highlightText('• Pronouns change according to meaning: “You can come in.” → She said that I could come in.')}</p>
                          </div>
                      </div>
                  </div>

                  <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                      <div class="bg-indigo-600 text-white px-5 py-3.5 font-bold text-sm">
                          Зміна вказівників часу та місця
                      </div>
                      <div class="p-4 divide-y divide-slate-100 text-xs">
                          ${TIME_SHIFTS.map(
                            ([d, r]) => `
                              <div class="py-2 flex items-center justify-between gap-2">
                                  <span class="font-mono text-slate-600">${highlightText(d)}</span>
                                  <span class="text-indigo-500">→</span>
                                  <span class="font-mono font-bold text-slate-900 text-right">${highlightText(r)}</span>
                              </div>
                          `,
                          ).join('')}
                      </div>
                  </div>
              </div>
          </div>
        `;
}

export function renderReportedQuestions() {
  return `
                <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                    <div class="bg-slate-900 text-white px-5 py-4">
                        <h3 class="font-bold text-base">Reporting Questions (Непрямі запитання)</h3>
                        <p class="text-xs text-slate-300 mt-1">Використовується прямий порядок слів (підмет перед присудком), допоміжні дієслова do / did зникають.</p>
                    </div>
                    <div class="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <!-- WH-Questions -->
                        <div class="space-y-3">
                            <div class="inline-block px-3 py-1 rounded-lg bg-indigo-100 text-indigo-900 font-bold text-xs">
                                1. WH-Questions (ask / wonder / want to know + question word)
                            </div>
                            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5">
                                <div class="font-semibold text-slate-500">Direct:</div>
                                <div class="font-mono text-slate-800">Where did he go?</div>
                                <div class="font-semibold text-indigo-600 pt-1">Reported:</div>
                                <div class="font-mono font-bold text-slate-900">She asked where he had gone.</div>
                            </div>
                            <div class="space-y-2 text-xs text-slate-700">
                                <p>• What’s the matter? → <span class="font-medium text-slate-900">She asked (me) what the matter was.</span></p>
                                <p>• How did you feel yesterday? → <span class="font-medium text-slate-900">She wondered how I had felt the day before.</span></p>
                                <p>• Where are you going? → <span class="font-medium text-slate-900">She wanted to know where she was going.</span></p>
                                <p>• Which cookie would you like? → <span class="font-medium text-slate-900">She asked which cookie he wanted.</span></p>
                            </div>
                        </div>

                        <!-- Yes / No Questions -->
                        <div class="space-y-3">
                            <div class="inline-block px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-xs">
                                2. Yes / No Questions (ask + if / whether + clause)
                            </div>
                            <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5">
                                <div class="font-semibold text-slate-500">Direct:</div>
                                <div class="font-mono text-slate-800">Did he call you?</div>
                                <div class="font-semibold text-emerald-600 pt-1">Reported:</div>
                                <div class="font-mono font-bold text-slate-900">She asked if/whether he had called me.</div>
                            </div>
                            <div class="space-y-2 text-xs text-slate-700">
                                <p>• Are you going to Tom’s wedding? → <span class="font-medium text-slate-900">She asked if I was going to Tom’s wedding.</span></p>
                                <p>• Have you bought a new outfit for it? → <span class="font-medium text-slate-900">She wondered whether I had bought a new outfit for it.</span></p>
                                <p>• Will you be working tomorrow? → <span class="font-medium text-slate-900">She wanted to know if I would be working the following day.</span></p>
                                <p>• Have you been waiting for a long time? → <span class="font-medium text-slate-900">She asked whether I had been waiting for a long time.</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

export function renderReportingVerbs(searchQuery = '') {
  const highlightText = (text) => highlightTextWithQuery(text, searchQuery);
  return `
                <div class="space-y-4">
                    <div class="bg-slate-100 rounded-xl p-4 text-sm text-slate-700">
                        <span class="font-bold text-slate-900">Reporting Verbs</span> замінюють <em>say/tell</em> та передають намір, почуття чи ставлення мовця (напр.: <em>“No, I won't go out with you.” → She refused to go out with me.</em>).
                    </div>
                    ${PATTERNS.map(
                      (p) => `
                        <div class="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                            <div class="bg-indigo-950 text-white px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <span class="font-mono font-bold text-sm text-amber-300">${highlightText(p.pattern)}</span>
                                <span class="text-xs text-slate-300">${highlightText(p.verbs)}</span>
                            </div>
                            <div class="divide-y divide-slate-100 text-sm">
                                ${p.examples
                                  .map(
                                    ([dir, rep]) => `
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 px-5 py-3 hover:bg-slate-50">
                                        <div class="text-slate-600">${highlightText(dir)}</div>
                                        <div class="font-medium text-slate-900">${highlightText(rep)}</div>
                                    </div>
                                `,
                                  )
                                  .join('')}
                            </div>
                        </div>
                    `,
                    ).join('')}
                </div>
            `;
}

export function renderPassiveComparison(searchQuery = '') {
  return `
                <div class="space-y-8">
                    <!-- CAUSATIVE PASSIVE -->
                    <div class="space-y-4">
                        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <h3 class="text-xl font-extrabold text-slate-900">1. Causative Passive</h3>
                                <span class="font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-600 text-white">
                                    have / get + object + past participle (V3/ed)
                                </span>
                            </div>
                            <ul class="text-sm text-slate-700 space-y-2 list-disc pl-5">
                                <li><strong>Сервіси та послуги:</strong> ми організували/замовили, щоб хтось зробив щось для нас (<em>I usually have my hair cut once in two months.</em>).</li>
                                <li><strong>Неприємний досвід:</strong> <em>Peter had his phone stolen last night. (= Peter’s phone was stolen last night.)</em></li>
                            </ul>
                        </div>

                        ${renderUseItRightBox(
                          [
                            {
                              rule: 'In informal conversations we can use GET instead of HAVE.',
                              examples: [
                                "She's getting her hair done again.",
                                'He got his eyes tested yesterday.',
                                'Peter got his leg broken while playing football last week.',
                              ],
                            },
                          ],
                          'Causative Passive',
                          searchQuery,
                        )}

                        ${renderTable(['Tense / Form', 'Causative Structure', 'Example'], CAUSATIVE_TENSES, searchQuery)}
                    </div>

                    <!-- PASSIVE REVISION -->
                    <div class="space-y-4">
                        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <h3 class="text-xl font-extrabold text-slate-900">2. Passive Revision</h3>
                                <span class="font-mono text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-600 text-white">
                                    be + past participle (V3/ed)
                                </span>
                            </div>
                            <ul class="text-sm text-slate-700 space-y-2 list-disc pl-5">
                                <li>Коли виконавець дії невідомий, неважливий або очевидний.</li>
                                <li>Коли об'єкт дії є найважливішою інформацією, і ми хочемо підкреслити його на початку речення.</li>
                            </ul>
                        </div>

                        ${renderTable(['Tense / Form', 'Passive Structure', 'Example'], PASSIVE_TENSES, searchQuery)}

                        ${renderUseItRightBox(
                          [
                            {
                              rule: 'We use BY to say who did the action. We use WITH to say what was used to do the action. Passive is NOT used in perfect continuous tenses.',
                              examples: [
                                'The course has been developed by a group of experienced teachers.',
                                'Sushi can be eaten with chopsticks or just with fingers.',
                              ],
                            },
                          ],
                          'Passive Voice',
                          searchQuery,
                        )}
                    </div>
                </div>
            `;
}
