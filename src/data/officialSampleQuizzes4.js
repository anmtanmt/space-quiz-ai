/**
 * 天文宇宙検定4級（星空博士）公式テキスト 章末サンプル問題（全31問）
 * 実際の公式テキスト（全6章）の章末問題と解説に完全準拠（全漢字ルビ対応）
 */

export const OFFICIAL_SAMPLE_QUIZZES_4 = [
  // ==========================================
  // 第1章：月と地球（全6問）
  // ==========================================
  {
    id: 'off_t4_1_1',
    chapter: 1,
    isOfficial: true,
    question: '<ruby>月<rt>つき</rt></ruby>の<ruby>直径<rt>ちょっけい</rt></ruby>は<ruby>地球<rt>ちきゅう</rt></ruby>の<ruby>直径<rt>ちょっけい</rt></ruby>のおよそ<ruby>何分<rt>なんぶん</rt></ruby>の１かな？',
    choices: ['２<ruby>分<rt>ぶん</rt></ruby>の１', '４<ruby>分<rt>ぶん</rt></ruby>の１', '10<ruby>分<rt>ぶん</rt></ruby>の１', '100<ruby>分<rt>ぶん</rt></ruby>の１'],
    answerIndex: 1,
    explanation: '<ruby>月<rt>つき</rt></ruby>の<ruby>直径<rt>ちょっけい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>3500km）は、<ruby>地球<rt>ちきゅう</rt></ruby>の<ruby>直径<rt>ちょっけい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>１<ruby>万<rt>まん</rt></ruby>2800km）のおよそ４<ruby>分<rt>ぶん</rt></ruby>の１（<ruby>約<rt>やく</rt></ruby>27％）の<ruby>大<rt>おお</rt></ruby>きさだよ。'
  },
  {
    id: 'off_t4_1_2',
    chapter: 1,
    isOfficial: true,
    question: '<ruby>月<rt>つき</rt></ruby>まで、かりに<ruby>新幹線<rt>しんかんせん</rt></ruby>で<ruby>行<rt>い</rt></ruby>くとしたらどれくらいかかるかな？',
    choices: ['53<ruby>時間<rt>じかん</rt></ruby>', '53<ruby>日<rt>にち</rt></ruby>', '53<ruby>年<rt>ねん</rt></ruby>', '53<ruby>万年<rt>まんねん</rt></ruby>'],
    answerIndex: 1,
    explanation: '<ruby>地球<rt>ちきゅう</rt></ruby>から<ruby>月<rt>つき</rt></ruby>までは<ruby>約<rt>やく</rt></ruby>38<ruby>万<rt>まん</rt></ruby>km。<ruby>時速<rt>じそく</rt></ruby>300kmの<ruby>新幹線<rt>しんかんせん</rt></ruby>で<ruby>休<rt>やす</rt></ruby>まず<ruby>走<rt>はし</rt></ruby>り<ruby>続<rt>つづ</rt></ruby>けても、<ruby>約<rt>やく</rt></ruby>1266<ruby>時間<rt>じかん</rt></ruby>（<ruby>約<rt>やく</rt></ruby>53<ruby>日<rt>にち</rt></ruby>）もかかるんだよ！'
  },
  {
    id: 'off_t4_1_3',
    chapter: 1,
    isOfficial: true,
    question: '<ruby>今<rt>いま</rt></ruby>までに<ruby>月面<rt>げつめん</rt></ruby>（<ruby>月<rt>つき</rt></ruby>の<ruby>表面<rt>ひょうめん</rt></ruby>）に<ruby>降<rt>お</rt></ruby>り<ruby>立<rt>た</rt></ruby>った<ruby>人<rt>ひと</rt></ruby>は、<ruby>合計<rt>ごうけい</rt></ruby>で<ruby>何人<rt>なんにん</rt></ruby>いるかな？',
    choices: ['２<ruby>人<rt>にん</rt></ruby>', '３<ruby>人<rt>にん</rt></ruby>', '12<ruby>人<rt>にん</rt></ruby>', '18<ruby>人<rt>にん</rt></ruby>'],
    answerIndex: 2,
    explanation: 'アポロ<ruby>計画<rt>けいかく</rt></ruby>（11<ruby>号<rt>ごう</rt></ruby>〜17<ruby>号<rt>ごう</rt></ruby>、13<ruby>号<rt>ごう</rt></ruby>を<ruby>除<rt>のぞ</rt></ruby>く<ruby>計<rt>けい</rt></ruby>６<ruby>機<rt>き</rt></ruby>）で、２<ruby>人<rt>にん</rt></ruby>ずつ<ruby>計<rt>けい</rt></ruby>12<ruby>人<rt>にん</rt></ruby>の<ruby>宇宙飛行士<rt>うちゅうひこうし</rt></ruby>が<ruby>月面<rt>げつめん</rt></ruby>に<ruby>降<rt>お</rt></ruby>り<ruby>立<rt>た</rt></ruby>ったよ。'
  },
  {
    id: 'off_t4_1_4',
    chapter: 1,
    isOfficial: true,
    question: '<ruby>地球<rt>ちきゅう</rt></ruby>で<ruby>体重<rt>たいじゅう</rt></ruby>60kgの<ruby>人<rt>ひと</rt></ruby>が<ruby>月<rt>つき</rt></ruby>で<ruby>体重<rt>たいじゅう</rt></ruby>をはかると、どれくらいになるかな？',
    choices: ['120kg', '60kg', '10kg', '6kg'],
    answerIndex: 2,
    explanation: '<ruby>月<rt>つき</rt></ruby>の<ruby>重力<rt>じゅうりょく</rt></ruby>（<ruby>引力<rt>いんりょく</rt></ruby>）は<ruby>地球<rt>ちきゅう</rt></ruby>のおよそ６<ruby>分<rt>ぶん</rt></ruby>の１しかないため、<ruby>体重<rt>たいじゅう</rt></ruby>もほぼ６<ruby>分<rt>ぶん</rt></ruby>の１（10kg）になるよ！'
  },
  {
    id: 'off_t4_1_5',
    chapter: 1,
    isOfficial: true,
    question: '<ruby>満月<rt>まんげつ</rt></ruby>からつぎの<ruby>満月<rt>まんげつ</rt></ruby>までの、<ruby>月<rt>つき</rt></ruby>の<ruby>満<rt>み</rt></ruby>ち<ruby>欠<rt>か</rt></ruby>けの<ruby>周期<rt>しゅうき</rt></ruby>はおよそ<ruby>何日<rt>なんにち</rt></ruby>かな？',
    choices: ['15<ruby>日<rt>にち</rt></ruby>', '30<ruby>日<rt>にち</rt></ruby>', '120<ruby>日<rt>にち</rt></ruby>', '365<ruby>日<rt>にち</rt></ruby>'],
    answerIndex: 1,
    explanation: '<ruby>月<rt>つき</rt></ruby>が<ruby>地球<rt>ちきゅう</rt></ruby>のまわりを<ruby>回<rt>まわ</rt></ruby>る<ruby>周期<rt>しゅうき</rt></ruby>（<ruby>満<rt>み</rt></ruby>ち<ruby>欠<rt>か</rt></ruby>けの<ruby>周期<rt>しゅうき</rt></ruby>）はおよそ１<ruby>ヶ月<rt>かげつ</rt></ruby>（<ruby>約<rt>やく</rt></ruby>29.5<ruby>日<rt>にち</rt></ruby>≒<ruby>約<rt>やく</rt></ruby>30<ruby>日<rt>にち</rt></ruby>）だよ。'
  },
  {
    id: 'off_t4_1_6',
    chapter: 1,
    isOfficial: true,
    question: '<ruby>夕方<rt>ゆうがた</rt></ruby>に<ruby>西<rt>にし</rt></ruby>の<ruby>空<rt>そら</rt></ruby>に<ruby>見<rt>み</rt></ruby>える<ruby>月<rt>つき</rt></ruby>は、どんな<ruby>形<rt>かたち</rt></ruby>をしているかな？',
    choices: [
      '<ruby>三日月<rt>みかづき</rt></ruby>',
      '<ruby>上弦<rt>じょうげん</rt></ruby>の<ruby>月<rt>つき</rt></ruby>',
      '<ruby>満月<rt>まんげつ</rt></ruby>',
      '<ruby>下弦<rt>かげん</rt></ruby>の<ruby>月<rt>つき</rt></ruby>'
    ],
    answerIndex: 0,
    explanation: '<ruby>夕方<rt>ゆうがた</rt></ruby>に<ruby>西<rt>にし</rt></ruby>の<ruby>空<rt>そら</rt></ruby>に<ruby>見<rt>み</rt></ruby>えるのは「<ruby>三日月<rt>みかづき</rt></ruby>」だよ。<ruby>夕方<rt>ゆうがた</rt></ruby>の<ruby>南<rt>みなみ</rt></ruby>の<ruby>空<rt>そら</rt></ruby>には「<ruby>上弦<rt>じょうげん</rt></ruby>の<ruby>月<rt>つき</rt></ruby>（<ruby>半月<rt>はんげつ</rt></ruby>）」、<ruby>東<rt>ひがし</rt></ruby>の<ruby>空<rt>そら</rt></ruby>からは「<ruby>満月<rt>まんげつ</rt></ruby>」がのぼってくるよ。'
  },

  // ==========================================
  // 第2章：太陽と地球（全5問）
  // ==========================================
  {
    id: 'off_t4_2_1',
    chapter: 2,
    isOfficial: true,
    question: '<ruby>太陽<rt>たいよう</rt></ruby>が<ruby>真南<rt>まみなみ</rt></ruby>にやってきて、その<ruby>次<rt>つぎ</rt></ruby>にまた<ruby>真南<rt>まみなみ</rt></ruby>にやってくるまでの<ruby>時間<rt>じかん</rt></ruby>はどれくらいかな？',
    choices: [
      '６<ruby>時間後<rt>じかんご</rt></ruby>',
      '12<ruby>時間後<rt>じかんご</rt></ruby>',
      '24<ruby>時間後<rt>じかんご</rt></ruby>',
      '360<ruby>時間後<rt>じかんご</rt></ruby>'
    ],
    answerIndex: 2,
    explanation: '<ruby>地球<rt>ちきゅう</rt></ruby>が１<ruby>回<rt>かい</rt></ruby><ruby>自転<rt>じてん</rt></ruby>するのにかかる<ruby>時間<rt>じかん</rt></ruby>は24<ruby>時間<rt>じかん</rt></ruby>。<ruby>太陽<rt>たいよう</rt></ruby>は24<ruby>時間後<rt>じかんご</rt></ruby>（つまり１<ruby>日後<rt>にちご</rt></ruby>）にふたたび<ruby>真南<rt>まみなみ</rt></ruby>（<ruby>南中<rt>なんちゅう</rt></ruby>）にやってくるよ。'
  },
  {
    id: 'off_t4_2_2',
    chapter: 2,
    isOfficial: true,
    question: '<ruby>南向<rt>みなみむ</rt></ruby>きの<ruby>窓<rt>まど</rt></ruby>がある<ruby>部屋<rt>へや</rt></ruby>で、<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>日差<rt>ひざ</rt></ruby>しがもっとも<ruby>部屋<rt>へや</rt></ruby>の<ruby>奥<rt>おく</rt></ruby>まで<ruby>届<rt>とど</rt></ruby>くのはいつかな？',
    choices: [
      '<ruby>春分<rt>しゅんぶん</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>',
      '<ruby>夏至<rt>げし</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>',
      '<ruby>秋分<rt>しゅうぶん</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>',
      '<ruby>冬至<rt>とうじ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>'
    ],
    answerIndex: 3,
    explanation: '<ruby>冬至<rt>とうじ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>は<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>南中高度<rt>なんちゅうこうど</rt></ruby>（<ruby>真南<rt>まみなみ</rt></ruby>に<ruby>来<rt>き</rt></ruby>たときの<ruby>高<rt>たか</rt></ruby>さ）が１<ruby>年<rt>ねん</rt></ruby>でいちばん<ruby>低<rt>ひく</rt></ruby>いため、<ruby>影<rt>かげ</rt></ruby>が<ruby>長<rt>なが</rt></ruby>くのびて<ruby>部屋<rt>へや</rt></ruby>のいちばん<ruby>奥<rt>おく</rt></ruby>まで<ruby>日差<rt>ひざ</rt></ruby>しが<ruby>届<rt>とど</rt></ruby>くよ。'
  },
  {
    id: 'off_t4_2_3',
    chapter: 2,
    isOfficial: true,
    question: '<ruby>皆既日食<rt>かいきにっしょく</rt></ruby>のときに、<ruby>太陽<rt>たいよう</rt></ruby>のまわりで<ruby>白<rt>しろ</rt></ruby>く<ruby>真珠色<rt>しんじゅいろ</rt></ruby>にかがやいて<ruby>見<rt>み</rt></ruby>える<ruby>大気<rt>たいき</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>呼<rt>よ</rt></ruby>ぶかな？',
    choices: ['コロナ', 'オーロラ', 'プロミネンス', 'ベイリービーズ'],
    answerIndex: 0,
    explanation: '<ruby>皆既日食<rt>かいきにっしょく</rt></ruby>で<ruby>太陽<rt>たいよう</rt></ruby>がすっぽり<ruby>隠<rt>かく</rt></ruby>れたときに、まわりに<ruby>白<rt>しろ</rt></ruby>く<ruby>広<rt>ひろ</rt></ruby>がる100<ruby>万<rt>まん</rt></ruby>℃<ruby>以上<rt>いじょう</rt></ruby>の<ruby>高温<rt>こうおん</rt></ruby><ruby>大気<rt>たいき</rt></ruby>を「コロナ」と<ruby>呼<rt>よ</rt></ruby>ぶよ。'
  },
  {
    id: 'off_t4_2_4',
    chapter: 2,
    isOfficial: true,
    question: '<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>表面<rt>ひょうめん</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>はおよそ<ruby>何度<rt>なんど</rt></ruby>くらいかな？',
    choices: ['600℃', '6000℃', '６<ruby>万<rt>まん</rt></ruby>℃', '600<ruby>万<rt>まん</rt></ruby>℃'],
    answerIndex: 1,
    explanation: '<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>表面<rt>ひょうめん</rt></ruby>（<ruby>光球<rt>こうきゅう</rt></ruby>）の<ruby>温度<rt>おんど</rt></ruby>はおよそ6000℃だよ。<ruby>表面<rt>ひょうめん</rt></ruby>にある<ruby>黒点<rt>こくてん</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>はまわりより<ruby>低<rt>ひく</rt></ruby>く<ruby>約<rt>やく</rt></ruby>4500℃なんだ。'
  },
  {
    id: 'off_t4_2_5',
    chapter: 2,
    isOfficial: true,
    question: '<ruby>日食<rt>にっしょく</rt></ruby>がおきるときの、３つの<ruby>天体<rt>てんたい</rt></ruby>のならび<ruby>順<rt>じゅん</rt></ruby>はどうなっているかな？',
    choices: [
      '<ruby>地球<rt>ちきゅう</rt></ruby>ー<ruby>太陽<rt>たいよう</rt></ruby>ー<ruby>月<rt>つき</rt></ruby>',
      '<ruby>地球<rt>ちきゅう</rt></ruby>ー<ruby>月<rt>つき</rt></ruby>ー<ruby>太陽<rt>たいよう</rt></ruby>',
      '<ruby>太陽<rt>たいよう</rt></ruby>ー<ruby>地球<rt>ちきゅう</rt></ruby>ー<ruby>月<rt>つき</rt></ruby>',
      '<ruby>月<rt>つき</rt></ruby>ー<ruby>太陽<rt>たいよう</rt></ruby>ー<ruby>地球<rt>ちきゅう</rt></ruby>'
    ],
    answerIndex: 1,
    explanation: '<ruby>日食<rt>にっしょく</rt></ruby>は<ruby>月<rt>つき</rt></ruby>が<ruby>太陽<rt>たいよう</rt></ruby>を<ruby>隠<rt>かく</rt></ruby>す<ruby>現象<rt>げんしょう</rt></ruby>なので、「<ruby>地球<rt>ちきゅう</rt></ruby>ー<ruby>月<rt>つき</rt></ruby>ー<ruby>太陽<rt>たいよう</rt></ruby>」の<ruby>順<rt>じゅん</rt></ruby>にならぶよ（<ruby>日食<rt>にっしょく</rt></ruby>のときの<ruby>月<rt>つき</rt></ruby>は<ruby>新月<rt>しんげつ</rt></ruby>）。'
  },

  // ==========================================
  // 第3章：地球の仲間たち（太陽系・惑星・流星群）（全6問）
  // ==========================================
  {
    id: 'off_t4_3_1',
    chapter: 3,
    isOfficial: true,
    question: '<ruby>夜空<rt>よぞら</rt></ruby>に<ruby>見<rt>み</rt></ruby>える<ruby>惑星<rt>わくせい</rt></ruby>の<ruby>様子<rt>ようす</rt></ruby>について、まちがっている<ruby>説明<rt>せつめい</rt></ruby>はどれかな？',
    choices: [
      '<ruby>星<rt>ほし</rt></ruby>のようにあまりチカチカまたたかない',
      '<ruby>毎日<rt>まいにち</rt></ruby><ruby>観察<rt>かんさつ</rt></ruby>していると<ruby>星座<rt>せいざ</rt></ruby>の<ruby>間<rt>あいだ</rt></ruby>を<ruby>動<rt>うご</rt></ruby>いていく',
      '<ruby>明<rt>あ</rt></ruby>け<ruby>方<rt>がた</rt></ruby>か<ruby>夕方<rt>ゆうがた</rt></ruby>にしか<ruby>見<rt>み</rt></ruby>えないものもある',
      '<ruby>肉眼<rt>にくがん</rt></ruby>で<ruby>見<rt>み</rt></ruby>るとほかの<ruby>星<rt>ほし</rt></ruby>よりとても<ruby>近<rt>ちか</rt></ruby>くに<ruby>見<rt>み</rt></ruby>える'
    ],
    answerIndex: 3,
    explanation: '<ruby>惑星<rt>わくせい</rt></ruby>もはるか<ruby>遠<rt>とお</rt></ruby>くにあるため、<ruby>見<rt>み</rt></ruby>た<ruby>目<rt>め</rt></ruby>の<ruby>距離感<rt>きょりかん</rt></ruby>だけで<ruby>近<rt>ちか</rt></ruby>いか<ruby>遠<rt>とお</rt></ruby>いかはわかりません。またたかないことや、<ruby>位置<rt>いち</rt></ruby>が<ruby>星座<rt>せいざ</rt></ruby>の<ruby>間<rt>あいだ</rt></ruby>を<ruby>動<rt>うご</rt></ruby>くことが<ruby>大<rt>おお</rt></ruby>きな<ruby>特徴<rt>とくちょう</rt></ruby>だよ。'
  },
  {
    id: 'off_t4_3_2',
    chapter: 3,
    isOfficial: true,
    question: '<ruby>望遠鏡<rt>ぼうえんきょう</rt></ruby>で<ruby>見<rt>み</rt></ruby>ると、<ruby>月<rt>つき</rt></ruby>のように<ruby>満<rt>み</rt></ruby>ち<ruby>欠<rt>か</rt></ruby>けして<ruby>見<rt>み</rt></ruby>える<ruby>惑星<rt>わくせい</rt></ruby>は<ruby>水星<rt>すいせい</rt></ruby>のほかにどれかな？',
    choices: ['<ruby>金星<rt>きんせい</rt></ruby>', '<ruby>火星<rt>かせい</rt></ruby>', '<ruby>木星<rt>もくせい</rt></ruby>', '<ruby>土星<rt>どせい</rt></ruby>'],
    answerIndex: 0,
    explanation: '<ruby>地球<rt>ちきゅう</rt></ruby>より<ruby>内側<rt>うちがわ</rt></ruby>を<ruby>回<rt>まわ</rt></ruby>る<ruby>内惑星<rt>ないわくせい</rt></ruby>（<ruby>水星<rt>すいせい</rt></ruby>と<ruby>金星<rt>きんせい</rt></ruby>）は、<ruby>太陽<rt>たいよう</rt></ruby>と<ruby>地球<rt>ちきゅう</rt></ruby>との<ruby>位置関係<rt>いちかんけい</rt></ruby>が<ruby>変<rt>か</rt></ruby>わるため、<ruby>月<rt>つき</rt></ruby>のように<ruby>満<rt>み</rt></ruby>ち<ruby>欠<rt>か</rt></ruby>けして<ruby>見<rt>み</rt></ruby>えるよ。'
  },
  {
    id: 'off_t4_3_3',
    chapter: 3,
    isOfficial: true,
    question: '<ruby>太陽系<rt>たいようけい</rt></ruby>の８つの<ruby>惑星<rt>わくせい</rt></ruby>のなかで、もっとも<ruby>太陽<rt>たいよう</rt></ruby>から<ruby>遠<rt>とお</rt></ruby>いところを<ruby>回<rt>まわ</rt></ruby>っているのはどれかな？',
    choices: [
      '<ruby>天王星<rt>てんのうせい</rt></ruby>',
      '<ruby>海王星<rt>かいおうせい</rt></ruby>',
      '<ruby>冥王星<rt>めいおうせい</rt></ruby>',
      'エリス'
    ],
    answerIndex: 1,
    explanation: '<ruby>太陽系<rt>たいようけい</rt></ruby>の<ruby>惑星<rt>わくせい</rt></ruby>でいちばん<ruby>遠<rt>とお</rt></ruby>いのは「<ruby>海王星<rt>かいおうせい</rt></ruby>」だよ。<ruby>冥王星<rt>めいおうせい</rt></ruby>やエリスは2006<ruby>年<rt>ねん</rt></ruby>に「<ruby>準惑星<rt>じゅんわくせい</rt></ruby>」に<ruby>分類<rt>ぶんるい</rt></ruby>されたよ。'
  },
  {
    id: 'off_t4_3_4',
    chapter: 3,
    isOfficial: true,
    question: '<ruby>太陽系<rt>たいようけい</rt></ruby>の８つの<ruby>惑星<rt>わくせい</rt></ruby>のなかで、もっとも<ruby>小<rt>ちい</rt></ruby>さな<ruby>惑星<rt>わくせい</rt></ruby>はどれかな？',
    choices: ['<ruby>水星<rt>すいせい</rt></ruby>', '<ruby>金星<rt>きんせい</rt></ruby>', '<ruby>地球<rt>ちきゅう</rt></ruby>', '<ruby>火星<rt>かせい</rt></ruby>'],
    answerIndex: 0,
    explanation: '８つの<ruby>惑星<rt>わくせい</rt></ruby>の<ruby>中<rt>なか</rt></ruby>でいちばん<ruby>小<rt>ちい</rt></ruby>さいのは「<ruby>水星<rt>すいせい</rt></ruby>」だよ。<ruby>小<rt>ちい</rt></ruby>さい<ruby>順<rt>じゅん</rt></ruby>にならべると「<ruby>水星<rt>すいせい</rt></ruby>＜<ruby>火星<rt>かせい</rt></ruby>＜<ruby>金星<rt>きんせい</rt></ruby>＜<ruby>地球<rt>ちきゅう</rt></ruby>＜<ruby>海王星<rt>かいおうせい</rt></ruby>＜<ruby>天王星<rt>てんのうせい</rt></ruby>＜<ruby>土星<rt>どせい</rt></ruby>＜<ruby>木星<rt>もくせい</rt></ruby>」となるよ。'
  },
  {
    id: 'off_t4_3_5',
    chapter: 3,
    isOfficial: true,
    question: '<ruby>毎年<rt>まいとし</rt></ruby>８<ruby>月<rt>がつ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>ごろ、たくさんの<ruby>流<rt>なが</rt></ruby>れ<ruby>星<rt>ぼし</rt></ruby>が<ruby>夜空<rt>よぞら</rt></ruby>をかける<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>流星群<rt>りゅうせいぐん</rt></ruby>は<ruby>何<rt>なに</rt></ruby>かな？',
    choices: [
      'しぶんぎ<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>',
      'ペルセウス<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>',
      'しし<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>',
      'ふたご<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>'
    ],
    answerIndex: 1,
    explanation: '８<ruby>月中旬<rt>がつちゅうじゅん</rt></ruby>に<ruby>見<rt>み</rt></ruby>られる<ruby>三大流星群<rt>さんだいりゅうせいぐん</rt></ruby>の１つが「ペルセウス<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>」だよ。１<ruby>月<rt>がつ</rt></ruby>はしぶんぎ<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>、12<ruby>月<rt>がつ</rt></ruby>はふたご<ruby>座<rt>ざ</rt></ruby><ruby>流星群<rt>りゅうせいぐん</rt></ruby>が<ruby>有名<rt>ゆうめい</rt></ruby>だよ。'
  },
  {
    id: 'off_t4_3_6',
    chapter: 3,
    isOfficial: true,
    question: '<ruby>小<rt>ちい</rt></ruby>さな<ruby>天体望遠鏡<rt>てんたいぼうえんきょう</rt></ruby>で<ruby>見<rt>み</rt></ruby>ても、はっきりと<ruby>美<rt>うつく</rt></ruby>しい「<ruby>環<rt>わ</rt></ruby>（わっか）」が<ruby>観察<rt>かんさつ</rt></ruby>できる<ruby>惑星<rt>わくせい</rt></ruby>はどれかな？',
    choices: ['<ruby>金星<rt>きんせい</rt></ruby>', '<ruby>火星<rt>かせい</rt></ruby>', '<ruby>木星<rt>もくせい</rt></ruby>', '<ruby>土星<rt>どせい</rt></ruby>'],
    answerIndex: 3,
    explanation: '<ruby>木星型惑星<rt>もくせいがたわくせい</rt></ruby>にはすべて<ruby>環<rt>わ</rt></ruby>がありますが、<ruby>氷<rt>こおり</rt></ruby>や<ruby>岩石<rt>がんせき</rt></ruby>のかけらでできた<ruby>巨大<rt>きょだい</rt></ruby>で<ruby>美<rt>うつく</rt></ruby>しい<ruby>環<rt>わ</rt></ruby>をはっきりと<ruby>見<rt>み</rt></ruby>せてくれるのは「<ruby>土星<rt>どせい</rt></ruby>」だよ！'
  },

  // ==========================================
  // 第4章：夜空は星のキャンバス（四季の星座）（全5問）
  // ==========================================
  {
    id: 'off_t4_4_1',
    chapter: 4,
    isOfficial: true,
    question: '<ruby>北<rt>きた</rt></ruby>の<ruby>方角<rt>ほうがく</rt></ruby>の<ruby>空<rt>そら</rt></ruby>にあって、１<ruby>年中<rt>ねんじゅう</rt></ruby>ほとんど<ruby>動<rt>うご</rt></ruby>かない２<ruby>等星<rt>とうせい</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>呼<rt>よ</rt></ruby>ぶかな？',
    choices: [
      '<ruby>周極星<rt>しゅうきょくせい</rt></ruby>',
      'ツバーン',
      'ミザール',
      '<ruby>北極星<rt>ほっきょくせい</rt></ruby>'
    ],
    answerIndex: 3,
    explanation: '<ruby>地軸<rt>ちじく</rt></ruby>の<ruby>北極<rt>ほっきょく</rt></ruby>の<ruby>延長線上<rt>えんちょうせんじょう</rt></ruby>にある「<ruby>北極星<rt>ほっきょくせい</rt></ruby>（ポラリス）」は、<ruby>地球<rt>ちきゅう</rt></ruby>が<ruby>自転<rt>じてん</rt></ruby>しても１<ruby>年中<rt>ねんじゅう</rt></ruby>ほぼ<ruby>同<rt>おな</rt></ruby>じ<ruby>位置<rt>いち</rt></ruby>に<ruby>見<rt>み</rt></ruby>え、<ruby>昔<rt>むかし</rt></ruby>から<ruby>旅人<rt>たびびと</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>目印<rt>めじるし</rt></ruby>だったよ。'
  },
  {
    id: 'off_t4_4_2',
    chapter: 4,
    isOfficial: true,
    question: '<ruby>春<rt>はる</rt></ruby>の<ruby>大曲線<rt>だいきょくせん</rt></ruby>をさがすときは、<ruby>北斗七星<rt>ほくとしちせい</rt></ruby>の<ruby>柄<rt>え</rt></ruby>からのばして、うしかい<ruby>座<rt>ざ</rt></ruby>のアルクトゥルスと、さらに<ruby>何<rt>なん</rt></ruby>という１<ruby>等星<rt>とうせい</rt></ruby>を<ruby>通<rt>とお</rt></ruby>るかな？',
    choices: ['デネボラ', 'レグルス', 'スピカ', 'コルヒドラ'],
    answerIndex: 2,
    explanation: '<ruby>北斗七星<rt>ほくとしちせい</rt></ruby>の<ruby>柄<rt>え</rt></ruby>からアルクトゥルス（<ruby>麦星<rt>むぎぼし</rt></ruby>）を<ruby>通<rt>とお</rt></ruby>り、おとめ<ruby>座<rt>ざ</rt></ruby>の１<ruby>等星<rt>とうせい</rt></ruby>「スピカ（<ruby>真珠星<rt>しんじゅぼし</rt></ruby>）」へと<ruby>続<rt>つづ</rt></ruby>く<ruby>雄大<rt>ゆうだい</rt></ruby>な<ruby>曲線<rt>きょくせん</rt></ruby>を「<ruby>春<rt>はる</rt></ruby>の<ruby>大曲線<rt>だいきょくせん</rt></ruby>」と<ruby>呼<rt>よ</rt></ruby>ぶよ。'
  },
  {
    id: 'off_t4_4_3',
    chapter: 4,
    isOfficial: true,
    question: '「<ruby>夏<rt>なつ</rt></ruby>の<ruby>大三角<rt>だいさんかく</rt></ruby>」をつくる<ruby>星<rt>ほし</rt></ruby>は、こと<ruby>座<rt>ざ</rt></ruby>のベガ（<ruby>織<rt>おり</rt></ruby>ひめ<ruby>星<rt>ぼし</rt></ruby>）、わし<ruby>座<rt>ざ</rt></ruby>のアルタイル（ひこ<ruby>星<rt>ぼし</rt></ruby>）と、はくちょう<ruby>座<rt>ざ</rt></ruby>の<ruby>何<rt>なん</rt></ruby>という１<ruby>等星<rt>とうせい</rt></ruby>かな？',
    choices: ['デネブ', 'アンタレス', 'フォーマルハウト', 'ガーネットスター'],
    answerIndex: 0,
    explanation: '<ruby>夏<rt>なつ</rt></ruby>の<ruby>大三角<rt>だいさんかく</rt></ruby>は、ベガ、アルタイル、そしてはくちょう<ruby>座<rt>ざ</rt></ruby>のしっぽにある１<ruby>等星<rt>とうせい</rt></ruby>「デネブ」を<ruby>結<rt>むす</rt></ruby>んでできる<ruby>大<rt>おお</rt></ruby>きな<ruby>三角形<rt>さんかっけい</rt></ruby>だよ。'
  },
  {
    id: 'off_t4_4_4',
    chapter: 4,
    isOfficial: true,
    question: '<ruby>秋<rt>あき</rt></ruby>の<ruby>夜空<rt>よぞら</rt></ruby>に<ruby>広<rt>ひろ</rt></ruby>がる「<ruby>秋<rt>あき</rt></ruby>の<ruby>四辺形<rt>しへんけい</rt></ruby>」は、ペガスス<ruby>座<rt>ざ</rt></ruby>の３つの<ruby>星<rt>ほし</rt></ruby>と、あとひとつ<ruby>何座<rt>なにざ</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>をつないでできているかな？',
    choices: [
      'くじら<ruby>座<rt>ざ</rt></ruby>',
      'カシオペヤ<ruby>座<rt>ざ</rt></ruby>',
      'ペルセウス<ruby>座<rt>ざ</rt></ruby>',
      'アンドロメダ<ruby>座<rt>ざ</rt></ruby>'
    ],
    answerIndex: 3,
    explanation: '「<ruby>秋<rt>あき</rt></ruby>の<ruby>四辺形<rt>しへんけい</rt></ruby>（ペガススの<ruby>四辺形<rt>しへんけい</rt></ruby>）」の４つの<ruby>角<rt>かど</rt></ruby>のうち、１つはアンドロメダ<ruby>座<rt>ざ</rt></ruby>の<ruby>頭<rt>あたま</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>（アルフェラッツ）なんだよ。'
  },
  {
    id: 'off_t4_4_5',
    chapter: 4,
    isOfficial: true,
    question: '「<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>大三角<rt>だいさんかく</rt></ruby>」をつくる<ruby>星<rt>ほし</rt></ruby>は、シリウス、プロキオンと、オリオン<ruby>座<rt>ざ</rt></ruby>の<ruby>何<rt>なん</rt></ruby>という<ruby>赤<rt>あか</rt></ruby>い１<ruby>等星<rt>とうせい</rt></ruby>かな？',
    choices: ['リゲル', 'ベテルギウス', 'アルデバラン', 'カペラ'],
    answerIndex: 1,
    explanation: '<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>大三角<rt>だいさんかく</rt></ruby>は、おおいぬ<ruby>座<rt>ざ</rt></ruby>のシリウス、こいぬ<ruby>座<rt>ざ</rt></ruby>のプロキオン、そしてオリオン<ruby>座<rt>ざ</rt></ruby>の<ruby>右肩<rt>みぎかた</rt></ruby>に<ruby>光<rt>ひか</rt></ruby>る<ruby>赤色超巨星<rt>せきしょくちょうきょせい</rt></ruby>「ベテルギウス」を<ruby>結<rt>むす</rt></ruby>んだ<ruby>三角形<rt>さんかっけい</rt></ruby>だよ。'
  },

  // ==========================================
  // 第5章：星と銀河の世界（恒星・星団・星雲・銀河）（全5問）
  // ==========================================
  {
    id: 'off_t4_5_1',
    chapter: 5,
    isOfficial: true,
    question: 'オリオン<ruby>座<rt>ざ</rt></ruby>の<ruby>赤<rt>あか</rt></ruby>い<ruby>超巨星<rt>ちょうきょせい</rt></ruby>「ベテルギウス」の<ruby>直径<rt>ちょっけい</rt></ruby>は、<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>直径<rt>ちょっけい</rt></ruby>のおよそ<ruby>何倍<rt>なんばい</rt></ruby>くらいかな？',
    choices: ['10<ruby>倍<rt>ばい</rt></ruby>', '100<ruby>倍<rt>ばい</rt></ruby>', '500<ruby>倍<rt>ばい</rt></ruby>', '900<ruby>倍<rt>ばい</rt></ruby>'],
    answerIndex: 3,
    explanation: 'ベテルギウスの<ruby>直径<rt>ちょっけい</rt></ruby>は<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>約<rt>やく</rt></ruby>900<ruby>倍<rt>ばい</rt></ruby>もある<ruby>超巨大<rt>ちょうきょだい</rt></ruby>な<ruby>星<rt>ほし</rt></ruby>！もし<ruby>太陽系<rt>たいようけい</rt></ruby>の<ruby>中心<rt>ちゅうしん</rt></ruby>に<ruby>置<rt>お</rt></ruby>いたら、<ruby>木星<rt>もくせい</rt></ruby>の<ruby>軌道<rt>きどう</rt></ruby>あたりまで<ruby>飲<rt>の</rt></ruby>み<ruby>込<rt>こ</rt></ruby>まれてしまう<ruby>大<rt>おお</rt></ruby>きさだよ。'
  },
  {
    id: 'off_t4_5_2',
    chapter: 5,
    isOfficial: true,
    question: '<ruby>夜空<rt>よぞら</rt></ruby>で<ruby>光<rt>ひか</rt></ruby>る<ruby>星<rt>ほし</rt></ruby>（<ruby>恒星<rt>こうせい</rt></ruby>）の<ruby>色<rt>いろ</rt></ruby>の<ruby>違<rt>ちが</rt></ruby>いは、<ruby>星<rt>ほし</rt></ruby>の<ruby>何<rt>なに</rt></ruby>の<ruby>違<rt>ちが</rt></ruby>いと<ruby>関係<rt>かんけい</rt></ruby>しているかな？',
    choices: [
      '<ruby>星<rt>ほし</rt></ruby>の<ruby>表面<rt>ひょうめん</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>',
      '<ruby>星<rt>ほし</rt></ruby>の<ruby>表面<rt>ひょうめん</rt></ruby>の<ruby>成分<rt>せいぶん</rt></ruby>',
      '<ruby>星<rt>ほし</rt></ruby>の<ruby>中心<rt>ちゅうしん</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>',
      '<ruby>地球<rt>ちきゅう</rt></ruby>から<ruby>星<rt>ほし</rt></ruby>までの<ruby>距離<rt>きょり</rt></ruby>'
    ],
    answerIndex: 0,
    explanation: '<ruby>星<rt>ほし</rt></ruby>の<ruby>色<rt>いろ</rt></ruby>は<ruby>表面温度<rt>ひょうめんおんど</rt></ruby>を<ruby>表<rt>あらわ</rt></ruby>しているよ。<ruby>青白<rt>あおじろ</rt></ruby>くかがやく<ruby>星<rt>ほし</rt></ruby>（リゲルなど）は１<ruby>万<rt>まん</rt></ruby>℃<ruby>以上<rt>いじょう</rt></ruby>と<ruby>高温<rt>こうおん</rt></ruby>で、<ruby>赤<rt>あか</rt></ruby>っぽくかがやく<ruby>星<rt>ほし</rt></ruby>（ベテルギウスなど）は<ruby>約<rt>やく</rt></ruby>3000℃と<ruby>温度<rt>おんど</rt></ruby>が<ruby>低<rt>ひく</rt></ruby>いんだ。'
  },
  {
    id: 'off_t4_5_3',
    chapter: 5,
    isOfficial: true,
    question: 'おうし<ruby>座<rt>ざ</rt></ruby>にある「すばる（プレアデス<ruby>星団<rt>せいだん</rt></ruby>）」のように、<ruby>数十<rt>すうじゅう</rt></ruby>〜<ruby>数百個<rt>すうひゃっこ</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>がまばらに<ruby>集<rt>あつ</rt></ruby>まった<ruby>天体<rt>てんたい</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>呼<rt>よ</rt></ruby>ぶかな？',
    choices: [
      '<ruby>球状星団<rt>きゅうじょうせいだん</rt></ruby>',
      '<ruby>星雲<rt>せいうん</rt></ruby>',
      '<ruby>銀河<rt>ぎんが</rt></ruby>',
      '<ruby>散開星団<rt>さんかいせいだん</rt></ruby>'
    ],
    answerIndex: 3,
    explanation: '<ruby>生<rt>う</rt></ruby>まれたばかりの<ruby>若<rt>わか</rt></ruby>い<ruby>星<rt>ほし</rt></ruby>たちが<ruby>群<rt>む</rt></ruby>れている<ruby>集<rt>あつ</rt></ruby>まりを「<ruby>散開星団<rt>さんかいせいだん</rt></ruby>」と<ruby>呼<rt>よ</rt></ruby>ぶよ。すばるは<ruby>肉眼<rt>にくがん</rt></ruby>でもいくつかの<ruby>星<rt>ほし</rt></ruby>が<ruby>集<rt>あつ</rt></ruby>まっているのが<ruby>見<rt>み</rt></ruby>えるよ。'
  },
  {
    id: 'off_t4_5_4',
    chapter: 5,
    isOfficial: true,
    question: '<ruby>夜空<rt>よぞら</rt></ruby>を<ruby>白<rt>しろ</rt></ruby>く<ruby>帯状<rt>おびじょう</rt></ruby>に<ruby>横切<rt>よこぎ</rt></ruby>る「<ruby>天<rt>あま</rt></ruby>の<ruby>川<rt>がわ</rt></ruby>」の<ruby>正体<rt>しょうたい</rt></ruby>は<ruby>何<rt>なに</rt></ruby>かな？',
    choices: [
      '<ruby>宇宙<rt>うちゅう</rt></ruby>のミルクの<ruby>川<rt>かわ</rt></ruby>',
      'オーロラのような<ruby>地球<rt>ちきゅう</rt></ruby>の<ruby>大気現象<rt>たいきげんしょう</rt></ruby>',
      '<ruby>無数<rt>むすう</rt></ruby>の<ruby>星<rt>ほし</rt></ruby>が<ruby>集<rt>あつ</rt></ruby>まった<ruby>銀河系<rt>ぎんがけい</rt></ruby>を<ruby>内側<rt>うちがわ</rt></ruby>から<ruby>見<rt>み</rt></ruby>た<ruby>姿<rt>すがた</rt></ruby>',
      '<ruby>銀河系<rt>ぎんがけい</rt></ruby>の<ruby>外側<rt>そとがわ</rt></ruby>にある<ruby>遠<rt>とお</rt></ruby>い<ruby>銀河<rt>ぎんが</rt></ruby>の<ruby>集<rt>あつ</rt></ruby>まり'
    ],
    answerIndex: 2,
    explanation: '<ruby>天<rt>あま</rt></ruby>の<ruby>川<rt>がわ</rt></ruby>の<ruby>正体<rt>しょうたい</rt></ruby>は、<ruby>太陽系<rt>たいようけい</rt></ruby>を<ruby>含<rt>ふく</rt></ruby>む<ruby>数千億個<rt>すうせんおくこ</rt></ruby>もの<ruby>星<rt>ほし</rt></ruby>の<ruby>大集団<rt>だいしゅうだん</rt></ruby>「<ruby>天<rt>あま</rt></ruby>の<ruby>川銀河<rt>がわぎんが</rt></ruby>（<ruby>銀河系<rt>ぎんがけい</rt></ruby>）」を、<ruby>地球<rt>ちきゅう</rt></ruby>から<ruby>円盤<rt>えんばん</rt></ruby>の<ruby>内側<rt>うちがわ</rt></ruby><ruby>越<rt>ご</rt></ruby>しに<ruby>見渡<rt>みわた</rt></ruby>した<ruby>姿<rt>すがた</rt></ruby>だよ。'
  },
  {
    id: 'off_t4_5_5',
    chapter: 5,
    isOfficial: true,
    question: 'オリオン<ruby>座<rt>ざ</rt></ruby>の<ruby>三<rt>み</rt></ruby>つ<ruby>星<rt>ぼし</rt></ruby>のすぐ<ruby>下<rt>した</rt></ruby>にあって、<ruby>肉眼<rt>にくがん</rt></ruby>でもぼんやり<ruby>光<rt>ひか</rt></ruby>る<ruby>雲<rt>くも</rt></ruby>のように<ruby>見<rt>み</rt></ruby>える、<ruby>新<rt>あたら</rt></ruby>しい<ruby>星<rt>ほし</rt></ruby>が<ruby>生<rt>う</rt></ruby>まれている<ruby>場所<rt>ばしょ</rt></ruby>（<ruby>星雲<rt>せいうん</rt></ruby>）は<ruby>何<rt>なに</rt></ruby>かな？',
    choices: [
      'オリオン<ruby>大星雲<rt>だいせいうん</rt></ruby>',
      '<ruby>大<rt>だい</rt></ruby>マゼラン<ruby>雲<rt>うん</rt></ruby>',
      'アンドロメダ<ruby>銀河<rt>ぎんが</rt></ruby>',
      'かに<ruby>星雲<rt>せいうん</rt></ruby>'
    ],
    answerIndex: 0,
    explanation: 'オリオン<ruby>座<rt>ざ</rt></ruby>の<ruby>小三ツ星付近<rt>こみつぼしふきん</rt></ruby>にある「オリオン<ruby>大星雲<rt>だいせいうん</rt></ruby>（M42）」は、ガスや<ruby>塵<rt>ちり</rt></ruby>が<ruby>集<rt>あつ</rt></ruby>まり<ruby>新<rt>あたら</rt></ruby>しい<ruby>恒星<rt>こうせい</rt></ruby>たちが<ruby>次々<rt>つぎつぎ</rt></ruby>と<ruby>誕生<rt>たんじょう</rt></ruby>している<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>散光星雲<rt>さんこうせいうん</rt></ruby>だよ。'
  },

  // ==========================================
  // 第6章：気軽にスターウォッチング（観察入門）（全4問）
  // ==========================================
  {
    id: 'off_t4_6_1',
    chapter: 6,
    isOfficial: true,
    question: '<ruby>星空観察<rt>ほしぞらかんさつ</rt></ruby>に<ruby>出<rt>で</rt></ruby>かけるときの<ruby>必需品<rt>ひつじゅひん</rt></ruby>「<ruby>星空観察<rt>ほしぞらかんさつ</rt></ruby>の７つ<ruby>道具<rt>どうぐ</rt></ruby>」に<ruby>含<rt>ふく</rt></ruby>まれるものはどれかな？',
    choices: [
      '<ruby>雨<rt>あめ</rt></ruby>がっぱ',
      'ゲーム<ruby>機<rt>き</rt></ruby>',
      '<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>',
      'かいちゅう<ruby>電灯<rt>でんとう</rt></ruby>'
    ],
    answerIndex: 3,
    explanation: '<ruby>星空観察<rt>ほしぞらかんさつ</rt></ruby>の７つ<ruby>道具<rt>どうぐ</rt></ruby>は「<ruby>星座早見盤<rt>せいざはやみばん</rt></ruby>、コンパス、<ruby>懐中電灯<rt>かいちゅうでんとう</rt></ruby>、<ruby>上着<rt>うわぎ</rt></ruby>、<ruby>時計<rt>とけい</rt></ruby>、レジャーシート、<ruby>双眼鏡<rt>そうがんきょう</rt></ruby>や<ruby>望遠鏡<rt>ぼうえんきょう</rt></ruby>」だよ。<ruby>懐中電灯<rt>かいちゅうでんとう</rt></ruby>には<ruby>赤<rt>あか</rt></ruby>いセロファンを<ruby>貼<rt>は</rt></ruby>るとまぶしくないよ。'
  },
  {
    id: 'off_t4_6_2',
    chapter: 6,
    isOfficial: true,
    question: '<ruby>星空観察<rt>ほしぞらかんさつ</rt></ruby>をするとき、<ruby>暗<rt>くら</rt></ruby>い<ruby>夜空<rt>よぞら</rt></ruby>や<ruby>星<rt>ほし</rt></ruby>によく<ruby>目<rt>め</rt></ruby>が<ruby>慣<rt>な</rt></ruby>れるまでには、およそ<ruby>何分<rt>なんぷん</rt></ruby>くらい<ruby>待<rt>ま</rt></ruby>つとよいかな？',
    choices: [
      '30<ruby>秒<rt>びょう</rt></ruby>',
      '２<ruby>分<rt>ふん</rt></ruby>',
      '５<ruby>分<rt>ふん</rt></ruby>',
      '15<ruby>分<rt>ふん</rt></ruby>'
    ],
    answerIndex: 3,
    explanation: '<ruby>明<rt>あか</rt></ruby>るい<ruby>部屋<rt>へや</rt></ruby>から<ruby>暗<rt>くら</rt></ruby>い<ruby>場所<rt>ばしょ</rt></ruby>に<ruby>出<rt>で</rt></ruby>て<ruby>星<rt>ほし</rt></ruby>がよく<ruby>見<rt>み</rt></ruby>えるようになるには、<ruby>目<rt>め</rt></ruby>が<ruby>暗闇<rt>くらやみ</rt></ruby>に<ruby>順応<rt>じゅんのう</rt></ruby>する<ruby>時間<rt>じかん</rt></ruby>としておよそ15<ruby>分<rt>ふん</rt></ruby>〜20<ruby>分<rt>ふん</rt></ruby><ruby>待<rt>ま</rt></ruby>つ<ruby>必要<rt>ひつよう</rt></ruby>があるよ。'
  },
  {
    id: 'off_t4_6_3',
    chapter: 6,
    isOfficial: true,
    question: '「<ruby>星座早見盤<rt>せいざはやみばん</rt></ruby>」には<ruby>描<rt>えが</rt></ruby>かれていない<ruby>天体<rt>てんたい</rt></ruby>は、<ruby>次<rt>つぎ</rt></ruby>のうちどれかな？',
    choices: [
      '１<ruby>等星<rt>とうせい</rt></ruby>',
      '<ruby>惑星<rt>わくせい</rt></ruby>',
      '<ruby>北斗七星<rt>ほくとしちせい</rt></ruby>',
      'オリオン<ruby>座<rt>ざ</rt></ruby>'
    ],
    answerIndex: 1,
    explanation: '<ruby>惑星<rt>わくせい</rt></ruby>や<ruby>月<rt>つき</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby><ruby>星座<rt>せいざ</rt></ruby>の<ruby>間<rt>あいだ</rt></ruby>を<ruby>移動<rt>いどう</rt></ruby>していくため、<ruby>年<rt>ねん</rt></ruby>じゅう<ruby>毎年<rt>まいとし</rt></ruby><ruby>使<rt>つか</rt></ruby>える<ruby>星座早見盤<rt>せいざはやみばん</rt></ruby>には<ruby>印刷<rt>いんさつ</rt></ruby>されていないんだよ。'
  },
  {
    id: 'off_t4_6_4',
    chapter: 6,
    isOfficial: true,
    question: '「<ruby>星座早見盤<rt>せいざはやみばん</rt></ruby>」を<ruby>使<rt>つか</rt></ruby>うとき、<ruby>回転盤<rt>かいてんばん</rt></ruby>の<ruby>目盛<rt>めも</rt></ruby>りはどうやって<ruby>合<rt>あ</rt></ruby>わせるかな？',
    choices: [
      '<ruby>自分<rt>じぶん</rt></ruby>の<ruby>年齢<rt>ねんれい</rt></ruby>と<ruby>体重<rt>たいじゅう</rt></ruby>を<ruby>合<rt>あ</rt></ruby>わせる',
      '<ruby>観察<rt>かんさつ</rt></ruby>する「<ruby>月日<rt>つきひ</rt></ruby>（<ruby>日付<rt>ひづけ</rt></ruby>）」と「<ruby>時刻<rt>じこく</rt></ruby>（<ruby>時間<rt>じかん</rt></ruby>）」を<ruby>合<rt>あ</rt></ruby>わせる',
      '<ruby>北極星<rt>ほっきょくせい</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さと<ruby>気温<rt>きおん</rt></ruby>を<ruby>合<rt>あ</rt></ruby>わせる',
      '<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>出<rt>で</rt></ruby>た<ruby>時間<rt>じかん</rt></ruby>と<ruby>沈<rt>しず</rt></ruby>んだ<ruby>時間<rt>じかん</rt></ruby>を<ruby>合<rt>あ</rt></ruby>わせる'
    ],
    answerIndex: 1,
    explanation: '<ruby>星座早見盤<rt>せいざはやみばん</rt></ruby>の<ruby>外枠<rt>そとわく</rt></ruby>にある「<ruby>月日<rt>つきひ</rt></ruby>」と、<ruby>内側<rt>うちがわ</rt></ruby>の<ruby>回転盤<rt>かいてんばん</rt></ruby>にある「<ruby>時刻<rt>じこく</rt></ruby>」の<ruby>目盛<rt>めも</rt></ruby>りを<ruby>一致<rt>いっち</rt></ruby>させることで、その<ruby>日時<rt>にちじ</rt></ruby>の<ruby>空<rt>そら</rt></ruby>に<ruby>見<rt>み</rt></ruby>える<ruby>星座<rt>せいざ</rt></ruby>が<ruby>楕円<rt>だえん</rt></ruby>の<ruby>窓<rt>まど</rt></ruby>に<ruby>現<rt>あらわ</rt></ruby>れるよ。'
  }
];
