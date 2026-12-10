// ============================================================================
// HIGHLIGHT HELPER FOR SEARCH
// ============================================================================
export function escapeHtml(text) {
  if (!text) return '';

  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function highlightText(text, searchQuery = '') {
  const safe = escapeHtml(text);
  const q = searchQuery.trim();

  if (!q) return safe;

  try {
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQ})`, 'gi');
    return safe.replace(regex, '<mark>$1</mark>');
  } catch (e) {
    return safe;
  }
}

export function formatMultiline(text, searchQuery = '') {
  return highlightText(text, searchQuery).replace(/\n/g, '<br>');
}
