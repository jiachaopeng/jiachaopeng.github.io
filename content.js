// Each language pair contains Simplified Chinese followed by English.
const profile = 'https://ll.wit.edu.cn/info/1043/3291.htm';
const email = 'jiachao.peng@wit.edu.cn';
const papers = [
  {
    id:'upgrade', year:2026, authors:'Xiangyi Lu, Jianzhong Xiao, Jiachao Peng, Shurui Jiang & Lin Wang',
    title:'Energy intensive industry upgrading: the empirical analysis based on global value chain and product space',
    journal:'Humanities and Social Sciences Communications', doi:'10.1057/s41599-025-06191-y'
  },
  {
    id:'patent', year:2025, authors:'Li Yuan, Jing Tao, Jun Sun & Jiachao Peng',
    title:'Does the green patent pre-examination program reduce environmental pollution?',
    journal:'Humanities and Social Sciences Communications', doi:'10.1057/s41599-025-05619-9'
  },
  {
    id:'solar', year:2025, authors:'Jiaxin Li, Chaofan Wang, Jiachao Peng, Jing Shuai & Chuanmin Shuai',
    title:'Impoverished villagers’ solar PV adoption in rural China: A perspective of agent intervention, economic benefit perception and sense of community',
    journal:'Energy', doi:'10.1016/j.energy.2024.134250'
  },
  {
    id:'risk', year:2025, authors:'彭甲超、李浩楠、肖建忠', url:'https://cjoe.cjoe.ac.cn/CN/10.12012/CJoE2024-0262',
    title:'高碳行业的气候转型风险冲击与行业溢出', journal:'计量经济学报', doi:'10.12012/CJoE2024-0262'
  },
  {
    id:'ai', year:2025, authors:'郑坤、彭甲超', title:'人工智能政策对中国制造业绿色低碳转型的影响效应分析',
    journal:'能源研究与管理', doi:'10.16056/j.2096-7705.2025.01.003', url:'https://epjournal.csee.org.cn/zh/article/doi/10.16056/j.2096-7705.2025.01.003/'
  },
  {
    id:'industry', year:2024, authors:'田嘉莉、毛靖宇、彭甲超、姚婷婷、付书科',
    title:'重污染企业减污降碳协同效应时空分异特征及其驱动因素分析——来自A股100家企业的证据',
    journal:'生态环境学报', doi:'10.16258/j.cnki.1674-5906.2024.11.001', url:'https://www.jeesci.com/CN/10.16258/j.cnki.1674-5906.2024.11.001'
  }
];
const books = [
  {year:2026, title:'数字化转型与能源产业链供应链价值链高质量发展', authors:'彭甲超', journal:'武汉大学出版社'},
  {year:2025, title:'Advancing Carbon Reduction and Pollution Control Policies Management: Theoretical, Application, and Future Impacts', authors:'Jiachao Peng, Hui Wang & Le Wen', journal:'Frontiers Media'},
  {year:2025, title:'太阳能光伏扶贫项目减贫效率研究——基于中国8省52个贫困村的实证分析', authors:'李嘉欣、彭甲超、孟戈', journal:'中国财政经济出版社'},
  {year:2024, title:'Industrial Chain, Supply Chain and Value Chain in the Energy Industry: Opportunities and Challenges', authors:'Jiachao Peng, Le Wen, Jianzhong Xiao, Ming Yi & Mingyue (Selena) Sheng', journal:'MDPI Books',doi:'10.3390/books978-3-7258-1200-4'},
  {id:'gas', year:2024, title:'中国天然气全产业链市场安全问题研究', authors:'肖建忠、彭甲超', journal:'人民出版社',
    isbn:'978-7-01-026614-5',
    url:'https://www.researchgate.net/publication/385179538_zhongguotianranqiquanchanyelianshichanganquanwentiyanjiu_The_Market_Security_of_the_Entire_Natural_Gas_Industry_Chain_in_China',
    reviews:[
      {label:['成金华书评 · 华中师范大学学报（自然科学版）','Review by Jinhua Cheng (in Chinese)'],url:'https://journal.ccnu.edu.cn/zk/CN/abstract/abstract8868.shtml'},
      {label:['付宏书评 · 湖北经济学院学报','Review by Hong Fu (in Chinese)'],url:'https://m.fx361.com/news/2025/0410/26693797.html'}
    ]},
  {year:2023, title:'要素市场扭曲、市场势力与能源企业全要素生产率', authors:'彭甲超', journal:'中国财政经济出版社'},
  {year:2021, title:'长江经济带制造业绿色创新效率研究', authors:'易明、彭甲超、刘志高', journal:'中国社会科学出版社'},
  {year:2021, title:'长江经济带经济高质量发展测试研究', authors:'付书科、彭甲超等', journal:'中国地质大学出版社'},
  {year:2017, title:'国家创新驱动战略背景下的区域技术转移研究', authors:'易明、彭甲超、王腾', journal:'中国地质大学出版社'}
];
const projects = [
  {
    label:['国家自然科学基金青年项目 · 72303174','National Natural Science Foundation of China · 72303174'],
    title:['关键核心技术创新驱动能源全产业链绿色转型机理与效率提升策略研究','How advances in core technologies can make the energy supply chain greener'],
    note:['发电厂省下的能源，会不会在运输和使用环节又消耗掉？把能源从生产到消费的各个环节连起来看，才能找到真正提高整体效率的技术。','Do savings at the power plant survive delivery and end use? This project examines where new technology could improve efficiency across the energy supply chain.'],
    link:'https://epjournal.csee.org.cn/zh/article/doi/10.16056/j.2096-7705.2025.01.003/',
    linkText:['相关论文与资助信息','Related paper and funding']
  },
  {
    label:['国家统计局统计科学研究项目 · 2022','National Bureau of Statistics of China · 2022'],
    title:['我国创新型县（市）建设进展评估及深入推进对策研究','Assessing progress in China’s innovation-oriented counties and cities'],
    note:['两个县的专利数量相同，当地企业用上新技术的机会也一样吗？这项课题关注如何衡量县域创新进展，以及下一步可以从哪里着手。','Two counties have the same number of patents. Are local businesses equally able to use the technology? The project looks at how to measure local innovation and where to focus future efforts.'],
    link:'https://news.wit.edu.cn/info/1041/317441.htm',linkText:['查看立项报道','University announcement']
  }
];
const stories = [
  {
    id:'gas', art:'gas', icon:'book', topic:['天然气安全 · 专著','Gas security · Book'],
    title:['全年天然气够用，为什么寒潮一来还会紧张？','Why can gas run short in a cold snap despite ample annual supply?'],
    lead:['跟着一船液化天然气，从沿海接收站走到内陆城市，看看最冷那天的气能不能按时送到。','Follow a shipment of liquefied natural gas from a coastal terminal to an inland city on the coldest day of winter.'],
    paras:[
      ['假设一座城市平时每天用气 100 万立方米。一夜降温，第二天需要 130 万立方米。采购员说，全年合同里的气量足够。调度员却要问，明天多出来的 30 万立方米，从哪里来，走哪条管道，几点能到？','Imagine a city that normally uses a million cubic metres of gas a day. After a sudden drop in temperature, it needs 1.3 million tomorrow. The buyer has contracted enough gas for the year. The dispatcher still has three questions. Where will the extra 300,000 cubic metres come from? Which pipeline will carry it? When will it arrive?'],
      ['这笔假设的用气账，正好说明了肖建忠和彭甲超为什么要把整条产业链放在一起研究。两人在《中国天然气全产业链市场安全问题研究》中，把国内气田的勘探开发、国际贸易、省际市场联系和居民与工业用气放进同一个问题里考察。','This hypothetical shortfall illustrates why Jianzhong Xiao and Jiachao Peng study the entire supply chain. Their book, The Market Security of the Entire Natural Gas Industry Chain in China, connects domestic gas exploration and production with international trade, links between provincial markets and the needs of households and industry.'],
      ['先看气源。今天给气田追加勘探投资，要经过勘探、开发、投产，才能变成管道里的气。书中用计算机模拟这些环节如何相互影响。回到明天的寒潮，调度员首先得弄清楚，已经投产的气田还能增供多少。','Start at the gas field. New investment takes time to turn into flowing gas. The authors simulate how exploration, field development and production affect one another. For tomorrow’s cold snap, the dispatcher needs to know how much more gas existing fields can deliver.'],
      ['再看海上。天然气冷却成液体后，体积大大缩小，便于装船远运，这就是液化天然气（LNG）。书中研究了运输距离、合同类型和计价方式等因素怎样影响中国进口 LNG。假如一船气下周才靠港，哪怕价格再合适，也赶不上明早的供暖高峰。','Cooling natural gas into a liquid shrinks its volume enough to ship it overseas. The book examines how distance, contract terms and pricing affect China’s imports of liquefied natural gas (LNG). Even a bargain cargo arriving next week will miss tomorrow morning’s heating peak.'],
      ['假如船已经靠岸呢？液化天然气要在接收站重新变成气体，再通过管网送往内陆。如果通往这座城市的管道每天只能多送 20 万立方米，那么即使港口备足了气，仍有 10 万立方米得另想办法。当地储气设施能不能及时补上，就很关键。','What if the ship is already in port? The terminal turns LNG back into gas and sends it inland by pipeline. If the pipeline can carry only an extra 200,000 cubic metres a day, the city still needs another 100,000, even with plenty of gas at the coast. Can a nearby storage facility deliver it in time?'],
      ['最后看谁在用气。居民需要供暖，工厂也要按期交货。如果一家工厂能把一部分生产挪到夜间，就可能错开早高峰。可调班要花钱，谁承担这笔成本？书中把各省的天然气市场连成一张网，研究哪些省份联系紧密，又从居民和工业用户的角度，分析用气分配规则如何影响双方的得失。','Households need heat and factories have orders to fill. A factory might ease the morning peak by moving a shift to the night. Who pays for that change? The authors map links between provincial gas markets and examine how rules for allocating gas affect the welfare of households and industrial users.'],
      ['所以，下一次听到“今年的气够用”，还可以追问一句，最冷那天早上，家门口每小时能送来多少气？从全年总量换到具体地点、具体时段，就能看出问题究竟出在气源、运输、储备，还是用气安排上。','When you hear that there is enough gas for the year, ask how much can reach your neighbourhood each hour on the coldest morning. Choosing a particular place and time helps reveal whether the constraint lies in supply, transport, storage or when customers use gas.']
    ]
  },
  {
    id:'solar', art:'solar', icon:'leaf', topic:['能源转型','Energy transition'],
    title:['农户为什么愿意安装光伏板？','What makes rural families want to go solar?'],
    lead:['走访 1,251 户家庭，了解驻村帮扶和收益预期如何影响农户的选择。','A survey of 1,251 households explores the role of local support and expected income.'],
    paras:[
      ['一块光伏板能发多少电，工程师可以估算。可对考虑安装的家庭来说，谁来解释收益怎么算、钱能不能拿到，同样值得关心。','Engineers can estimate how much electricity a solar panel will generate. A family considering installation may also want to know who can explain the payments and whether they can count on that income.'],
      ['研究团队访谈了中国农村的 1,251 户困难家庭，分析驻村帮扶人员的参与、农户对经济收益的判断以及他们采用光伏的意愿。','The researchers interviewed 1,251 low-income rural households in China, looking at contact with village support officials, perceptions of financial benefits and willingness to adopt solar power.'],
      ['在受访家庭中，驻村帮扶人员参与越多，农户越愿意采用光伏。研究发现，其中一个原因是农户更能感受到光伏可能带来的经济收益。','Households that reported more involvement by village officials were more willing to adopt solar power. A stronger perception of potential financial benefits explained part of that relationship.'],
      ['这里衡量的是意愿。要判断一项光伏项目能否让家庭长期增收，还要追踪实际安装、发电和收益分配情况。','The survey measured intentions. Assessing long-term income would also require tracking installation, electricity output and the distribution of payments.']
    ]
  },
  {
    id:'patent', art:'city', icon:'city', topic:['绿色创新','Green innovation'],
    title:['绿色专利审批提速，能减少污染吗？','Can faster green patents reduce pollution?'],
    lead:['从一项专利到一座城市，追踪绿色技术如何影响二氧化硫和粉尘排放。','Following the link between patent review and emissions of sulfur dioxide and dust.'],
    paras:[
      ['一家企业研发出新的除尘装置。如果更快拿到专利，它可能更早找到合作方，让设备走进更多工厂。这种变化能在一座城市的排放数据中看出来吗？','Imagine a company developing a dust filter. Earlier patent protection could help it reach manufacturers sooner. Would the difference be large enough to show up in city emissions?'],
      ['各地知识产权保护中心陆续设立，为绿色发明开通快速预审通道。研究团队用 2012 至 2021 年的城市数据，把试点城市设立中心前后的排放变化与同期对照城市的变化作比较。','As cities opened intellectual property protection centers at different times, green inventions gained access to faster review. Using data from 2012 to 2021, the team compared changes in emissions in pilot cities with changes in comparison cities over the same period.'],
      ['研究估计，试点城市的二氧化硫和粉尘排放显著下降。进一步分析显示，绿色创新增加、技术转让更活跃，以及高污染企业进入减少，都可能发挥了作用。','The study estimates that sulfur dioxide and dust emissions fell significantly in pilot cities. More green innovation, greater technology transfer and fewer new pollution-intensive firms may all have contributed.'],
      ['这两项指标反映空气污染。若要回答这项政策能否减缓气候变化，还需要单独评估温室气体排放。','These measures track air pollution. Assessing the climate impact of the program would require separate estimates of greenhouse gas emissions.']
    ]
  },
  {
    id:'industry', art:'industry', icon:'factory', topic:['减污降碳','Industrial emissions'],
    title:['工厂减了污染，也能少排碳吗？','Can factories cut air pollution and carbon together?'],
    lead:['跟踪 100 家上市企业，观察哪些因素让减污与降碳更容易同步。','Fifteen years of data from 100 listed companies reveal when the two goals align.'],
    paras:[
      ['在烟囱末端加装过滤设备，可以拦住粉尘，但设备运转也要用电。如果改进生产工艺、少烧一些煤，就有可能同时减少粉尘和二氧化碳排放。','A filter at the end of a smokestack can capture dust but also needs electricity. Changing a production process to burn less coal could reduce both dust and carbon dioxide.'],
      ['研究团队追踪了 2008 至 2022 年中国重污染行业的 100 家 A 股上市公司，用一个协同指标描述减污与降碳配合得有多好。','Researchers tracked 100 companies listed on China’s A-share market in pollution-intensive industries from 2008 to 2022. An index captured how closely pollution and carbon reduction worked together.'],
      ['样本的协同指标均值从 0.476 升至 0.490，地区差距逐渐缩小。生产率较高、绿色技术创新较多的企业，往往也有更好的协同表现。','The average index rose from 0.476 to 0.490 as regional gaps narrowed. Firms with higher productivity and more green innovation tended to perform better on this measure.'],
      ['指标上升描述的是两个目标之间的配合程度。要知道少排了多少吨碳，仍需查看实际排放量。','A higher score describes how closely the two objectives align. To learn how many tonnes of carbon were avoided, we would need actual emissions data.']
    ]
  }
];
