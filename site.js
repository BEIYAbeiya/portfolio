const languages = ['en', 'zh-Hans', 'zh-Hant'];
const params = new URLSearchParams(location.search);
const lang = languages.includes(params.get('lang')) ? params.get('lang') : 'en';
const languageIndex = languages.indexOf(lang);
const t = (...text) => text[languageIndex];
const local = text => text[languageIndex];
const pages = ['work', 'methods', 'about'];
const requestedWork = params.get('work');
const selected = works.find(work => work.id === (requestedWork === 'water-wedding' ? 'floating-fish' : requestedWork));
const page = selected ? 'project' : pages.includes(params.get('page')) ? params.get('page') : 'home';
const labels = {
  work:t('Work','作品','作品'),
  methods:t('Methods & workshops','方法与工作坊','方法與工作坊'),
  about:t('About','关于我','關於我'),
  contact:t('Contact','联系','聯絡'),
  all:t('All work','全部作品','全部作品'),
  view:t('View project','查看作品','查看作品'),
  intro:t('Practice-led design researcher','实践导向的设计研究者','實踐導向的設計研究者'),
  theme:t('What changes when we make things together?','当我们一起动手，什么会改变？','當我們一起動手，甚麼會改變？'),
  who:t(
    'I’m Beiya Yang. My practice began with craft and materials, and has taken me into workshops, neighbourhoods, and public spaces. I explore how making changes our relationships with things, one another, and the places we live.',
    '我是杨蓓雅。我的实践从工艺与材料出发，后来走进工作坊、社区和公共空间。我想知道，动手制作会怎样改变我们与物件、彼此和所在地方的关系。',
    '我是楊蓓雅。我的實踐從工藝與材料出發，後來走進工作坊、社區和公共空間。我想知道，動手製作會怎樣改變我們與物件、彼此和所在地方的關係。')
};
const siteName = t('Beiya Yang','杨蓓雅','楊蓓雅');
const social = 'https://www.xiaohongshu.com/user/profile/5b8958c67d16420001c654a3';
const publicEmail = 'beiya0916@qq.com';
const wechatId = 'anitayangsr';

function url(nextPage = 'home', workId = '', nextLang = lang) {
  const query = new URLSearchParams();
  if (nextPage === 'project') query.set('work', workId);
  else if (nextPage !== 'home') query.set('page', nextPage);
  if (nextLang !== 'en') query.set('lang', nextLang);
  return './index.html' + (query.size ? '?' + query : '');
}

function photo(id, large = false) {
  return './assets/' + id + (large && imageSizes[id]?.large ? '-large' : '') + '.webp';
}

function photoSrcset(id) {
  const sizes = imageSizes[id];
  return sizes?.large ? photo(id) + ' ' + sizes.width + 'w, ' + photo(id, true) + ' ' + sizes.large + 'w' : '';
}

function image(id, alt, loading = 'lazy', sizes = '(max-width: 760px) 100vw, 55vw') {
  const srcset = photoSrcset(id);
  return '<img src="' + photo(id) + '"' + (srcset ? ' srcset="' + srcset + '" sizes="' + sizes + '"' : '') +
    ' alt="' + alt + '" loading="' + loading + '" decoding="async">';
}

function photoWidth(id) {
  const source = imageSizes[id];
  const width = source?.large ?? source?.width;
  return width && width < 1200 ? ' style="--photo-width:' + Math.floor(width / 1.5) + 'px"' : '';
}

function i18n() {
  return '<nav class="languages" aria-label="' + t('Language','语言','語言') + '">' +
    languages.map((code,i) => '<a href="' + url(page, selected?.id, code) + '" lang="' + code + '" hreflang="' + code + '"' +
      (code === lang ? ' aria-current="page"' : '') + '>' + ['EN','简体','繁體'][i] + '</a>').join('') + '</nav>';
}

function header() {
  return '<a class="skip" href="#main">' + t('Skip to content','跳到内容','跳到內容') + '</a><header class="top">' +
    '<a class="identity" href="' + url() + '"><strong>' + siteName + '</strong><span>' + labels.intro + '</span></a>' +
    '<nav class="nav" aria-label="' + t('Main navigation','主导航','主導覽') + '">' +
    pages.map(name => '<a href="' + url(name) + '"' + ((page === name || (page === 'project' && name === 'work')) ? ' aria-current="page"' : '') + '>' + labels[name] + '</a>').join('') +
    '<a href="' + url('about') + '#contact">' + labels.contact + '</a></nav>' + i18n() + '</header>';
}

function footer() {
  return '<footer class="footer" id="contact"><div><span class="eyebrow">' + labels.contact + '</span><h2>' +
    t('Let’s work together.','一起做个项目。','一起做個項目。') + '</h2><p>' +
    t('Exhibitions, workshops, and collaborations.','展览、工作坊和合作。','展覽、工作坊和合作。') + '</p></div>' +
    '<div class="footer-links"><a href="mailto:' + publicEmail + '">' + publicEmail + '</a>' +
    '<span>' + t('WeChat ID','微信号','微信號') + ' · ' + wechatId + '</span>' +
    '<a href="' + social + '" target="_blank" rel="noopener">' + t('Find me on Xiaohongshu','小红书 · 不定时当代艺术','小紅書 · 不定時當代藝術') +
    ' ↗</a><a href="' + url('about') + '">' + labels.about + ' ↗</a></div><small>© Beiya Yang</small></footer>';
}

function card(work) {
  return '<a class="card" href="' + url('project', work.id) + '"><div class="card-image">' +
    image(work.cover, local(work.title)) + '</div><div class="card-title"><h3>' + local(work.title) + '</h3><span aria-hidden="true">↗</span></div><p>' + work.year + '</p></a>';
}

function groupList() {
  return groups.map((group, index) => {
    const items = works.filter(work => work.group === group.id);
    return '<details class="group" open><summary><div><span class="eyebrow">' + String(index + 1).padStart(2,'0') + '</span><h3>' + local(group.title) + '</h3></div><span class="group-control" aria-hidden="true"></span></summary>' +
      '<p class="group-intro">' + local(group.intro) + '</p><div class="cards">' + items.map(card).join('') + '</div></details>';
  }).join('');
}

const featured = ['narrow','archive','care-label','weaving-qi'].map(id => works.find(work => work.id === id));
function hero() {
  const first = featured[0];
  return '<section class="hero" aria-label="' + t('Featured projects','精选作品轮播','精選作品輪播') + '" id="hero">' +
    '<a class="hero-image" id="heroImage" href="' + url('project', first.id) + '">' + image(first.heroCover ?? first.cover, local(first.title),'eager','100vw') + '</a>' +
    '<div class="hero-content"><div class="hero-word"><span aria-hidden="true">beiy</span><span class="letter-a"><a class="aperture" id="aperture" href="' + url('project', first.id) + '" aria-label="' + local(first.title) + '"></a></span></div>' +
    '<div class="hero-bottom"><a id="heroProject" class="hero-project" href="' + url('project', first.id) + '">' +
    '<span class="eyebrow" id="heroName">' + local(first.title) + '</span><strong id="heroQuestion">' + local(first.question) + '</strong>' +
    '<span class="hero-view">' + labels.view + ' ↗</span></a>' +
    '<div class="hero-controls"><div class="switches">' +
    '<button id="previous" aria-label="' + t('Previous project','上一件作品','上一件作品') + '">←</button><span id="slideCount">01 / 04</span>' +
    '<button id="next" aria-label="' + t('Next project','下一件作品','下一件作品') + '">→</button>' +
    '<button id="pause" aria-label="' + t('Pause rotation','暂停轮播','暫停輪播') + '">Ⅱ</button></div>' +
    '<a class="scroll-link" href="#practice">' + t('Scroll to explore','向下滑动','向下滑動') + ' <span aria-hidden="true">↓</span></a></div></div></div></section>';
}

function home() {
  const prompts = [
    {id:'care-label', chapter:t('From objects to daily rituals','从物件到日常动作','從物件到日常動作')},
    {id:'narrow', chapter:t('Making room for others','让别人也能动手','讓別人也能動手')},
    {id:'bamboo', chapter:t('Working in public space','走进公共空间','走進公共空間')}
  ];
  return hero() + '<section class="intro wrap" id="practice"><div><span class="eyebrow">' + labels.intro + '</span><h1>' + labels.theme + '</h1></div><div><p>' + labels.who + '</p><a class="underlink" href="' + url('about') + '">' + labels.about + ' ↗</a></div></section>' +
    '<section class="stories wrap" aria-label="' + t('Practice through projects','实践路径','實踐路徑') + '">' +
    prompts.map(({id,chapter},index) => {
      const work = works.find(item => item.id === id);
      return '<article class="story reveal"><a class="story-picture"' + photoWidth(work.detail) + ' href="' + url('project', id) + '">' + image(work.detail, local(work.title)) + '</a>' +
      '<div class="story-copy"><span class="eyebrow">' + String(index+1).padStart(2,'0') + ' / ' + chapter + '</span><h2>' + local(work.question) + '</h2>' +
      '<a class="underlink" href="' + url('project', id) + '">' + local(work.title) + ' ↗</a></div></article>';
    }).join('') + '</section>' +
    '<section class="work-section wrap"><div class="section-title"><h2>' + labels.all + '</h2><a class="underlink" href="' + url('work') + '">' + t('Work index','作品索引','作品索引') + ' ↗</a></div>' + groupList() + '</section>' +
    '<section class="inquiry wrap"><span class="eyebrow">' + t('Ongoing inquiry','还在探索','仍在探索') + '</span><h2>' +
    t('What stays with people after a workshop ends?','一次工作坊结束后，什么会留下来？','一次工作坊結束後，甚麼會留下來？') + '</h2><a class="underlink" href="' + url('methods') + '">' + labels.methods + ' ↗</a></section>';
}

function projectGallery(work) {
  return work.galleryGroups?.map(group => ({title:local(group.title), ids:group.images.split(' ')})) ??
    [{ids:[...new Set([work.cover, ...work.images.split(' ')])]}];
}

function project(work) {
  const peers = works.filter(item => item.group === work.group && item !== work);
  const gallery = projectGallery(work);
  let imageIndex = 0;
  return '<article class="wrap project"><a class="underlink" href="' + url('work') + '">← ' + labels.all + '</a><div class="case-title"><div><p class="eyebrow">' +
    local(groups.find(group => group.id === work.group).title) + ' / ' + work.year + '</p><h1>' + local(work.title) +
    '</h1><p class="case-question">' + local(work.question) + '</p>' + (work.links?.length ? '<a class="underlink case-source-link" href="#coverage">' + t('Exhibitions & coverage','展出与报道','展出與報道') + ' ↓</a>' : '') + '</div><dl>' +
    (work.credits ?? [work.facts]).map(([label, credit]) => '<dt>' + local(label) + '</dt><dd>' + local(credit) + '</dd>').join('') + '</dl></div>' +
    '<div class="case-hero"' + photoWidth(work.cover) + '>' + image(work.cover, local(work.title),'eager','(max-width: 1540px) 92vw, 1400px') + '</div>' +
    '<section class="case-story"><h2>' + t('The work','作品与过程','作品與過程') + '</h2><div>' + work.story.map((paragraph,index) =>
    (work.storyHeadings?.[index] ? '<h3>' + local(work.storyHeadings[index]) + '</h3>' : '') + '<p>' + local(paragraph) + '</p>').join('') + '</div></section>' +
    '<section class="gallery-section"><h2>' + t('Project gallery','作品图集','作品圖集') + '</h2>' + gallery.map(({title,ids}) =>
      (title ? '<h3 class="gallery-heading">' + title + '</h3>' : '') + '<div class="gallery">' + ids.map(id => {
        const index = imageIndex++;
        return '<button class="gallery-button"' + photoWidth(id) + ' data-image="' + index + '" aria-label="' + t('Open image','放大照片','放大照片') + ' ' + (index+1) + '">' + image(id, local(work.title) + ' ' + (index+1),'lazy','(max-width: 760px) 46vw, 30vw') + '</button>';
      }).join('') + '</div>'
    ).join('') + '</section>' +
    (work.links?.length ? '<section class="references" id="coverage"><h2>' + t('Exhibitions & coverage','展出与报道','展出與報道') + '</h2><ul>' +
      work.links.map(link => '<li><a href="' + link[3] + '" target="_blank" rel="noopener">' + local(link) + ' ↗</a></li>').join('') + '</ul></section>' : '') +
    '<section class="work-section"><h2>' + t('Related work','相关作品','相關作品') + '</h2><div class="cards">' + peers.map(card).join('') + '</div></section></article>' +
    '<dialog id="lightbox" aria-label="' + t('Project gallery','作品图集','作品圖集') + '"><div class="lightbox-bar"><button id="galleryPrev" aria-label="' + t('Previous image','上一张','上一張') + '">←</button><span id="galleryCount"></span><button id="galleryNext" aria-label="' + t('Next image','下一张','下一張') + '">→</button><button id="galleryClose" aria-label="' + t('Close gallery','关闭图集','關閉圖集') + '">×</button></div><img id="galleryImage" alt=""></dialog>';
}

function methodPage() {
  const workshops = [
    {
      title:t('Family Weaving and a Children’s Runway','亲子共创｜编织课与童装走秀','親子共創｜編織課與童裝走秀'),
      venue:t('Nantou Ancient Town · M.LATIN · 2026','南头古城 · M.LATIN · 2026','南頭古城 · M.LATIN · 2026'),
      text:t('At this MUYA and M.LATIN workshop, children aged four to twelve and their parents worked with chunky yarn, basic crochet, and cord-making. The children added their own knots and bows to garments and wore them on the runway. I came away thinking about how play, plain language, and time to try can make a more demanding technique accessible.',
      '木牙与 M.LATIN 在南头古城合作，把亲子编织、衣物改造和走秀放在同一场工坊。4 至 12 岁的孩子和家长从粗毛线、基础钩针和编绳开始，孩子把自己做的绳结和蝴蝶结加到衣服上，再穿着它走秀。这次我发现，换一种孩子听得懂的说法，多留一点练习时间，他们也能上手较难的技法。',
      '木牙與 M.LATIN 在南頭古城合作，把親子編織、衣物改造和走秀放在同一場工坊。4 至 12 歲的孩子和家長從粗毛線、基礎鉤針和編繩開始，孩子把自己做的繩結和蝴蝶結加到衣服上，再穿着它走秀。這次我發現，換一種孩子聽得懂的說法，多留一點練習時間，他們也能上手較難的技法。'),
      source:'https://www.xiaohongshu.com/explore/6a4a1728000000001702d1cf',
      sourceLabel:t('Read my Xiaohongshu note','读我的小红书原笔记','讀我的小紅書原筆記'),
      photo:'nantou-family-weaving',
      photoAlt:t('Children and adults work on woven panels in Nantou','孩子和家长在南头古城一起编织','孩子和家長在南頭古城一起編織')
    },
    {
      title:t('A Care Label on a Canvas Bag','干杯设计｜把养护指南做成帆布袋','乾杯設計｜把養護指南做成帆布袋'),
      venue:t('Xiaohongshu Design Week · Shenzhen','小红书设计周 · 深圳','小紅書設計週 · 深圳'),
      text:t('I brought the care-label work I started in 2019 into a workshop. Participants used canvas bags to make their own labels: what are we made of, and what instructions would we write for taking care of ourselves? Each person answered in their own way.',
      '我把 2019 年开始做的水洗标作品带进工作坊。参与者以帆布袋为载体，写下自己的「成分」和「养护方法」。有人可以把自己写成不锈钢、草坪和咖啡豆，每个人都可以有自己的答案。',
      '我把 2019 年開始做的水洗標作品帶進工作坊。參與者以帆布袋為載體，寫下自己的「成分」和「養護方法」。有人可以把自己寫成不鏽鋼、草坪和咖啡豆，每個人都可以有自己的答案。'),
      source:'https://www.xiaohongshu.com/explore/694956ee000000000d00c55f',
      sourceLabel:t('Read my Xiaohongshu note','读我的小红书原笔记','讀我的小紅書原筆記')
    },
    {
      title:t('Family Wax-Making Workshop','亲子制蜡工坊','親子製蠟工坊'),
      venue:t('Art centre workshop · August','艺术中心工作坊 · 8 月','藝術中心工作坊 · 8 月'),
      text:t('I used soy wax and beeswax to give children a chance to encounter a new material and adults a way to make alongside them. Each family could take its finished piece home.',
      '工坊用大豆蜡和蜂蜡，让孩子接触不同的材料，也给家长一个可以和孩子一起动手的机会。完成后，每个家庭都能把自己的作品带回家。',
      '工坊用大豆蠟和蜂蠟，讓孩子接觸不同的材料，也給家長一個可以和孩子一起動手的機會。完成後，每個家庭都能把自己的作品帶回家。'),
      source:'https://www.xiaohongshu.com/explore/68ce34ec00000000140097fc',
      sourceLabel:t('Read my Xiaohongshu note','读我的小红书原笔记','讀我的小紅書原筆記')
    },
    {
      title:t('A Flower, a World','一花一世界｜金箔锡纸花瓶','一花一世界｜金箔錫紙花瓶'),
      venue:t('Shenzhen Art Museum, Donghu · 2026','深圳美术馆（东湖馆）· 2026','深圳美術館（東湖館）· 2026'),
      text:t('As the workshop instructor, I used foil as a hands-on entry point into the museum’s mixed-media exhibition. Making a vessel was paired with a guided visit through the exhibition.','我在这场公教课里带领参与者用锡纸制作花瓶。动手实践与展厅导览相连，让大家从亲手处理材料开始，再回到展览看综合材料如何被使用。','我在這場公教課裡帶領參與者用錫紙製作花瓶。動手實踐與展廳導覽相連，讓大家從親手處理材料開始，再回到展覽看綜合材料如何被使用。'),
      source:'https://www.sohu.com/a/1051169251_121106875'
    },
    {
      title:t('Cyber Self-Portraits in Motion','赛博动态 AI 自画像','賽博動態 AI 自畫像'),
      venue:t('Shenzhen Museum of Contemporary Art and Urban Planning · 2026','深圳市当代艺术与城市规划馆 · 2026','深圳市當代藝術與城市規劃館 · 2026'),
      text:t('I participated as an assistant in two workshops that brought handmaking and AI together through self-portraiture.','我作为助手参与了两期工作坊。活动以自画像为题，结合手工制作与 AI。','我作為助手參與了兩期工作坊。活動以自畫像為題，結合手工製作與 AI。')
    },
    {
      title:t('Co-making in Shangri-La','香格里拉｜学校艺术共创','香格里拉｜學校藝術共創'),
      venue:t('Shangri-La residency · 2025','香格里拉驻地 · 2025','香格里拉駐地 · 2025'),
      text:t('During my residency I worked with a local special education school on a series of 22 sessions across eight days. Art-making gave students a way to take part in the residency through their own work.','驻地期间，我与当地特殊教育学校合作，在 8 天内开展 22 节共创课程，让学生通过动手制作参与这一段在地艺术实践。','駐地期間，我與當地特殊教育學校合作，在 8 天內開展 22 節共創課程，讓學生透過動手製作參與這一段在地藝術實踐。')
    }
  ];
  return '<article class="wrap inner"><span class="eyebrow">' + labels.intro + '</span><h1>' + labels.methods +
    '</h1><p class="lead">' + t('A workshop is where I find out how an idea changes when other people begin making it with me.', '工作坊让我看到，当其他人也开始动手时，一个想法会怎样改变。','工作坊讓我看到，當其他人也開始動手時，一個想法會怎樣改變。') +
    '</p><figure class="workshop-photo">' + image('36-0',t('Participants weaving at the Weaving Qi installation','参与者在《织骐》现场编织','參與者在《織騏》現場編織'),'eager','(max-width: 760px) 92vw, 700px') +
    '<figcaption><a class="underlink" href="' + url('project','weaving-qi') + '">' + t('Weaving Qi · on-site participation','《织骐》· 现场共创','《織騏》· 現場共創') + ' ↗</a></figcaption></figure><div class="method-grid">' +
    [
      [t('Observe the setting','观察现场','觀察現場'),t('I start by looking at how people already use a place, what materials are close at hand, and what would make it easier to take part.','先看人们怎么使用一个地方、手边有什么材料，以及哪些条件会影响他们参与。','先看人們怎麼使用一個地方、手邊有甚麼材料，以及哪些條件會影響他們參與。')],
      [t('Design an invitation','设计参与方式','設計參與方式'),t('I turn an idea into a concrete gesture a participant can try. In Nantou, that gesture was weaving something into a screen that was still being made.','把一个想法变成参与者可以亲手尝试的动作。在南头，这个动作是往仍在制作中的屏风里编进一小段材料。','把一個想法變成參與者可以親手嘗試的動作。在南頭，這個動作是往仍在製作中的屏風裡編進一小段材料。')],
      [t('Notice what changes','观察变化','觀察變化'),t('Through public education at Pingshan Cultural Center, I have kept returning to the material choices, ways of facilitating, and participant feedback that can inform the next workshop.','在坪山区文化馆的长期公教实践中，我持续回看材料选择、带领方式和学员反馈，再把观察带到下一次课程设计。','在坪山區文化館的長期公教實踐中，我持續回看材料選擇、帶領方式和學員反饋，再把觀察帶到下一次課程設計。')]
    ].map(([heading,copy]) => '<section><h2>' + heading + '</h2><p>' + copy + '</p></section>').join('') +
    '</div><div class="cards">' + works.filter(work => ['narrow','weaving-qi','chopsticks'].includes(work.id)).map(card).join('') + '</div>' +
    '<section class="workshop-examples"><h2>' + t('Workshop case notes','工作坊案例','工作坊案例') + '</h2><div class="timeline">' +
    workshops.map(workshop => '<section><div><span class="eyebrow">' + workshop.venue + '</span><h3>' + workshop.title + '</h3></div><div><p>' + workshop.text +
      '</p>' + (workshop.source ? '<a class="underlink" href="' + workshop.source + '" target="_blank" rel="noopener">' + (workshop.sourceLabel ?? t('Museum coverage','美术馆活动报道','美術館活動報道')) + ' ↗</a>' : '') +
      (workshop.photo ? '<div class="workshop-note-photo">' + image(workshop.photo, workshop.photoAlt,'eager') + '</div>' : '') +
      '</div></section>').join('') + '</div></section></article>';
}

function biographySections() {
  return '<nav class="bio-nav" aria-label="' + t('Biography sections','履历导航','履歷導覽') + '">' +
    biography.map(section => '<a class="underlink" href="#' + section.id + '">' + local(section.title) + ' ↓</a>').join('') +
    '</nav>' + biography.map(section =>
      '<section class="bio-section" id="' + section.id + '"><h2>' + local(section.title) + '</h2><ul>' +
      section.entries.map(([date,en,zh,traditional,description,workId]) =>
        '<li><span class="bio-date">' + (Array.isArray(date) ? local(date) : date ?? '') + '</span><div><h3>' +
        (workId ? '<a href="' + url('project',workId) + '">' + t(en,zh,traditional) + ' <span aria-hidden="true">↗</span></a>' : t(en,zh,traditional)) +
        '</h3>' + (description ? '<p>' + local(description) + '</p>' : '') + '</div></li>'
      ).join('') + '</ul></section>'
    ).join('');
}

function about() {
  return '<article class="wrap inner about"><div class="about-intro"><div><span class="eyebrow">' + labels.intro + '</span><h1>' + siteName + '</h1><p class="lead">' + labels.who + '</p></div>' +
    '<div class="about-portrait">' + image('beiya-portrait',siteName,'eager') + '</div></div>' +
    '<div class="timeline">' + [
      [t('Craft and material studies','工艺与材料研究','工藝與材料研究'),t('I studied Craft and Material Studies at Virginia Commonwealth University and Studio Art at the State University of New York at New Paltz. Working with objects and materials gave me a way to ask questions through making.','我在弗吉尼亚联邦大学学习工艺与材料研究，在纽约州立大学新帕尔茨分校学习工作室艺术。制作物件和实验材料，让我开始用动手的方式提问。','我在弗吉尼亞聯邦大學學習工藝與材料研究，在紐約州立大學新帕爾茨分校學習工作室藝術。製作物件和實驗材料，讓我開始用動手的方式提問。')],
      [t('Exhibitions and public education','展览与公共教育','展覽與公共教育'),t('Exhibition content planning and public education at Pingshan Cultural Center brought me into sustained contact with the people taking part. Workshops became a way to learn what happens when an idea is put into someone else’s hands.','展览内容策划与坪山区文化馆的公共教育，让我持续和参与者一起工作。工作坊让我有机会看看，一个想法交到别人手上以后会怎样发展。','展覽內容策劃與坪山區文化館的公共教育，讓我持續和參與者一起工作。工作坊讓我有機會看看，一個想法交到別人手上以後會怎樣發展。')],
      [t('Public practice and art communication','公共实践与艺术传播','公共實踐與藝術傳播'),t('I continue to explore participatory craft through public art and community work. I also share contemporary art through my Xiaohongshu account, 不定时当代艺术.','我继续通过公共艺术与社区工作探索参与式工艺，也在小红书「不定时当代艺术」分享当代艺术。','我繼續透過公共藝術與社區工作探索參與式工藝，也在小紅書「不定時當代藝術」分享當代藝術。')]
    ].map(([heading,copy]) => '<section><h2>' + heading + '</h2><p>' + copy + '</p></section>').join('') +
    '</div><a class="underlink" href="' + social + '" target="_blank" rel="noopener">' + t('Visit 不定时当代艺术 on Xiaohongshu','小红书主页 · 不定时当代艺术','小紅書主頁 · 不定時當代藝術') + ' ↗</a>' +
    biographySections() + '</article>';
}

document.documentElement.lang = lang;
document.body.dataset.page = page;
document.title = (selected ? local(selected.title) : page === 'home' ? labels.intro : labels[page]) + ' — ' + siteName;
const content = page === 'project' ? project(selected) : page === 'methods' ? methodPage() : page === 'about' ? about() :
  page === 'work' ? '<section class="wrap inner work-index"><h1>' + labels.all + '</h1>' + groupList() + '</section>' : home();
document.querySelector('#app').innerHTML = header() + '<main id="main">' + content + '</main>' + footer();

function setupHero() {
  const heroArea = document.querySelector('#hero');
  const aperture = document.querySelector('#aperture');
  const fullPhoto = document.querySelector('#heroImage img');
  const photoLink = document.querySelector('#heroImage');
  const caption = document.querySelector('#heroProject');
  const pause = document.querySelector('#pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let full = false;
  let paused = motion.matches;
  let hovered = false;
  let inView = true;
  let timer;

  function display() {
    const work = featured[index];
    const cover = work.heroCover ?? work.cover;
    aperture.style.backgroundImage = 'url("' + photo(work.detail) + '")';
    fullPhoto.sizes = '100vw';
    fullPhoto.srcset = photoSrcset(cover);
    fullPhoto.src = photo(cover);
    fullPhoto.alt = local(work.title);
    photoLink.href = caption.href = aperture.href = url('project', work.id);
    aperture.setAttribute('aria-label', local(work.title));
    aperture.tabIndex = full ? -1 : 0;
    aperture.setAttribute('aria-hidden', String(full));
    document.querySelector('#heroName').textContent = local(work.title);
    document.querySelector('#heroQuestion').textContent = local(work.question);
    document.querySelector('#slideCount').textContent = String(index+1).padStart(2,'0') + ' / 04';
    heroArea.classList.toggle('is-full',full);
    heroArea.classList.toggle('is-light',full && work.id === 'care-label');
    photoLink.tabIndex = full ? 0 : -1;
    photoLink.setAttribute('aria-hidden', String(!full));
  }

  function schedule() {
    clearTimeout(timer);
    if (paused || hovered || document.hidden || !inView) return;
    timer = setTimeout(() => {
      if (full) index = (index + 1) % featured.length;
      full = !full;
      display();
      schedule();
    }, full ? 4200 : 3800);
  }

  function navigate(delta) {
    index = (index + delta + featured.length) % featured.length;
    full = true;
    display();
    schedule();
  }

  function updatePause() {
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? t('Play rotation','播放轮播','播放輪播') : t('Pause rotation','暂停轮播','暫停輪播'));
    heroArea.classList.toggle('is-paused', paused);
    schedule();
  }

  document.querySelector('#previous').onclick = () => navigate(-1);
  document.querySelector('#next').onclick = () => navigate(1);
  pause.onclick = () => { paused = !paused; updatePause(); };
  motion.addEventListener('change',event => { paused = event.matches; updatePause(); });
  for (const target of [caption,aperture,heroArea.querySelector('.switches')]) {
    target.addEventListener('pointerenter',() => { hovered = true; schedule(); });
    target.addEventListener('pointerleave',() => { hovered = false; schedule(); });
    target.addEventListener('focusin',() => { hovered = true; schedule(); });
    target.addEventListener('focusout',event => {
      if (!target.contains(event.relatedTarget)) { hovered = false; schedule(); }
    });
  }
  let start;
  heroArea.addEventListener('touchstart',event => {start = event.changedTouches[0];}, {passive:true});
  heroArea.addEventListener('touchend',event => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const delta = touch.clientX - start.clientX;
    if (Math.abs(delta) > 55 && Math.abs(delta) > Math.abs(touch.clientY - start.clientY)) navigate(delta < 0 ? 1 : -1);
    start = undefined;
  }, {passive:true});
  document.addEventListener('visibilitychange',schedule);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer.observe(heroArea);
  }
  display();
  updatePause();
}

function setupGallery(work) {
  const ids = projectGallery(work).flatMap(group => group.ids);
  const dialog = document.querySelector('#lightbox');
  const full = document.querySelector('#galleryImage');
  let index = 0;
  function show(next) {
    index = (next + ids.length) % ids.length;
    full.src = photo(ids[index], true);
    full.alt = local(work.title) + ' ' + (index+1);
    document.querySelector('#galleryCount').textContent = (index+1) + ' / ' + ids.length;
  }
  document.querySelectorAll('[data-image]').forEach(button => button.onclick = () => {
    show(Number(button.dataset.image));
    dialog.showModal();
    document.querySelector('#galleryClose').focus();
  });
  document.querySelector('#galleryPrev').onclick = () => show(index-1);
  document.querySelector('#galleryNext').onclick = () => show(index+1);
  document.querySelector('#galleryClose').onclick = () => dialog.close();
  dialog.addEventListener('click',event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown',event => {
    if (event.key === 'ArrowLeft') show(index-1);
    if (event.key === 'ArrowRight') show(index+1);
  });
}

if (page === 'home') setupHero();
if (selected) setupGallery(selected);
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }), {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
