// 写剧本用的简写。每个单元一个文件：unit('y4-2', 线索卡, [格...], 重点, 测验)
const unit = (id, cards, beats, points, quiz) => { UNITS[id] = { cards, beats, points, quiz }; };
const W = { n: 'ningxia', b: 'abing', h: 'hehe' };
const who = w => W[w] || w || undefined;
// 换场景：场景名、地点、演员、谁说、说什么、动作、线索卡
const s = (bg, where, on, w, t, act, card) => ({ bg, where, on, who: who(w), t, do: act, card });
// 说话；w 留空就是旁白
const d = (w, t, act, card) => ({ who: who(w), t, do: act, card });
const task = o => ({ t: '', act: o });
const pick = (q, opts, end, card) => task({ type: 'pick', q, opts, end, card });
const order = (q, items, end, card, x) => task({ type: 'order', q, items, end, card, ...x });
const match = (q, pairs, end, card) => task({ type: 'match', q, pairs, end, card });
const sort = (q, bins, items, end, card) => task({ type: 'sort', q, bins, items, end, card });
const tap = (q, ids, says, end, card, each) => task({ type: 'tap', q, ids, says, names: says && says.map(x => x.replace(/[*]/g, '')), end, card, each: each || (id => [['hop', id], ['snd', 'tap']]) });
const card = (n, k, p, ...t) => ({ n, k, p, t });
// 三个主角站在左边或右边
const TL = { hehe: [66, 520, .74], ningxia: [150, 518, .8], abing: [250, 518, .8] };
const TR = { abing: [724, 518, .8, -1], ningxia: [822, 518, .8, -1], hehe: [902, 520, .74, -1] };
const TM = { ningxia: [370, 516, .95], hehe: [480, 520, .85], abing: [590, 516, .95, -1] };
const cheer = [['pose', 'ningxia', 'cheer'], ['pose', 'abing', 'cheer'], ['hop', 'ningxia'], ['hop', 'abing'], ['hop', 'hehe']];
