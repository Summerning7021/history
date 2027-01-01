// 四年级 单元九：马六甲王朝创始者（故事动画）课本第 120–135 页
UNITS['y4-9'] = {
  cards: {
    book: { n: '两本史书', k: 'book', p: 122, t: ['《马来纪年》(Sulalatus Salatin)又叫《马来史》，作者是敦斯里拉囊(Tun Sri Lanang)。', '《东方志》(Suma Oriental)的作者是葡萄牙人多默·皮列士(Tome Pires)。', '两本书都记下了马六甲王朝创始者的事。'] },
    prince: { n: '巨港王子', k: 'parames', p: 123, t: ['拜里米苏拉(Parameswara)是巨港的王子，又称苏丹依斯干达沙。', '他想让巨港摆脱满者伯夷，满者伯夷就派兵进攻。', '他英明睿智，所以有一批忠心的下属跟着他。'] },
    move: { n: '一路搬迁', k: 'crewship', p: 124, t: ['巨港 → 淡马锡 → 麻坡 → 斯宁乌绒 → 马六甲。', '淡马锡(Temasik)就是今天的新加坡。', '麻坡有很多大蜥蜴，不适合建国。'] },
    deer: { n: '白鼠鹿', k: 'white', p: 127, t: ['一只白鼠鹿把猎狗踢进河里。', '拜里米苏拉觉得这是个幸运的地方，决定在这里建国。', '他当时靠着一棵马六甲树，就用树名给王国命名。'] },
    name: { n: '名字的由来', k: 'amla', p: 128, t: ['《马来纪年》：来自马六甲树。', '阿拉伯人：来自 Malakat，意思是市集。', '印度人：来自 Amalaka，意思是宇宙长出的第一棵树。', '《东方志》：来自 Malaqa，意思是避风港。'] },
    good: { n: '三个优势', k: 'junk', p: 130, t: ['马六甲海峡能避开季候风，船只航行安全。', '它在东西方海路之间，吸引各国商人。', '统治者英明，行政开放又有效率。'] }
  },
  beats: [
    { bg: 'library', where: '时光图书馆', on: { glow: ['glow', 480, 400, 1], openbook: ['openbook', 480, 440, 1.25], ningxia: [270, 512, 1], abing: [690, 512, 1, -1], hehe: [150, 512, .95] }, who: 'ningxia', t: '阿冰，你看！这本绿色的古书在发光。', do: [['pose', 'ningxia', 'point'], ['hop', 'ningxia']] },
    { who: 'abing', t: '上面写着《马来纪年》。咦，旁边还有一本《东方志》。', do: [['pose', 'ningxia'], ['put', 'rb', 'redbook', 580, 508, .8], ['hop', 'abing']] },
    { who: 'hehe', t: '两本书都记载了马六甲王朝的创始者。想见见他吗？', do: [['hop', 'hehe']], card: 'book' },
    { who: 'hehe', t: '怀表开始转了。抓紧我，我们去巨港！', do: [['snd', 'whirl'], ['pose', 'ningxia', 'cheer'], ['pose', 'abing', 'cheer'], ['size', 'glow', 5, 1600], ['cam', 480, 400, 1.5, 1600]] },

    { bg: 'palembang', where: '巨港 Palembang', on: { parames: [470, 500, 1], follower: [260, 500, .95] }, t: '六百多年前，苏门答腊岛上有个马来王国，叫巨港(Palembang)。', do: [['move', 'follower', 330, 500, 1100]] },
    { who: 'follower', t: '殿下，满者伯夷又派人来，要我们听他们的话。' },
    { who: 'parames', t: '我是巨港的王子。我不想让巨港一直受满者伯夷统治！', do: [['pose', 'parames', 'up'], ['hop', 'parames']] },
    { who: 'abing', t: '嘘，他就是*拜里米苏拉*(Parameswara)！我们躲在树后面看。', do: [['pose', 'parames'], ['put', 'abing', 'abing', 760, 508, .72, -1], ['put', 'hehe', 'hehe', 690, 508, .7, -1], ['put', 'ningxia', 'ningxia', 836, 510, .72, -1]], card: 'prince' },

    { bg: 'attack', where: '巨港 Palembang', on: { w1: ['warship', -120, 420, .9], w2: ['warship', -330, 372, .7], w3: ['warship', -420, 490, 1] }, t: '满者伯夷知道后很生气，马上派出战船，进攻巨港。', do: [['snd', 'drum'], ['move', 'w1', 330, 420, 3000], ['move', 'w2', 170, 372, 3000], ['move', 'w3', 150, 500, 3000], ['wait', 1200], ['put', 'f1', 'flame', 700, 330, 1], ['put', 'f2', 'flame', 780, 326, .8]] },
    { who: 'parames', t: '我们挡不住了。大家快上船，离开这里！', do: [['put', 'parames', 'parames', 660, 516, .85, -1], ['pose', 'parames', 'point'], ['put', 'follower', 'follower2', 790, 512, .82, -1]] },

    { bg: 'sea', where: '海上', on: { boat: ['crewship', 130, 420, 1], c1: ['cloud', 300, 110, .9], c2: ['cloud', 620, 160, .7], b1: ['bird', 480, 120, 1], b2: ['bird', 520, 140, .8] }, t: '拜里米苏拉和随从被迫离开家乡，在海上漂泊。', do: [['cls', 'boat', 'float'], ['snd', 'sail'], ['move', 'boat', 480, 420, 5200], ['move', 'c1', 180, 110, 6000], ['move', 'b1', 700, 90, 5000], ['move', 'b2', 740, 112, 5000]] },
    { who: 'ningxia', t: '他打了败仗，为什么大家还愿意跟着他？', do: [['put', 'ningxia', 'ningxia', 820, 492, .8, -1], ['put', 'hehe', 'hehe', 712, 492, .8], ['put', 'raft', 'raft', 768, 500, 1.05]] },
    { who: 'hehe', t: '因为他*英明睿智*，下属都很拥护他。看，前面有陆地！', do: [['move', 'boat', 560, 420, 1600], ['hop', 'hehe']] },

    { bg: 'temasik', where: '淡马锡 Temasik', on: { boat: ['ship', 120, 470, .8], temagi: [745, 512, .98, -1], parames: [400, 526, 1] }, who: 'temagi', t: '我是德马基(Temagi)，替暹罗管理淡马锡。欢迎你们，请住下来吧。', do: [['cls', 'boat', 'float'], ['move', 'parames', 580, 520, 1600], ['wait', 500], ['pose', 'temagi', 'point']] },
    { who: 'abing', t: '淡马锡在哪里呀？', do: [['pose', 'temagi'], ['put', 'abing', 'abing', 860, 526, .72, -1]] },
    { who: 'hehe', t: '就是今天的*新加坡*。暹罗(Siam)呢，就是今天的泰国。', do: [['put', 'hehe', 'hehe', 930, 526, .66, -1]] },
    { who: 'parames', t: '这里的位置真好。如果能在这里建国，该有多好！', do: [['pose', 'parames', 'think']] },
    { t: '为了占领淡马锡，拜里米苏拉偷袭德马基。德马基因此丧命。', do: [['pose', 'parames'], ['dark', .82], ['snd', 'drum'], ['wait', 900], ['rm', 'temagi']] },
    { who: 'ningxia', t: '德马基好心收留他，他却这样做……', do: [['put', 'ningxia', 'ningxia', 790, 526, .74, -1], ['dark', .35]] },
    { who: 'hehe', t: '史书会记下好的事，也会记下不好的事。读历史，要自己想一想。', do: [['dark', .1]] },

    { bg: 'siam', where: '暹罗 Siam', on: { siamking: [480, 520, 1.5] }, who: 'siamking', t: '他们竟敢杀害我的代表！准备战船，进攻淡马锡！', do: [['snd', 'drum'], ['pose', 'siamking', 'up'], ['cls', 'siamking', 'shake']] },

    { bg: 'muar', where: '麻坡 Muar', on: { parames: [160, 510, .95], follower: ['follower2', 60, 516, .9], l1: ['lizard', 380, 392, .8], l2: ['lizard', 640, 420, .95, -1], l3: ['lizard', 820, 500, 1.1, -1], l4: ['lizard', 430, 500, 1], l5: ['lizard', 760, 380, .65] }, t: '拜里米苏拉听到消息，赶快带着随从撤退到麻坡(Muar)。', do: [['move', 'parames', 270, 510, 1300], ['move', 'follower', 150, 516, 1300]] },
    { who: 'follower', t: '哎呀！这里到处都是大蜥蜴！', do: [['pose', 'follower', 'cheer'], ['hop', 'follower'], ['move', 'l4', 480, 500, 900, 'still']] },
    { t: '', act: { type: 'tap', q: '点一点大蜥蜴，把 5 只都赶走', ids: ['l1', 'l2', 'l3', 'l4', 'l5'], name: '大蜥蜴', each: id => [['snd', 'dig'], ['move', id, { l1: -160, l4: -180 }[id] || 1130, { l1: 400, l2: 430, l3: 500, l4: 520, l5: 380 }[id], 1100]], end: '赶走了！可是没多久，它们又爬回来了。' } },
    { who: 'parames', t: '大蜥蜴这么多，这里不适合建国。我们再找别的地方吧。', do: [['pose', 'follower'], ['put', 'm1', 'lizard', 700, 470, .9, -1], ['put', 'm2', 'lizard', 560, 400, .7]] },

    { bg: 'sening', where: '斯宁乌绒 Sening Ujong', on: { parames: [200, 512, 1], follower: [90, 516, .92], chief: [660, 512, 1, -1] }, t: '他们离开麻坡，来到斯宁乌绒(Sening Ujong)。', do: [['move', 'parames', 440, 512, 1700], ['move', 'follower', 280, 516, 1700]] },
    { who: 'parames', t: '我派你留在这里，代表我管理斯宁乌绒。', do: [['pose', 'parames', 'point']] },
    { who: 'chief', t: '遵命，殿下。祝您一路平安！', do: [['pose', 'parames'], ['pose', 'chief', 'bow']] },

    { bg: 'village', where: '泊丹河口 Sungai Bertam', on: { boat: ['crewship', 60, 440, .95] }, t: '船继续前进，来到泊丹河(Sungai Bertam)河口。岸边有一个小渔村。', do: [['cls', 'boat', 'float'], ['snd', 'sail'], ['move', 'boat', 380, 430, 3600]] },
    { who: 'parames', t: '这个渔村真安静。我们在这里停一停吧。', card: 'move' },

    { bg: 'forest', where: '泊丹河边的森林', on: { amla: ['amla', 640, 470, 1.45], parames: [690, 520, 1.02, -1], follower: [850, 520, .95, -1], dog: ['dog', 530, 512, .9, -1] }, t: '有一天，拜里米苏拉带着猎狗去打猎。他累了，就靠在一棵树下休息。' },
    { who: 'ningxia', t: '快看河边！有一只*白色的小鼠鹿*！', do: [['put', 'white', 'white', 336, 474, .95], ['hop', 'white'], ['cls', 'white', 'peek']] },
    { t: '', act: { type: 'tap', q: '猎狗冲过去了！点一点白鼠鹿，看它怎么办', ids: ['white'], name: '白鼠鹿', each: () => [['flip', 'white', 1], ['move', 'dog', 408, 500, 420], ['wait', 430], ['snd', 'kick'], ['pose', 'white', 'kick'], ['arc', 'dog', 130, 500, 110, 760, -300], ['wait', 740], ['snd', 'splash'], ['fx', 'splash', 130, 476, 1.4], ['put', 'dog', 'dog', 130, 540, .8], ['cls', 'dog', 'swim'], ['wait', 300], ['pose', 'white'], ['hop', 'white']], end: '扑通！小鼠鹿一脚就把猎狗踢进河里。猎狗游泳上岸，没有受伤。' } },
    { who: 'follower', t: '那么小的鼠鹿，竟然赢了一只大猎狗！', do: [['rm', 'dog'], ['pose', 'follower', 'cheer'], ['hop', 'follower']] },
    { who: 'hehe', t: '嘿嘿，那是我们鼠鹿家族的大英雄！', do: [['pose', 'follower'], ['put', 'hehe', 'hehe', 440, 526, .85, -1], ['hop', 'hehe'], ['hop', 'white']] },
    { who: 'parames', t: '小动物也能打败比它大的对手。这里是个*幸运的地方*，我要在这里建国！', do: [['pose', 'parames', 'up'], ['hop', 'parames']] },
    { who: 'parames', t: '我靠着的这棵树，叫什么名字？', do: [['pose', 'parames', 'think'], ['cam', 680, 300, 1.35, 1100]] },
    { who: 'follower', t: '殿下，这是*马六甲树*。' },
    { who: 'parames', t: '好！我的新王国，就叫马六甲！', do: [['cam', 480, 270, 1, 1100], ['pose', 'parames', 'up'], ['pose', 'follower', 'cheer'], ['put', 'flag', 'flag', 560, 520, 1], ['snd', 'good'], ['hop', 'parames'], ['hop', 'follower']], card: 'deer' },

    { bg: 'harbour', where: '马六甲港口', on: { d1: ['dhow', 170, 350, .7], d2: ['junk', 760, 340, .72, -1], abing: [120, 520, .82], hehe: [230, 520, .8], arab: [420, 516, .95], india: [610, 516, .95], pires: [800, 516, .95, -1] }, who: 'abing', t: '禾禾，“马六甲”这个名字，只有一种说法吗？', do: [['cls', 'd1', 'float'], ['cls', 'd2', 'float']] },
    { who: 'hehe', t: '不止！来自不同地方的人，有不同的说法。我们去问问。' },
    { who: 'arab', t: '我们说，它来自 Malakat，意思是*市集*。', do: [['hop', 'arab'], ['put', 'cr', 'crate', 330, 520, .9]] },
    { who: 'india', t: '我们说，它来自 Amalaka，就是*宇宙长出的第一棵树*。', do: [['hop', 'india'], ['put', 'jr', 'jar', 700, 522, .9]] },
    { who: 'pires', t: '我在《东方志》里写，它来自 Malaqa，意思是*避风港*。', do: [['hop', 'pires']] },
    { t: '', act: { type: 'match', q: '把说法和意思配成一对', pairs: [['《马来纪年》', '马六甲树'], ['阿拉伯人', '市集'], ['印度人', '宇宙的第一棵树'], ['《东方志》', '避风港']], end: '说法这么多，说明当时的马六甲聚集了很多外国人。', card: 'name' } },

    { bg: 'seamap', where: '马六甲海峡', on: { dot: ['compass', 860, 440, .95] }, who: 'hehe', t: '为什么外国人都爱来马六甲？我们飞高一点，看看地图。', do: [['svg', `<circle cx="${MAPS.mlk[0]}" cy="${MAPS.mlk[1]}" r="10" fill="#a83a26" stroke="#fbf4e2" stroke-width="4"/><text x="${MAPS.mlk[0] + 18}" y="${MAPS.mlk[1] - 10}" font-size="28" class="lab">马六甲</text>`]] },
    { t: '季候风吹来时，马六甲海峡像一个*避风港*，船只可以安全航行。', do: [['put', 'n1', 'arrow', 700, 130, .9, -1], ['put', 'n2', 'arrow', 130, 400, .9], ['cls', 'n1', 'blow'], ['cls', 'n2', 'blow'], ['svg', '<text x="690" y="190" font-size="26" class="lab" text-anchor="middle">东北季候风</text><text x="150" y="462" font-size="26" class="lab" text-anchor="middle">西南季候风</text>'], ['snd', 'sail']] },
    { t: '它又在*东西方海路之间*，各国商人都来这里做生意。', do: [['rm', 'n1'], ['rm', 'n2'], ['put', 's1', 'dhow', 60, 150, .42], ['put', 's2', 'junk', 800, 60, .42, -1], ['move', 's1', 268, 176, 2600], ['move', 's2', 520, 270, 2600]] },
    { who: 'parames', t: '我们的行政*开放又有效率*，别的国家也愿意和马六甲建立外交关系。', do: [['put', 'parames', 'parames', 780, 512, 1, -1], ['hop', 'parames']], card: 'good' },

    { bg: 'map', where: '拜里米苏拉的路线', t: '', act: { type: 'route', q: '从巨港出发，按次序点一点他走过的地方', stops: [
      { n: '巨港', x: 510, y: 431, lx: 640, ly: 460, t: '出发！他是巨港的王子。' }, { n: '淡马锡', x: 449, y: 142, lx: 590, ly: 190, t: '淡马锡就是今天的新加坡。' }, { n: '麻坡', x: 362, y: 91, lx: 520, ly: 62, t: '麻坡有很多大蜥蜴。' }, { n: '斯宁乌绒', x: 320, y: 46, lx: 130, ly: 98, t: '他派了一名代表管理斯宁乌绒。' }, { n: '马六甲', x: 341, y: 82, lx: 120, ly: 178, t: '到了！王国就建在这里。' }], end: '路线全部正确！' } },
    { bg: 'library', where: '时光图书馆', on: { openbook: ['openbook', 480, 440, 1.25], ningxia: [270, 512, 1], abing: [690, 512, 1, -1], hehe: [150, 512, .95] }, who: 'ningxia', t: '原来马六甲王朝，是搬了好多次家以后才建起来的。' },
    { who: 'hehe', t: '故事看完了。我们把重点记下来，再去小测验盖章！', do: [['pose', 'ningxia', 'cheer'], ['pose', 'abing', 'cheer'], ['hop', 'hehe'], ['hop', 'ningxia'], ['hop', 'abing']] }
  ],
  points: [
    ['认识马六甲王朝的创始者', 122, ['《马来纪年》和《东方志》都有记载。', '《马来纪年》说创始者是苏丹依斯干达沙，《东方志》说是拜里米苏拉。', '课本说，这是同一个人的两个称呼。']],
    ['拜里米苏拉的背景', 123, ['他是马来王国巨港的王子。', '他想摆脱满者伯夷的统治，结果巨港受到进攻。', '他和随从逃到淡马锡，也就是今天的新加坡。']],
    ['拜里米苏拉的建国历程', 124, ['淡马锡由暹罗代表德马基管理。', '拜里米苏拉占领淡马锡，暹罗准备报仇。', '他撤退到麻坡，再到斯宁乌绒，并派代表管理那里。']],
    ['马六甲的开国事迹', 126, ['他来到泊丹河口的渔村。', '他看见白鼠鹿把猎狗踢下河，觉得这里很幸运。', '他决定在这里建立新王国。']],
    ['马六甲名字的由来', 128, ['《马来纪年》：马六甲树。', '阿拉伯人：Malakat，市集。', '印度人：Amalaka，宇宙长出的第一棵树。', '《东方志》：Malaqa，避风港。']],
    ['马六甲在拜里米苏拉时代的特点', 130, ['不受季候风影响，船只安全。', '地理位置优越，在东西方海路之间。', '统治者睿智，行政开放又有效率。']]
  ],
  quiz: [
    ['拜里米苏拉是哪一个王国的王子？', ['巨港', '暹罗', '满者伯夷'], 0, '他来自马来王国巨港(Palembang)。', 123],
    ['淡马锡是哪里的旧称？', ['新山', '新加坡', '麻坡'], 1, '淡马锡(Temasik)是新加坡的旧称。', 123],
    ['为什么麻坡不适合建国？', ['那里没有河', '那里有很多大蜥蜴', '那里常常下雪'], 1, '随从也赞成另找地方。', 125],
    ['哪一种动物把猎狗踢进河里？', ['白鼠鹿', '白猫', '小象'], 0, '小动物打败大动物，让他觉得这里很幸运。', 127],
    ['根据《东方志》，“马六甲”的意思是什么？', ['市集', '马六甲树', '避风港'], 2, '《东方志》写的是 Malaqa，意思是避风港。', 129],
    ['下面哪一项是马六甲的优势？', ['它在东西方海路之间', '它在高山上', '它离海很远'], 0, '所以各国商人都来这里做生意。', 131]
  ]
};
