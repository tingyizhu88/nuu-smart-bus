const express = require('express');
const path = require('path');
const routes = require('./src/data/routes');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: '聯大智能班車查詢系統' });
});

app.get('/api/routes', (_req, res) => {
  res.json({
    routes,
    notice: '路線規則依訪談整理，正式班次與站點資料仍須以校方及客運業者公告核對。'
  });
});

app.get('/api/search', (req, res) => {
  const { from = '八甲校區', to = '', dayType = 'class_day' } = req.query;
  if (!to) return res.status(400).json({ error: '請選擇目的地。' });

  const matches = routes.filter((route) => {
    const hasFrom = route.origins.includes(from);
    const hasDestination = route.destinations.includes(to);
    const servesDay = route.serviceDays.includes(dayType);
    return hasFrom && hasDestination && servesDay;
  });

  res.json({
    query: { from, to, dayType },
    results: matches,
    note: matches.length
      ? '此結果提供路線與搭乘方向指引；目前未載入經核對的完整時刻表，請出發前查看官方公告。'
      : '依目前設定沒有符合的班車路線。假日可優先查看 5815；請再核對當日官方公告。'
  });
});

app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: '找不到此 API。' });
  res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`聯大智能班車查詢系統已啟動：http://0.0.0.0:${port}`);
});
