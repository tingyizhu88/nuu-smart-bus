const form = document.querySelector('#search-form');
const results = document.querySelector('#results');
const fromSelect = document.querySelector('#from');
const toSelect = document.querySelector('#to');
const dayTypeSelect = document.querySelector('#day-type');

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function routeCard(route) {
  return `<article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div><p class="text-xs font-bold uppercase tracking-wide text-teal-700">${escapeHtml(route.kind)}</p><h3 class="mt-1 text-xl font-bold">${escapeHtml(route.name)}</h3></div>
      <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">時刻待核對</span>
    </div>
    <p class="mt-3 text-sm leading-6 text-slate-700">${escapeHtml(route.summary)}</p>
    <div class="mt-4 rounded-xl bg-slate-50 p-3 text-sm"><span class="font-semibold">行經：</span>${route.via.map(escapeHtml).join(' → ')}</div>
    ${route.warnings.length ? `<ul class="mt-3 space-y-2 text-sm leading-5 text-amber-900">${route.warnings.map((warning) => `<li class="rounded-lg bg-amber-50 p-3">⚠ ${escapeHtml(warning)}</li>`).join('')}</ul>` : ''}
    <p class="mt-3 text-xs text-slate-500">目前未提供經核實的班次時間，請查看官方公告。</p>
  </article>`;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const params = new URLSearchParams({ from: fromSelect.value, to: toSelect.value, dayType: dayTypeSelect.value });
  results.innerHTML = '<div class="rounded-2xl bg-white p-6 text-slate-600">正在查詢路線…</div>';
  try {
    const response = await fetch(`/api/search?${params}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || '查詢失敗');
    results.innerHTML = data.results.length
      ? data.results.map(routeCard).join('')
      : `<div class="rounded-2xl border border-slate-200 bg-white p-6 md:col-span-2"><h3 class="font-bold">目前沒有符合路線</h3><p class="mt-2 text-sm leading-6 text-slate-600">${escapeHtml(data.note)}</p></div>`;
    if (data.results.length) results.insertAdjacentHTML('beforeend', `<p class="rounded-xl bg-teal-50 p-4 text-sm leading-6 text-teal-950 md:col-span-2">${escapeHtml(data.note)}</p>`);
    document.querySelector('#results-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    results.innerHTML = `<div role="alert" class="rounded-2xl bg-rose-50 p-5 text-rose-900">${escapeHtml(error.message)}，請稍後再試。</div>`;
  }
});
