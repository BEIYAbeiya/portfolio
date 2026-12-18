const groups = [
  {id:'materials', title:['Materials and everyday rituals','材料与日常动作','材料與日常動作'], intro:['My practice began with the things we touch and the gestures we repeat.','我的实践从我们每天接触的物件和反复做的动作开始。','我的實踐從我們每天接觸的物件和反覆做的動作開始。']},
  {id:'together', title:['Making together','一起动手','一起動手'], intro:['Workshops led me to ask who gets to make a work, and how their choices can change it.','工作坊让我开始问，谁能参与制作，他们的选择又会怎样改变作品？','工作坊讓我開始問，誰能參與製作，他們的選擇又會怎樣改變作品？']},
  {id:'place', title:['Craft and the memory of place','工艺与地方记忆','工藝與地方記憶'], intro:['In public space, materials and making can give people another way to encounter local histories.','走进公共空间后，我用材料和动手参与，让人们从另一个角度接触地方历史。','走進公共空間後，我用材料和動手參與，讓人們從另一個角度接觸地方歷史。']}
];
const works = [
  {
    id:'care-label', group:'materials', title:['Human Care Labels','人类关怀水洗标','人類關懷水洗標'], year:'2019–2026',
    cover:'22-0', heroCover:'24-1', detail:'23-3', images:'23-0 23-1 23-2 23-3 23-4 24-0 24-1 25-0 25-1 25-2 25-3 25-4',
    question:['What would a care label for a person say?','如果人也有养护指南，上面会写什么？','如果人也有養護指南，上面會寫甚麼？'],
    facts:[['Context','项目背景','項目背景'],['Developed into an exhibition with NaNaRine','与 NaNaRine 合作发展为展览','與 NaNaRine 合作發展為展覽']],
    story:[
      ['Clothes have care labels. In 2019, while working with wearable objects, I began to ask what such a label might say about caring for a person.','衣服有水洗标。2019 年做可佩戴物件时，我开始想，如果水洗标也能用来说明一个人如何照顾自己，它会写些什么？','衣服有水洗標。2019 年做可佩戴物件時，我開始想，如果水洗標也能用來說明一個人如何照顧自己，它會寫些甚麼？'],
      ['When I returned to the idea with NaNaRine, we invited people to share their own instructions for self-care. The installation brought those responses together, including forms of care that people might otherwise hesitate to name.','和 NaNaRine 重新做这个项目时，我们邀请大家写下自己的养护指南。展览把这些回答放到一起，也给那些平常不容易说出口的自我照护方式留出位置。','和 NaNaRine 重新做這個項目時，我們邀請大家寫下自己的養護指南。展覽把這些回答放到一起，也給那些平常不容易說出口的自我照護方式留出位置。']
    ],
    links:[
      ['Earlier wearable edition · online exhibition','早期佩戴版本 · 线上展览','早期佩戴版本 · 線上展覽','https://www.sohu.com/a/659844523_359249'],
      ['My Xiaohongshu note · How would we write our own care labels?','我的小红书 · 人类能不能有自己的水洗标？','我的小紅書 · 人類能不能有自己的水洗標？','https://www.xiaohongshu.com/explore/6954a6980000000021029abd'],
      ['My Xiaohongshu note · The canvas-bag workshop','我的小红书 · 帆布袋工作坊','我的小紅書 · 帆布袋工作坊','https://www.xiaohongshu.com/explore/694956ee000000000d00c55f']
    ]
  },
  {
    id:'time', group:'materials', title:['Smoothing the Wrinkles of Time','是什么？抚平时间的皱褶','是甚麼？撫平時間的皺褶'], year:'2026',
    cover:'20-2', detail:'19-0', images:'19-0 20-0 20-1 20-3 21-0 21-1 21-2',
    question:['What comes back when you iron a garment someone left behind?','熨平一件留下来的衣服时，什么会浮现？','熨平一件留下來的衣服時，甚麼會浮現？'],
    facts:[['Artists','合作艺术家','合作藝術家'],['Beiya Yang and Karl Law','杨蓓雅、罗嘉豪','楊蓓雅、羅嘉豪']],
    story:[
      ['We printed stories of kinship and parting onto reused clothes in heat-sensitive ink. A visitor can take a folded garment, open it, and iron it to make the story appear.','我们用温感油墨把亲情、往事和离别印在回收衣物上。观众可以抽出一件衣服，打开，再通过熨烫让故事显现。','我們用溫感油墨把親情、往事和離別印在回收衣物上。觀眾可以抽出一件衣服，打開，再透過熨燙讓故事顯現。'],
      ['After reading, the visitor folds the garment and puts it back. The sequence turns a familiar domestic gesture into a way to spend time with another person’s memory.','读完后，观众把衣服重新叠好、放回原处。这个熟悉的日常动作，给了我们一点时间去接触另一个人的记忆。','讀完後，觀眾把衣服重新疊好、放回原處。這個熟悉的日常動作，給了我們一點時間去接觸另一個人的記憶。']
    ],
    links:[
      ['Work pictured in Shanghai exhibition coverage · Hongkou District','上海站展出与作品图 · 上海虹口区政府','上海站展出與作品圖 · 上海虹口區政府','https://www.shhk.gov.cn/xwzx/002008/002008045/002008045003/20261026/26c9da49-bc70-4413-ae8e-8486f1d70405.html'],
      ['Bringing Death Back into Life · Shenzhen opening coverage','《将死亡带回生活》深圳站 · 开幕报道','《將死亡帶回生活》深圳站 · 開幕報道','https://www.szlivingwill.org.cn/info/getInfoDetail?id=415'],
      ['Bringing Death Back into Life · Shanghai exhibition listing, The Paper','《将死亡带回生活》上海站 · 澎湃展讯','《將死亡帶回生活》上海站 · 澎湃展訊','https://m.thepaper.cn/newsDetail_forward_34323894'],
      ['From my Xiaohongshu · Shenzhen exhibition note','我的小红书 · 深圳展览笔记','我的小紅書 · 深圳展覽筆記','https://www.xiaohongshu.com/explore/6a6e0b1f0000000008010182']
    ]
  },
  {
    id:'narrow', group:'together', title:['Narrow In-Between: Woven Screen','窄缝生辉','窄縫生輝'], year:'2024–2025',
    cover:'75-0', detail:'74-2', images:'73-0 73-1 74-0 74-1 74-2 74-3 75-1 75-2 75-3 75-4 76-0 76-1 76-2 76-3 76-4',
    question:['How can neighbours weave a screen wider?','一面屏风，怎样被居民一起织宽？','一面屏風，怎樣被居民一起織寬？'],
    facts:[['Artists and location','合作艺术家与地点','合作藝術家與地點'],['Beiya Yang and Dai Lu · Nantou Ancient Town, Shenzhen','杨蓓雅、戴璐 · 深圳南头古城','楊蓓雅、戴璐 · 深圳南頭古城']],
    story:[
      ['The narrow gaps between Nantou’s buildings prompted us to look at how residents make room for everyday life. We began with a narrow screen inspired by the neighbourhood’s closely spaced buildings.','南头古城狭窄的巷弄让我留意居民怎样在有限的空间里生活。受握手楼启发，我们从一面窄屏风开始。','南頭古城狹窄的巷弄讓我留意居民怎樣在有限的空間裡生活。受握手樓啟發，我們從一面窄屏風開始。'],
      ['In workshops and on site, neighbours wove and added pieces to it. Their contributions changed what people saw in the lane and made participation part of how the work took shape.','在工作坊和现场，居民编织并把各自做的部分加到屏风上。大家的动作逐渐改变巷子里的装置，也决定了作品最后的样子。','在工作坊和現場，居民編織並把各自做的部分加到屏風上。大家的動作逐漸改變巷子裡的裝置，也決定了作品最後的樣子。']
    ],
    links:[['The Narrow In-Between · exhibition feature','《在窄与窄之间》· 展览报道','《在窄與窄之間》· 展覽報道','https://k.sina.com.cn/article_2106818614_7d93803601901o0f6.html']]
  },
  {
    id:'weaving-qi', group:'together', title:['Weaving Qi','织骐','織騏'], year:'2026', cover:'35-0', heroCover:'36-0', detail:'36-3', images:'35-1 36-0 36-1 36-2 36-3 37-0 37-1 37-2',
    question:['What can a crowd make, one ribbon at a time?','每个人穿过一根彩带，最后能一起织出什么？','每個人穿過一根彩帶，最後能一起織出甚麼？'],
    facts:[['Creative team and event','主创与活动','主創與活動'],['Beiya Yang and Karl Law · Hong Kong charity carnival, 10–11 January 2026','杨蓓雅、罗嘉豪 · 香港「青春圆梦・以梦为马」慈善嘉年华，2026 年 1 月 10–11 日','楊蓓雅、羅嘉豪 · 香港「青春圓夢・以夢為馬」慈善嘉年華，2026 年 1 月 10–11 日']],
    story:[
      ['We invited visitors at a Hong Kong charity carnival to pass coloured ribbons through a public installation. As the ribbons accumulated, a horse took shape.','在香港慈善嘉年华现场，我们邀请来访者把彩带穿进装置。随着彩带越来越多，骐马的形象慢慢出现。','在香港慈善嘉年華現場，我們邀請來訪者把彩帶穿進裝置。隨着彩帶越來越多，騏馬的形象慢慢出現。'],
      ['The familiar gesture of weaving gave people a small action they could do as they passed through. The finished surface recorded many individual contributions.','编织给路过的人一个可以随手参与的动作。最后的装置表面留下了许多人各自做的一小部分。','編織給路過的人一個可以隨手參與的動作。最後的裝置表面留下了許多人各自做的一小部分。']
    ],
    links:[['Phoenix Art feature · Octone Foundation','凤凰艺术专题 · 拾壹慈善基金会刊载','鳳凰藝術專題 · 拾壹慈善基金會刊載','https://www.octone-foundation.com/art/programs/67'],['Event background · Octone Foundation','活动背景 · 拾壹慈善基金会','活動背景 · 拾壹慈善基金會','https://www.octone-foundation.com/youth/public-programs'],
      ['My Xiaohongshu note · Weaving with first-time participants','我的小红书 · 编织共创与低门槛参与','我的小紅書 · 編織共創與低門檻參與','https://www.xiaohongshu.com/explore/69857f80000000002203811c']]
  },
  {
    id:'bamboo', group:'place', title:['Bamboo Echo Chamber','竹茧','竹繭'], year:'2025', cover:'40-1', detail:'40-0', images:'40-2 40-0 39-0 39-1',
    question:['What can a bamboo scaffold tell us about a city?','一座竹棚，能讲出怎样的城市记忆？','一座竹棚，能講出怎樣的城市記憶？'],
    facts:[['Team and exhibition','团队与展览','團隊與展覽'],['Zero Boundary team · deTour 2025, PMQ, Hong Kong','零界点团队 · 香港 PMQ 元创方 deTour 2025','零界點團隊 · 香港 PMQ 元創方 deTour 2025']],
    story:[
      ['The team looked at the role of bamboo scaffolding in Hong Kong and used the traditional pairing of circle and square to connect technical experimentation with local history.','团队从香港竹棚的发展历史出发，用「天圆地方」的形态把技术实验和地方历史放进同一件作品。','團隊從香港竹棚的發展歷史出發，用「天圓地方」的形態把技術實驗和地方歷史放進同一件作品。'],
      ['Visitors could turn a bamboo axle to start the mist system. The artwork made the body part of the encounter with bamboo, research material, and the changing city.','观众转动竹轴，可以启动水雾装置。这个动作把身体参与、竹材、调研文献和变动中的城市连接起来。','觀眾轉動竹軸，可以啟動水霧裝置。這個動作把身體參與、竹材、調研文獻和變動中的城市連接起來。']
    ],
    links:[['deTour · official project page','deTour · 官方作品页','deTour · 官方作品頁','https://main.detour.hk/zh-hk/event/bamboo-echo-chamber'],['Artron · festival coverage','雅昌 · 设计节报道','雅昌 · 設計節報道','https://m-news.artron.net/news/20251202/n2073253.html']]
  },
  {
    id:'archive', group:'place', title:['Archive','归档','歸檔'], year:'2026', cover:'26-0', detail:'29-0',
    galleryGroups:[
      {title:['Guizhou · Solo work','贵州 · 独立创作','貴州 · 獨立創作'], images:'26-0 26-1 28-0 28-1 28-2 28-3 28-4 29-0 29-1 29-2 30-0 30-1'},
      {title:['Shenzhen · Collaborative work','深圳 · 合作作品','深圳 · 合作作品'], images:'27-0 27-1 27-2'}
    ],
    question:['How do you file away the texture of a city?','一座城市的纹理，要怎么归档？','一座城市的紋理，要怎麼歸檔？'],
    credits:[
      [['Guizhou · Solo work','贵州 · 独立创作','貴州 · 獨立創作'],['Beiya Yang · Recognise and Reshape, Zunyi Hailongtun International Image Culture Week','杨蓓雅 · 遵义海龙屯国际影像文化周「辨认・重塑」','楊蓓雅 · 遵義海龍屯國際影像文化週「辨認・重塑」']],
      [['Shenzhen · Collaborative work','深圳 · 合作作品','深圳 · 合作作品'],['Beiya Yang and Li Yijia · Shenzhen Light Art Season','杨蓓雅、李翊嘉 · 深圳光影艺术季','楊蓓雅、李翊嘉 · 深圳光影藝術季']]
    ],
    storyHeadings:[
      ['Guizhou · Paper and photographic work','贵州 · 纸艺与影像','貴州 · 紙藝與影像'],
      ['Shenzhen · Projection mapping','深圳 · 建筑投影','深圳 · 建築投影']
    ],
    story:[
      ['For the works I made independently and exhibited in Guizhou in 2026, I combined paper art and photography to record the disappearing cement window grilles of older neighbourhoods. Folders, archives and calendars gave me forms for holding these everyday memories.','2026 年在贵州展出的这一组由我独立创作。我用纸艺结合影像，记录老城区逐渐消失的水泥窗花，再借文件夹、档案和日历的形式，收纳这些日常记忆。','2026 年在貴州展出的這一組由我獨立創作。我用紙藝結合影像，記錄老城區逐漸消失的水泥窗花，再借文件夾、檔案和日曆的形式，收納這些日常記憶。'],
      ['For the 2026 Shenzhen Light Art Season, Li Yijia and I collaborated on a second group of works in the series. We used projection mapping to bring the window-grille patterns back into an architectural setting.','2026 年深圳光影艺术季展出的是系列中的另一组作品，由我和李翊嘉合作。我们用建筑投影把窗花纹样带回建筑空间。','2026 年深圳光影藝術季展出的是系列中的另一組作品，由我和李翊嘉合作。我們用建築投影把窗花紋樣帶回建築空間。']
    ],
    links:[
      ['Zunyi Image Culture Week · exhibition coverage, China Photographers Association','遵义海龙屯国际影像文化周 · 中国摄影家协会展览报道','遵義海龍屯國際影像文化週 · 中國攝影家協會展覽報道','https://www.cpanet.cn/detail_news_143601.html'],
      ['Shenzhen Light Art Season · festival opening coverage, GRT','深圳光影艺术季 · 粤TV开幕报道','深圳光影藝術季 · 粵TV開幕報道','https://m.itouchtv.cn/article/bed83019f9e0e45722b39344a550c89d'],
      ['My Xiaohongshu note · Recognise and Reshape','我的小红书 ·「辨认・重塑」展出笔记','我的小紅書 ·「辨認・重塑」展出筆記','https://www.xiaohongshu.com/explore/6a8847c9000000002800b5dd']
    ]
  },
  {
    id:'chopsticks', group:'together', title:['Add a Pair of Chopsticks Cooperative','加多双筷孖合作社','加多雙筷孖合作社'], year:'2024–2025', cover:'68-0', detail:'69-1', images:'69-0 69-1 69-2 69-3 70-0 70-1 70-2 71-0 71-1 71-2',
    question:['What can ordinary things tell us about the place we live?','日常物件能讲出怎样的坪山故事？','日常物件能講出怎樣的坪山故事？'],
    facts:[['Programme','所属项目','所屬項目'],['Art Delivery 2.0 · Pingshan Art Museum','艺术外送 2.0 · 坪山美术馆','藝術外送 2.0 · 坪山美術館']],
    story:[
      ['In Pingshan Art Museum’s Everyday Artist programme, the cooperative worked with everyday objects and local experiences. Workshops, gatherings, and a pop-up market offered different ways to join.','在坪山美术馆的「日常艺术家」项目中，合作社从身边的物件和在地经验出发。工作坊、分享会和快闪市集给大家提供了不同的参与方式。','在坪山美術館的「日常藝術家」項目中，合作社從身邊的物件和在地經驗出發。工作坊、分享會和快閃市集給大家提供了不同的參與方式。'],
      ['The museum’s Everyday Art Supermarket gave those works a place to be seen together and brought community activity back into the museum.','美术馆的「日常艺术超市」让这些作品有了共同展示的地方，也把社区里的艺术行动带回美术馆。','美術館的「日常藝術超市」讓這些作品有了共同展示的地方，也把社區裡的藝術行動帶回美術館。']
    ],
    links:[['Everyday Art Supermarket · programme background, Pingshan District','日常艺术超市 · 坪山区官方项目介绍','日常藝術超市 · 坪山區官方項目介紹','https://www.szpsq.gov.cn/psowxzbwblyj/gkmlpt/content/11/11643/post_11643174.html']]
  }
];

groups.push({
  id:'cycles',
  title:['Material cycles and design research','材料循环与设计研究','材料循環與設計研究'],
  intro:['Design projects that follow materials through use, reuse, and disposal.','用设计追踪材料如何被使用、再用，以及最终去往哪里。','用設計追蹤材料如何被使用、再用，以及最終去往哪裡。']
});

function portfolioEntry(id, group, year, title, imageIds, context, question, description, links = []) {
  const [cover] = imageIds.split(' ');
  return {
    id, group, year, title, cover, images: imageIds, question,
    facts: [['Project context','项目背景','項目背景'], context],
    story: [description], links
  };
}

works.push(
  portfolioEntry('jin-ding','materials','2026',
    ['Jin Ding','金丁','金丁'],'7-0 7-1 8-0 8-2 8-3 8-4 81-0 82-0 82-1 82-2',
    ['Sustainable wearable objects · Beijing exhibition, November 2026','可持续佩戴物件 · 2026 年 11 月北京展出','可持續佩戴物件 · 2026 年 11 月北京展出'],
    ['What do our takeaway receipts record about daily life?','堆积的外卖小票，记下了怎样的日常？','堆積的外賣小票，記下了怎樣的日常？'],
    ['Takeaway receipts and their staples are reworked as wearable objects. The repeated act of placing an order becomes a material record of convenience and routine.','作品从外卖小票与反复订装的动作出发，把现代便利留下的纸片重新组织为可佩戴物件，也把一日一日重复的消费变成可以触摸的记录。','作品從外賣小票與反覆訂裝的動作出發，把現代便利留下的紙片重新組織為可佩戴物件，也把一日一日重複的消費變成可以觸摸的記錄。']),
  {
    id:'floating-fish', group:'place', year:'2025–2026',
    title:['Floating Fish','浮渔','浮漁'],
    cover:'9-0', images:'11-0 12-0 13-0 14-0 10-0 10-1 10-2 10-3 10-4 10-5 11-1 11-2 11-3',
    facts:[
      ['Project context','项目背景','項目背景'],
      ['Yantian residency research and a later presentation at Shenzhen Museum of Contemporary Art and Urban Planning','盐田驻地研究与深圳市当代艺术与城市规划馆展出版本','鹽田駐地研究與深圳市當代藝術與城市規劃館展出版本']
    ],
    question:['How does wind shape life on the water?','海上的风，怎样塑造水上生活？','海上的風，怎樣塑造水上生活？'],
    storyHeadings:[
      ['2025 · Yantian residency and early studies','2025 · 盐田驻地与方案','2025 · 鹽田駐地與方案'],
      ['2026 · Water weddings and windmills','2026 · 水上婚礼与转运风车','2026 · 水上婚禮與轉運風車']
    ],
    story:[
      ['Researching Yantian fishing culture with the Glacia team, we looked at how the wind shapes life along the coast. We tested discarded swim rings and heat-sensitive material for fish-shaped pinwheels. The residency presentation shared the research and models.',
       '和 Glacia 团队在盐田驻地调研时，我们从晒鱼、台风和疍家人的生活方式里寻找线索。我们用海滩上被遗弃的游泳圈和温感材料试做鱼形风车，驻地展呈现的是调研和模型。',
       '和 Glacia 團隊在鹽田駐地調研時，我們從曬魚、颱風和蜑家人的生活方式裡尋找線索。我們用海灘上被遺棄的游泳圈和溫感材料試做魚形風車，駐地展呈現的是調研和模型。'],
      ['For the later exhibition, Karl Law, Beiya Yang, Yang Zhen and Su Wei drew on research into water weddings, turning the paired boats of a marriage ceremony into spinning Lingnan windmills. The movement recalls both a shoal of fish and the Yantian Tanka community’s ways of working with the wind.',
       '在后续展出版本里，罗嘉豪、杨蓓雅、杨圳、苏维从水上婚礼出发，将两船相会的婚嫁意象做成岭南转运风车。转动的船群既像鱼群，也让人想到盐田疍家人顺风借力的生活智慧。',
       '在後續展出版本裡，羅嘉豪、楊蓓雅、楊圳、蘇維從水上婚禮出發，將兩船相會的婚嫁意象做成嶺南轉運風車。轉動的船群既像魚群，也讓人想到鹽田蜑家人順風借力的生活智慧。']
    ],
    links:[['My Xiaohongshu note · Yantian residency and prototypes','我的小红书 ·《潮线之上》驻地与模型笔记','我的小紅書 ·《潮線之上》駐地與模型筆記','https://www.xiaohongshu.com/explore/68c17ffb000000001d03683d']]
  },
  portfolioEntry('make-your-chain','together','2019–2026',
    ['Make Your Chain','Make Your Chain','Make Your Chain'],'18-1 15-0 16-0 16-1 16-2 17-0 17-1 17-2 17-3 18-0 18-2',
    ['Participatory jewellery · Hong Kong, 2026 editions','参与式首饰 · 2026 年香港展出版本','參與式首飾 · 2026 年香港展出版本'],
    ['Can an endlessly extendable necklace connect strangers?','一条能一直串下去的项链，能把陌生人连起来吗？','一條能一直串下去的項鏈，能把陌生人連起來嗎？'],
    ['Participants connect dyed plastic pieces to extend a shared necklace. The work grew from an enquiry into fast-consumption jewellery and ways to invite a wider public to take part in contemporary jewellery.','参与者把染色塑料片接到共同的项链上，让它不断延长。作品从对快餐式首饰的思考出发，尝试让更多人通过亲手串接接触当代首饰。','參與者把染色塑膠片接到共同的項鏈上，讓它不斷延長。作品從對快餐式首飾的思考出發，嘗試讓更多人透過親手串接接觸當代首飾。']),
  portfolioEntry('le-light','materials','2026',
    ['Le','勒','勒'],'32-1 31-0 32-0 32-2 32-3',
    ['Light-responsive work · Jockey Club Creative Arts Centre','光感作品 · 香港赛马会创意艺术中心','光感作品 · 香港賽馬會創意藝術中心'],
    ['What does it mean for a flower to bloom only while the light is on?','只在灯光下显色的花，怎样让人重新看待凋谢？','只在燈光下顯色的花，怎樣讓人重新看待凋謝？'],
    ['White floral forms reveal their colour under ultraviolet light. The momentary change makes a bloom visible again and gives the work a way to reflect on transience and renewal.','白色花卉在紫外光下短暂显色。作品通过一次又一次的显现与消失，让观众感受花开、凋谢和重生之间的关系。','白色花卉在紫外光下短暫顯色。作品透過一次又一次的顯現與消失，讓觀眾感受花開、凋謝和重生之間的關係。']),
  portfolioEntry('ai-guanyong','materials','2026',
    ['AI Guanyong','AI 观永','AI 觀永'],'34-1 33-0 34-0 34-2 34-3',
    ['Holder, Receiver · group exhibition','《Holder, Receiver》群展','《Holder, Receiver》群展'],
    ['What happens to the feel of writing when a gesture becomes data?','当书写变成数据，笔触的感觉去了哪里？','當書寫變成數據，筆觸的感覺去了哪裡？'],
    ['We took wires from auxiliary circuit boards, braided them into a brush tip, and used the brush to write. The work asks what happens to the bodily experience of writing as marks on paper become streams of data.','我们从辅助电路板里抽出飞线，把电线编成笔锋，再用这支笔写字。当笔迹越来越多以数据的形式出现，手和材料接触的感觉还会留下多少？','我們從輔助電路板裡抽出飛線，把電線編成筆鋒，再用這支筆寫字。當筆跡越來越多以數據的形式出現，手和材料接觸的感覺還會留下多少？'],
    [['From my Xiaohongshu · writing with an electrical-wire brush','我的小红书 · 无法阻止的书写欲望','我的小紅書 · 無法阻止的書寫慾望','https://www.xiaohongshu.com/explore/69df6a7a000000001a0247ae']]),
  portfolioEntry('huaqiangbei-cooling','place','2025',
    ['Cooling Space for Huaqiangbei','华强北高密度市场酷暑的清凉场','華強北高密度市場酷暑的清涼場'],'42-0 42-1 42-2 42-3 44-0',
    ['Interactive inflatable proposal · UABB Huaqiangbei ideas call, third prize','互动充气装置方案 · 深港城市／建筑双城双年展华强北征集三等奖','互動充氣裝置方案 · 深港城市／建築雙城雙年展華強北徵集三等獎'],
    ['How could the density of a market help cool a shared space?','市场的拥挤，能不能成为共同降温的动力？','市場的擁擠，能不能成為共同降溫的動力？'],
    ['Inspired by the electronics market and its cooling hardware, the proposal pairs a narrow, body-scale entrance with an inflatable space in which visitors’ pressure and movement would change the airflow.','方案从华强北电子市场与电子设备散热出发，用狭窄入口重现市场密集的人流，再设想让观众在充气结构中的挤压和行动改变出风状态。','方案從華強北電子市場與電子設備散熱出發，用狹窄入口重現市場密集的人流，再設想讓觀眾在充氣結構中的擠壓和行動改變出風狀態。']),
  portfolioEntry('muscid','materials','2025',
    ['Muscid','Muscid','Muscid'],'50-4 49-0 49-1 49-2 50-0 50-3 51-0 51-1 51-2',
    ['WEMOVE collaboration · Hainan Island International Film Festival','WEMOVE 合作 · 海南岛国际电影节','WEMOVE 合作 · 海南島國際電影節'],
    ['From drawing to a work in public space','从草图到现场作品','從草圖到現場作品'],
    ['Developed with WEMOVE and presented at the 2025 Hainan Island International Film Festival. Drawings, studies and festival photographs document the work from its initial form to the public setting.','与 WEMOVE 联合创作，2025 年在海南岛国际电影节展出。图集呈现从草图、造型推敲到电影节现场的过程。','與 WEMOVE 聯合創作，2025 年在海南島國際電影節展出。圖集呈現從草圖、造型推敲到電影節現場的過程。']),
  portfolioEntry('bougainvillea','materials','2025',
    ['Bougainvillea','簕','簕'],'52-1 52-0 52-2 52-3',
    ['Bougainvillea-themed exhibition · Guanshanyue Art Museum, Shenzhen','簕杜鹃主题艺术展 · 深圳市关山月美术馆','簕杜鵑主題藝術展 · 深圳市關山月美術館'],
    ['How does a familiar flower change with the light?','随着光线变化，熟悉的簕杜鹃会怎样出现？','隨着光線變化，熟悉的簕杜鵑會怎樣出現？'],
    ['The work follows the shifting appearance of Shenzhen’s bougainvillea, from clustered blooms to the reds and purples that emerge as the light changes.','作品关注深圳常见的簕杜鹃从簇拥成团的形态，到光线变化时浮现的红边与紫色。作品在深圳全运会期间的簕杜鹃主题艺术展展出。','作品關注深圳常見的簕杜鵑從簇擁成團的形態，到光線變化時浮現的紅邊與紫色。作品在深圳全運會期間的簕杜鵑主題藝術展展出。'],
    [['Bougainvillea theme exhibition · Shenzhen culture bureau','花语共生 · 深圳市文旅局展览报道','花語共生 · 深圳市文旅局展覽報道','https://wtl.sz.gov.cn/bsfw/mzwhhd/mzzl/content/post_12479429.html']]),
  portfolioEntry('together-one','together','2025',
    ['Together #1','同心 #1','同心 #1'],'53-1 53-2 53-3',
    ['Mixed media · Karl Law and Beiya Yang','综合媒介 · 罗嘉豪、杨蓓雅','綜合媒介 · 羅嘉豪、楊蓓雅'],
    ['Can a woven harbour look like a painted one?','毛线编织的维港，可以有画笔的质感吗？','毛線編織的維港，可以有畫筆的質感嗎？'],
    ['Wool yarn traces a Victoria Harbour scene with the texture of brushstrokes. The woven numeral 76 marks the anniversary for which the work was presented at the Hong Kong arts and culture gala.','作品围绕国庆 76 周年创作，以数字 76 为视觉核心，用毛线模拟油画笔触编织维港景观，在香港文化艺术界国庆晚会展出。','作品圍繞國慶 76 週年創作，以數字 76 為視覺核心，用毛線模擬油畫筆觸編織維港景觀，在香港文化藝術界國慶晚會展出。']),
  portfolioEntry('archive-point','place','2025',
    ['Archive Point','存档点','存檔點'],'54-1 54-0 54-2 54-3 55-0 56-0 56-1 56-2 57-0 57-1 57-2 57-3 58-0',
    ['Shangri-La · site-based ecological installation','香格里拉 · 在地生态装置','香格里拉 · 在地生態裝置'],
    ['How can a place hold both ecological and personal memory?','一个地方怎样留住生态和个人的记忆？','一個地方怎樣留住生態和個人的記憶？'],
    ['The work links memory and ecological coexistence in Shangri-La. Its three perspectives consider self-renewal, how to live with a changing world, and the way children first encounter that world.','作品在香格里拉讨论记忆的流动与生态的共生，以「自生、新生、初生」串起重新寻找平衡、与变化中的世界共处，以及从孩子的眼睛观看初次接触的世界。','作品在香格里拉討論記憶的流動與生態的共生，以「自生、新生、初生」串起重新尋找平衡、與變化中的世界共處，以及從孩子的眼睛觀看初次接觸的世界。']),
  {
    id:'timing-place-people', group:'place', year:'2025–2026',
    title:['Timing, Place, and People','天时地利人和','天時地利人和'],
    cover:'60-0',
    question:['Whose stories sit behind the printed news of the day?','密密麻麻的新闻文字背后，是哪些人的故事？','密密麻麻的新聞文字背後，是哪些人的故事？'],
    credits:[
      [['2025 · Solo work','2025 · 独立创作','2025 · 獨立創作'],['Beiya Yang','杨蓓雅','楊蓓雅']],
      [['2026 · Collaborative work','2026 · 合作作品','2026 · 合作作品'],['Beiya Yang and Karl Law · Hong Kong Central Library','杨蓓雅、罗嘉豪 · 香港中央图书馆','楊蓓雅、羅嘉豪 · 香港中央圖書館']]
    ],
    galleryGroups:[
      {title:['2025 · Solo work','2025 · 独立创作','2025 · 獨立創作'], images:'61-1 61-3 61-2 61-0 61-4 62-0 59-0'},
      {title:['2026 · Hong Kong Central Library','2026 · 香港中央图书馆展出版','2026 · 香港中央圖書館展出版'], images:'63-0 60-0 60-3 60-1 60-2 60-4 63-1 63-2'}
    ],
    story:[['The mixed-media work brings together the three closely linked ideas in the Chinese expression for timing, place and human accord. Newspaper print becomes a way to think about the people and conditions that shape an event.','作品把「天时、地利、人和」放在同一个画面思考。报纸新闻是「天时」的线索，密密麻麻的文字又把视线引向事件背后的人。','作品把「天時、地利、人和」放在同一個畫面思考。報紙新聞是「天時」的線索，密密麻麻的文字又把視線引向事件背後的人。']],
    links:[['The Power of Chinese Characters · exhibition coverage, Wen Wei Po','《书写的力量》· 香港文汇报展览报道','《書寫的力量》· 香港文匯報展覽報道','https://www.wenweipo.com/a/202507/25/AP68838c79e4b07aca9c38a855.html']]
  },
  portfolioEntry('sea-fourteenth-line','place','2025',
    ['The Sea’s Fourteenth Line','海的第十四行','海的第十四行'],'sea-forest-side sea-forest-panorama sea-woven-panel sea-lichen-panorama sea-canopy sea-lichen-pattern sea-mesh-detail 65-0 66-2 65-1 66-0 66-1',
    ['Pudacuo National Park Ecological Art Season · Shangri-La','香格里拉普达措国家公园生态艺术季','香格里拉普達措國家公園生態藝術季'],
    ['What might a poem made of living materials look like?','用活着的材料写十四行诗，会是什么样子？','用活着的材料寫十四行詩，會是甚麼樣子？'],
    ['Living usnea, yak yarn, paper and plant fibres sit in a site-specific installation structured around the sonnet. Inverting a map of home in Shenzhen and adding highland materials brings two places into contact.','装置用活松萝、牦牛线、狼毒纸和草线等材料，把十四行诗的结构带到现场。深圳家的地图被倒置，并以高原松萝生长的方向，让两个地方发生联系。','裝置用活松蘿、犛牛線、狼毒紙和草線等材料，把十四行詩的結構帶到現場。深圳家的地圖被倒置，並以高原松蘿生長的方向，讓兩個地方發生聯繫。']),
  portfolioEntry('fortune-device','place','2025',
    ['Fortune-Turning Installation','未来方城｜转运装置','未來方城｜轉運裝置'],'67-0',
    ['inD Art Carnival, Guangzhou · Heqi Kai and traceless collaboration','广州 inD 艺术嘉年华 · 和气楷与 traceless 合作','廣州 inD 藝術嘉年華 · 和氣楷與 traceless 合作'],
    ['If you turn the shaft yourself, how much of the outcome can you control?','自己推动转轴时，能掌握多少运气？','自己推動轉軸時，能掌握多少運氣？'],
    ['Visitors turn a vertical shaft and catch brief glimpses of characters associated with good fortune. The mechanism makes the relationship between physical effort and unpredictable outcomes tangible.','观众推动垂直转轴，「财」「顺」在转动中若隐若现。动作可以由人发起，什么时候能看见吉字却并不确定。作品借这个经验谈岭南民俗中的人力与运气。','觀眾推動垂直轉軸，「財」「順」在轉動中若隱若現。動作可以由人發起，甚麼時候能看見吉字卻並不確定。作品借這個經驗談嶺南民俗中的人力與運氣。']),
  portfolioEntry('workshop-posters','together','',
    ['Workshop Poster Archive','往期工作坊海报','往期工作坊海報'],'72-5 72-0 72-1 72-2 72-3 72-4 72-6 72-7',
    ['Public education and programme documentation','公共教育活动资料','公共教育活動資料'],
    ['A record of invitations to take part','邀请公众参与的活动记录','邀請公眾參與的活動記錄'],
    ['These public programme posters document formats and themes used to invite people into hands-on art activities.','这组往期海报记录了面向公众的活动主题和形式，也让人看到不同工作坊怎样邀请参与者动手。','這組往期海報記錄了面向公眾的活動主題和形式，也讓人看到不同工作坊怎樣邀請參與者動手。']),
  portfolioEntry('breakfast','materials','2017',
    ['Open Your Breakfast','早餐时间','早餐時間'],'77-1 77-0 78-0 78-1 78-2 78-3',
    ['Stop-motion animation · approximately 90 seconds','定格动画 · 约 90 秒','定格動畫 · 約 90 秒'],
    ['What if a warm breakfast waited in a box?','如果打开盒子就有一顿热早餐，会怎样？','如果打開盒子就有一頓熱早餐，會怎樣？'],
    ['The film imagines an ordinary box that opens onto a warm breakfast. A small gesture offers a pause in a hurried city routine. The gallery shows stills from the film.','这支定格动画想象了一只普通盒子，只需打开就有一顿热早餐。这个小动作让匆忙的城市日常多出一点停顿。图集为影片截帧。','這支定格動畫想像了一隻普通盒子，只需打開就有一頓熱早餐。這個小動作讓匆忙的城市日常多出一點停頓。圖集為影片截幀。']),
  portfolioEntry('shared-pillow','together','2019',
    ['Shared Pillow','共枕','共枕'],'80-2 79-0 79-1 80-0 80-1 80-3',
    ['Public performance and documentary video · 2:27','公共互动与纪实影像 · 2 分 27 秒','公共互動與紀實影像 · 2 分 27 秒'],
    ['How do you move together when nobody can see the whole way?','当每个人都看不清前路，要怎样一起走？','當每個人都看不清前路，要怎樣一起走？'],
    ['Participants walked through city streets wearing pillows that restricted their view and relied on one another to move. Passing strangers took turns filming; the uneven footage preserved the uncertainty of the encounter.','参与者头戴枕头走过城市街巷，靠彼此扶持辨认方向。陌生路人接力拍摄，摇晃的镜头保留了这次现场行动的不确定。图集为作品现场与截帧。','參與者頭戴枕頭走過城市街巷，靠彼此扶持辨認方向。陌生路人接力拍攝，搖晃的鏡頭保留了這次現場行動的不確定。圖集為作品現場與截幀。']),
  portfolioEntry('hundred','materials','2024',
    ['How Many 100s Make Meaning?','有多少 100 就有多少意义','有多少 100 就有多少意義'],'83-1 83-0 84-0 84-1 84-2 85-0 85-1 85-2',
    ['Sustainable wearable objects · Art·8, Beijing','可持续佩戴物件 · 北京艺术·8','可持續佩戴物件 · 北京藝術·8'],
    ['What gives a repeated number its meaning?','一个反复出现的数字，怎样被赋予意义？','一個反覆出現的數字，怎樣被賦予意義？'],
    ['Translucent forms based on the number 100 are linked into a paper necklace. The fragility and persistence of the material invite reflection on value and consumption.','作品把半透明的「100」串成纸项链。材料看起来脆弱，却能持续保留，由此回应人们对价值、意义和消费的执着。','作品把半透明的「100」串成紙項鏈。材料看起來脆弱，卻能持續保留，由此回應人們對價值、意義和消費的執着。']),
  portfolioEntry('waste-aesthetics','cycles','',
    ['Waste Aesthetics: “Useless” Objects','废物美学｜「无用」之物','廢物美學｜「無用」之物'],'87-2 86-0 87-0 87-1 87-3 88-0 88-1 88-2 89-0 90-0 90-1 91-0 91-1',
    ['P&G art project · recycling activities in Jingdezhen','宝洁艺术项目 · 景德镇在地回收行动','寶潔藝術項目 · 景德鎮在地回收行動'],
    ['What changes when a discarded bottle is seen as material?','丢掉的塑料瓶被当作材料，会发生什么？','丟掉的塑膠瓶被當作材料，會發生甚麼？'],
    ['The project follows discarded plastic from local collection to wearable artworks. Bottles were shredded, combined and pressed, and the accompanying activity involved children and families in Jingdezhen in gathering discarded material.','项目从废塑料的在地回收开始，经粉碎、组合、热压把瓶子变成可佩戴艺术品。景德镇的孩子和家长参与寻找废弃材料，把回收的过程也带进项目。','項目從廢塑膠的在地回收開始，經粉碎、組合、熱壓把瓶子變成可佩戴藝術品。景德鎮的孩子和家長參與尋找廢棄材料，把回收的過程也帶進項目。'],
    [['Waste becomes beauty · P&G project coverage','宝洁「废材变美」· 项目报道','寶潔「廢材變美」· 項目報道','https://hbsb.xny365.com/article-56753.html']]),
  portfolioEntry('traceless','cycles','2024',
    ['Traceless Lifestyle','Traceless 无痕生活','Traceless 無痕生活'],'92-0 93-0 93-1 93-2 93-3 93-4 93-5 93-6 93-7',
    ['Critical design and product philosophy','批判性设计与产品理念','批判性設計與產品理念'],
    ['How can a product make another use possible after its first one?','怎样让产品在第一次使用之后，还有下一种用途？','怎樣讓產品在第一次使用之後，還有下一種用途？'],
    ['This research rethinks the value and purpose of products through material choices, ways to keep things useful, and what happens when a product eventually leaves everyday use.','设计研究从材料、延长使用和使用结束后的去向出发，重新思考产品的价值与用途。「无痕」在这里是一种产品设计的目标。','設計研究從材料、延長使用和使用結束後的去向出發，重新思考產品的價值與用途。「無痕」在這裡是一種產品設計的目標。']),
  portfolioEntry('vtag','cycles','',
    ['Traceless VTAG','Traceless VTAG','Traceless VTAG'],'94-2 94-0 94-1',
    ['Sustainable design and service design · Traceless','可持续设计与服务设计 · Traceless','可持續設計與服務設計 · Traceless'],
    ['Can a clothing tag have a use after its information has been read?','衣服吊牌上的信息读完以后，它还能做什么？','衣服吊牌上的資訊讀完以後，它還能做甚麼？'],
    ['The concept explores dissolvable films, water-soluble fabrics and detergent sheets as alternatives to paper tags. Changing the medium gives the tag a different purpose and end of life.','概念用可溶解薄膜、水溶性织物和洗涤片探索纸吊牌的替代方案，让吊牌读完之后有不同的用途和去向。','概念用可溶解薄膜、水溶性織物和洗滌片探索紙吊牌的替代方案，讓吊牌讀完之後有不同的用途和去向。']),
  portfolioEntry('ocean-to-ocean','cycles','',
    ['O + O: Ocean to Ocean','O + O｜从海洋到海洋','O + O｜從海洋到海洋'],'96-2 95-0 95-1 95-2 95-3 95-4 95-5 96-0 96-1 97-0',
    ['Material research and product concept · Traceless','材料研究与产品概念 · Traceless','材料研究與產品概念 · Traceless'],
    ['Could a shelter for a cat become a habitat for marine life?','给猫使用的窝，以后能成为海洋生物的栖息地吗？','給貓使用的窩，以後能成為海洋生物的棲息地嗎？'],
    ['An oyster-shell-based cat shelter provides spaces for hiding and exploration. The design proposes a second life as a substrate for marine life after the shelter is retired.','概念以牡蛎壳为主要材料做出猫可以休息和探索的窝，并设想使用结束后变成海洋生物的附着基底。','概念以牡蠣殼為主要材料做出貓可以休息和探索的窩，並設想使用結束後變成海洋生物的附着基底。'])
);
