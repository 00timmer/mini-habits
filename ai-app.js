// 微习惯的 AI 助手设置（共用组件见 ai.js）
(function () {
  function summary() {
    try {
      var d = JSON.parse(localStorage.getItem('minihabits_data') || '{}'), days = [], t = new Date();
      if (!d.habits) return '';
      d.records = d.records || {}; d.streaks = d.streaks || {};
      for (var i = 0; i < 14; i++) { var x = new Date(t); x.setDate(t.getDate() - i); days.push(x.toISOString().slice(0, 10)); }
      return '今天 ' + days[0] + '\n我的习惯（最近 14 天完成次数 / 当前连续天数）：\n' + d.habits.filter(function (h) { return h.isActive; }).map(function (h) {
        var n = days.filter(function (ds) { return d.records[ds] && d.records[ds][h.id] && d.records[ds][h.id].completed; }).length;
        var s = d.streaks[h.id] || {};
        return '- ' + h.icon + ' ' + h.name + (h.identity ? '（身份：' + h.identity + '）' : '') + '：' + n + '/14，连续 ' + (s.current || 0) + ' 天';
      }).join('\n');
    } catch (e) { return ''; }
  }
  window.AI_APP = {
    app: 'minihabits', title: '微习惯教练', bottom: 84, placeholder: '比如：我想每天坚持跑步，怎么开始？',
    chips: [
      { label: '看看我最近的情况', q: '根据我最近 14 天的记录，哪个习惯最稳、哪个最需要缩小？给具体建议。' },
      { label: '帮我拆一个新习惯', q: '我想养成一个新习惯，请先问我想做什么，再帮我拆成 2 分钟能完成的版本。' },
      { label: '坚持不下来怎么办', q: '最近有几个习惯断了，怎么把它们缩小到不可能失败？' }
    ],
    context: summary
  };
})();
