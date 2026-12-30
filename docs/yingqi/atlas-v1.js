(()=>{
'use strict'
const teacher=document.currentScript?.dataset.role==='teacher'
const bank=[{"i":0,"t":1,"lesson":2,"unit":"UNIT 01","branch":"语法结构","sub":"时态与语境","name":"一般现在时","lens":"严谨求实","rule":"先看是否为日常安排，主语为第三人称单数时动词加 s 或 es。","q":"The first train ___ at six every day.","key":"leaves","b":"leave","c":"leaving","challenge":"向新生说明日常班次时，如何避免把临时通知说成固定安排？"},{"i":1,"t":1,"lesson":2,"unit":"UNIT 01","branch":"语法结构","sub":"时态与语境","name":"一般过去时","lens":"守时自律","rule":"yesterday 指向过去，动作已经结束，用过去式。","q":"We ___ the workshop yesterday.","key":"visited","b":"visit","c":"will visit","challenge":"向下一班交接时，用昨天的实际完成时间说明进度。"},{"i":2,"t":1,"lesson":2,"unit":"UNIT 01","branch":"语法结构","sub":"时态与语境","name":"现在完成时","lens":"协作担当","rule":"so far 强调截至现在的成果，复数主语用 have 加过去分词。","q":"So far, we ___ three models.","key":"have made","b":"make","c":"are making","challenge":"小组汇报只写已完成的模型数量，未完成的怎样另说？"},{"i":3,"t":1,"lesson":2,"unit":"UNIT 01","branch":"语法结构","sub":"时态与语境","name":"现在进行时","lens":"守时自律","rule":"look 提示眼前正在发生的事，复数主语用 are 加动词 ing 形式。","q":"Look! Two students ___ the posters.","key":"are putting up","b":"puts up","c":"put up yesterday","challenge":"说明现在在做什么，再告诉同伴还有多久完成。"},{"i":4,"t":1,"lesson":2,"unit":"UNIT 01","branch":"语法结构","sub":"时态与语境","name":"一般将来时","lens":"守时自律","rule":"will 后接动词原形，说明将来的行动。","q":"I will ___ you at the station tomorrow.","key":"meet","b":"met","c":"meeting","challenge":"约定接站时，除日期外还要主动确认哪些信息？"},{"i":5,"t":6,"lesson":8,"unit":"UNIT 03","branch":"语法结构","sub":"五种被动语态","name":"一般现在时被动","lens":"安全责任","rule":"the doors 是动作承受者，every day 提示常规工作，用 are 加过去分词。","q":"The doors ___ every day.","key":"are checked","b":"check","c":"were checking","challenge":"对照检查记录介绍例行工作，能否把计划说成已经完成？"},{"i":6,"t":6,"lesson":8,"unit":"UNIT 03","branch":"语法结构","sub":"五种被动语态","name":"一般过去时被动","lens":"严谨求实","rule":"yesterday 表示过去，单数主语用 was 加过去分词。","q":"The light ___ yesterday.","key":"was repaired","b":"is repaired","c":"repaired","challenge":"根据维修记录复述已完成的工作，不猜测未记录的细节。"},{"i":7,"t":6,"lesson":8,"unit":"UNIT 03","branch":"语法结构","sub":"五种被动语态","name":"一般将来时被动","lens":"安全责任","rule":"先找动作承受者。将来的被动结构是 will be 加过去分词。","q":"The models ___ next Friday.","key":"will be displayed","b":"will display","c":"will be display","challenge":"展品尚未摆好，怎样用英语明确这是安排而非已完成的事实？"},{"i":8,"t":6,"lesson":8,"unit":"UNIT 03","branch":"语法结构","sub":"五种被动语态","name":"现在进行时被动","lens":"安全责任","rule":"at the moment 表示正在进行，equipment 是不可数名词，用 is being 加过去分词。","q":"The equipment ___ at the moment.","key":"is being checked","b":"is checking","c":"are being checked","challenge":"正在检查能否说成已通过检查？向访客说清区别。"},{"i":9,"t":6,"lesson":8,"unit":"UNIT 03","branch":"语法结构","sub":"五种被动语态","name":"现在完成时被动","lens":"严谨求实","rule":"doors 是复数，already 提示完成结果，用 have been 加过去分词。","q":"The doors have already ___ repaired.","key":"been","b":"being","c":"be","challenge":"复述已完成事项，并说明还需要核对哪条记录。"},{"i":10,"t":11,"lesson":11,"unit":"PRETCO","branch":"语法结构","sub":"句子与逻辑","name":"主谓一致","lens":"严谨求实","rule":"each 加单数名词作主语，谓语动词用单数。","q":"Each student ___ a badge.","key":"has","b":"have","c":"having","challenge":"核对名单时怎样确保每位同学都领到胸卡？"},{"i":11,"t":11,"lesson":11,"unit":"PRETCO","branch":"语法结构","sub":"句子与逻辑","name":"不定式表目的","lens":"协作担当","rule":"句首用 to 加动词原形说明行动目的。","q":"___ visitors, we made a map.","key":"To help","b":"Helped","c":"Helps","challenge":"为新生制作双语地图，先说清要帮他们解决什么困难。"},{"i":12,"t":11,"lesson":11,"unit":"PRETCO","branch":"语法结构","sub":"句子与逻辑","name":"条件状语从句","lens":"安全责任","rule":"谈将来可能出现的条件时，if 从句通常用一般现在时。","q":"If the time ___, we will call you.","key":"changes","b":"will change","c":"changing","challenge":"活动变更时，谁负责核实消息、通知同伴并确认收到？"},{"i":13,"t":11,"lesson":11,"unit":"PRETCO","branch":"语法结构","sub":"句子与逻辑","name":"情态动词与请求","lens":"服务关怀","rule":"could 后面接动词原形，礼貌地提出请求。","q":"Could you ___ me the way?","key":"show","b":"showing","c":"showed","challenge":"在服务台向别人求助时，用怎样的语气更礼貌？"},{"i":14,"t":3,"lesson":6,"unit":"UNIT 02","branch":"词汇运用","sub":"构词与词性","name":"后缀 -less","lens":"守时自律","rule":"名词加 -less 表示缺少某物，fruitless 在这里表示没有成果的。","q":"A fruitless day is a day ___.","key":"without results","b":"full of fruit","c":"with a clear plan","challenge":"忙碌不等于有效，给自己的学习计划补上一个可检查的成果。"},{"i":15,"t":9,"lesson":9,"unit":"UNIT 03","branch":"词汇运用","sub":"构词与词性","name":"后缀 -ity","lens":"协作担当","rule":"responsible 是形容词，responsibility 是名词。a sense of 后面需要名词。","q":"We need a sense of ___.","key":"responsibility","b":"responsible","c":"responsibly","challenge":"社团合作中，举一件自己应主动负责到底的小事。"},{"i":16,"t":11,"lesson":11,"unit":"PRETCO","branch":"词汇运用","sub":"构词与词性","name":"副词修饰动词","lens":"严谨求实","rule":"说明核对的方式，修饰 check 要用副词。","q":"Please check the list ___.","key":"carefully","b":"careful","c":"care","challenge":"同伴读名单时，如何核实拼写相近的两个人名？"},{"i":17,"t":11,"lesson":11,"unit":"PRETCO","branch":"词汇运用","sub":"构词与词性","name":"前缀 un-","lens":"安全责任","rule":"un- 常表示否定，unsafe 表示不安全的。","q":"An unsafe area may be ___.","key":"dangerous","b":"comfortable","c":"popular","challenge":"看到不熟悉的警示词时，怎样在不猜测的前提下求证？"},{"i":18,"t":3,"lesson":6,"unit":"UNIT 02","branch":"词汇运用","sub":"时间与行动","name":"put off 推迟","lens":"守时自律","rule":"put off 表示延期，后接动词时用 ing 形式。","q":"Do not put off ___ the report.","key":"writing","b":"write","c":"to write","challenge":"把一项常拖延的任务拆成今天可完成的第一步。"},{"i":19,"t":3,"lesson":6,"unit":"UNIT 02","branch":"词汇运用","sub":"时间与行动","name":"let alone 更不用说","lens":"守时自律","rule":"先否定容易做到的事，再引出更难的事。","q":"He has no time to rest, ___ travel.","key":"let alone","b":"because of","c":"instead","challenge":"时间再紧也要合理休息。为同伴提一句建议。"},{"i":20,"t":3,"lesson":6,"unit":"UNIT 02","branch":"词汇运用","sub":"时间与行动","name":"commit oneself to","lens":"协作担当","rule":"此处 to 是介词，后接名词或动词 ing 形式。","q":"She committed herself to ___ others.","key":"helping","b":"help","c":"helped","challenge":"志愿服务的承诺怎样落实到一次具体行动？"},{"i":21,"t":4,"lesson":6,"unit":"UNIT 02","branch":"词汇运用","sub":"意义与搭配","name":"make a difference","lens":"服务关怀","rule":"表示产生影响，固定搭配中有冠词 a。","q":"A kind word can make ___ difference.","key":"a","b":"an","c":"many","challenge":"给一位焦急的旅客说一句真正有帮助的话。"},{"i":22,"t":4,"lesson":6,"unit":"UNIT 02","branch":"词汇运用","sub":"意义与搭配","name":"leave a mark on","lens":"文化互鉴","rule":"表示对某人或某事留下持久影响，后接介词 on。","q":"The visit left a mark ___ me.","key":"on","b":"for","c":"by","challenge":"用英语向来访者介绍一位让你印象深刻的普通铁路工作者。"},{"i":23,"t":9,"lesson":9,"unit":"UNIT 03","branch":"词汇运用","sub":"意义与搭配","name":"put into practice","lens":"协作担当","rule":"put knowledge into practice 表示把知识付诸实践。","q":"We put our knowledge ___ practice.","key":"into","b":"over","c":"between","challenge":"用专业社团的例子说明学过的知识如何服务同伴。"},{"i":24,"t":2,"lesson":3,"unit":"UNIT 01","branch":"阅读策略","sub":"查找具体信息","name":"定位人物","lens":"严谨求实","rule":"who 问人。圈出动作，再找动作的执行者。","q":"Lin booked the room. Mei made the poster. Who booked the room?","key":"Lin","b":"Mei","c":"Both","challenge":"复述分工时，怎样准确说明同伴各自的贡献？"},{"i":25,"t":2,"lesson":3,"unit":"UNIT 01","branch":"阅读策略","sub":"查找具体信息","name":"辨认时间范围","lens":"守时自律","rule":"from 指开始，to 指结束。题目问结束时间，找 to 后面的信息。","q":"The tour runs from 9 to 11. When does it end?","key":"At 11.","b":"At 9.","c":"At 10.","challenge":"为参观团安排返程时，应该核对开始时间还是结束时间？"},{"i":26,"t":12,"lesson":12,"unit":"PRETCO","branch":"阅读策略","sub":"查找具体信息","name":"识别地点变更","lens":"安全责任","rule":"注意 now 和 instead of。旧地点常是干扰项。","q":"Meet in Hall B now instead of Hall A. Where should we meet?","key":"Hall B","b":"Hall A","c":"Both halls","challenge":"发现新旧通知不一致时，先向谁确认再转告同学？"},{"i":27,"t":4,"lesson":6,"unit":"UNIT 02","branch":"阅读策略","sub":"观点与例证","name":"主旨概括","lens":"守时自律","rule":"主旨应覆盖整段，不能只重复其中一个细节。","q":"We all have 24 hours. Our choices make a difference. What matters most?","key":"How we spend time.","b":"When we eat.","c":"How old we are.","challenge":"说一件本周可以重新安排的事，并解释取舍。"},{"i":28,"t":4,"lesson":6,"unit":"UNIT 02","branch":"阅读策略","sub":"观点与例证","name":"理解举例作用","lens":"服务关怀","rule":"例子用来支持观点。先判断人物做了什么，再概括共同品质。","q":"Cleaners work quietly to keep streets clean. What does this show?","key":"Dedicated service.","b":"Famous inventions.","c":"High pay.","challenge":"举一个在车站容易被忽视的岗位，说明其贡献。"},{"i":29,"t":9,"lesson":9,"unit":"UNIT 03","branch":"阅读策略","sub":"观点与例证","name":"辨认并列观点","lens":"协作担当","rule":"two sides of the same coin 强调两者相互联系。","q":"Study and practice are two sides of the same coin. We need ___.","key":"both","b":"only study","c":"only practice","challenge":"讲一个把课堂知识用于集体任务的例子。"},{"i":30,"t":9,"lesson":9,"unit":"UNIT 03","branch":"阅读策略","sub":"逻辑与推断","name":"语境猜词","lens":"服务关怀","rule":"从安慰同伴的话判断 empathy 表示理解他人的感受。","q":"“I understand how you feel” shows ___.","key":"empathy","b":"anger","c":"delay","challenge":"同伴意见不一致时，先用英语复述对方的感受。"},{"i":31,"t":9,"lesson":9,"unit":"UNIT 03","branch":"阅读策略","sub":"逻辑与推断","name":"因果关系","lens":"严谨求实","rule":"because 后说明原因。回答 why 时区分原因和结果。","q":"We revised the plan because costs rose. Why did we revise it?","key":"Costs rose.","b":"Time stopped.","c":"The club closed.","challenge":"社团支出超预算时，怎样如实解释调整原因？"},{"i":32,"t":12,"lesson":12,"unit":"PRETCO","branch":"阅读策略","sub":"逻辑与推断","name":"证据与推断","lens":"文化互鉴","rule":"只选原文支持的结论。出现双语提示不能推出所有人的语言背景。","q":"The signs are in Chinese and English. What do we know?","key":"Two languages are used.","b":"All visitors speak English.","c":"Nobody needs help.","challenge":"如何确认双语指引能否满足不同访客的实际需要？"},{"i":33,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"短句应答","name":"听辨感谢","lens":"服务关怀","rule":"听到 thanks，回应感谢可用 You are welcome。","q":"Thanks for your help!","key":"You’re welcome.","b":"Here is my ticket.","c":"It’s Friday.","challenge":"向第一次到站的旅客回应感谢，再问是否还需要帮助。"},{"i":34,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"短句应答","name":"听辨请求","lens":"服务关怀","rule":"Could you 开头多为请求，先判断对方希望你做什么。","q":"Could you show me the way?","key":"Sure. This way, please.","b":"It costs ten yuan.","c":"I’m from Liuzhou.","challenge":"如果自己不能带路，怎样礼貌地提供其他帮助？"},{"i":35,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"短句应答","name":"听辨道歉","lens":"文化互鉴","rule":"根据语气和场合回应歉意，避免机械套用问候语。","q":"Sorry, I’m late.","key":"That’s all right.","b":"You’re welcome.","c":"It’s on sale.","challenge":"面对不熟悉校园的来访者，先回应歉意再说明集合安排。"},{"i":36,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"短对话","name":"时间改口","lens":"守时自律","rule":"听到 sorry、I mean 后，注意说话人修正的信息。","q":"When do we meet? At two. Sorry, I mean at three.","key":"At three.","b":"At two.","c":"At four.","challenge":"听到改口后，复述最终时间并请对方确认。"},{"i":37,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"短对话","name":"听辨数字","lens":"安全责任","rule":"区分 thirteen 和 thirty，注意末尾的 teen 和 ty。","q":"Which gate? Gate thirteen.","key":"Gate 13","b":"Gate 30","c":"Gate 3","challenge":"环境嘈杂时，怎样逐位复述数字以免听错？"},{"i":38,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"短对话","name":"识别真实需求","lens":"服务关怀","rule":"抓住物品和具体困难，选择对应服务地点。","q":"I left my umbrella on the train. Where can I get help?","key":"Lost and Found.","b":"A restaurant.","c":"The ticket machine.","challenge":"协助寻找失物时，怎样询问特征又不公开他人的信息？"},{"i":39,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"长对话与记录","name":"记录人物分工","lens":"协作担当","rule":"先记人名与动作，再匹配任务。","q":"Lin will greet visitors. Mei will check tickets. Who will greet visitors?","key":"Lin","b":"Mei","c":"Both","challenge":"交接时复述自己和同伴的任务，防止漏项。"},{"i":40,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"长对话与记录","name":"筛选有效信息","lens":"安全责任","rule":"听到 but 后重点记录新信息，区分原安排与现安排。","q":"We planned to meet at Gate 4, but the meeting point is now Gate 6. Where do we meet?","key":"Gate 6","b":"Gate 4","c":"Gate 10","challenge":"怎样把集合点变化转告没有听清广播的同伴？"},{"i":41,"t":10,"lesson":10,"unit":"PRETCO","branch":"听力理解","sub":"长对话与记录","name":"计算时间差","lens":"守时自律","rule":"先记时刻，再加上延迟时长。注意问的是新时间。","q":"The talk starts at ten. It will start fifteen minutes late today. When will it start?","key":"10:15","b":"9:45","c":"10:50","challenge":"给下一组同学留出交接时间，怎样说明延期后的计划？"},{"i":42,"t":0,"lesson":1,"unit":"UNIT 01","branch":"口语交际","sub":"自我介绍","name":"介绍姓名","lens":"文化互鉴","rule":"自我介绍可以用 My name is 或 I am。","q":"Hello, I ___ Lin.","key":"am","b":"is","c":"are","challenge":"与新同学互相确认姓名的发音，尊重对方希望使用的称呼。"},{"i":43,"t":0,"lesson":1,"unit":"UNIT 01","branch":"口语交际","sub":"自我介绍","name":"介绍专业","lens":"文化互鉴","rule":"major in 后面直接接专业。","q":"I major ___ railway engineering.","key":"in","b":"at","c":"to","challenge":"向国际朋友用一句简单的话介绍所学专业。"},{"i":44,"t":0,"lesson":1,"unit":"UNIT 01","branch":"口语交际","sub":"自我介绍","name":"说明自己的职责","lens":"协作担当","rule":"be responsible for 后接名词或动词 ing 形式。","q":"I am responsible ___ the posters.","key":"for","b":"to","c":"with","challenge":"小组开始前，用一句英文认领一项职责。"},{"i":45,"t":5,"lesson":7,"unit":"UNIT 03","branch":"口语交际","sub":"邀请与回应","name":"礼貌邀请","lens":"文化互鉴","rule":"Would you like to 后面用动词原形。","q":"Would you like to ___ our club?","key":"join","b":"joining","c":"joined","challenge":"邀请新同学参加活动时，如何给对方留下选择余地？"},{"i":46,"t":5,"lesson":7,"unit":"UNIT 03","branch":"口语交际","sub":"邀请与回应","name":"安慰与鼓励","lens":"服务关怀","rule":"对方紧张时先回应感受，再提出帮助。","q":"I’m nervous about my interview.","key":"Let’s practise together.","b":"That’s my ticket.","c":"It costs five yuan.","challenge":"给面试紧张的同伴一个具体、可行的帮助。"},{"i":47,"t":5,"lesson":7,"unit":"UNIT 03","branch":"口语交际","sub":"邀请与回应","name":"婉拒与另约","lens":"协作担当","rule":"拒绝邀请时表示感谢，说明情况并提出替代时间。","q":"I’m busy today. ___","key":"How about tomorrow?","b":"Good morning.","c":"You’re welcome.","challenge":"临时不能参加时，怎样让同伴有时间重新安排分工？"},{"i":48,"t":10,"lesson":10,"unit":"PRETCO","branch":"口语交际","sub":"铁路志愿服务","name":"主动询问需求","lens":"服务关怀","rule":"先征询旅客的意愿，再提供帮助。","q":"A visitor looks lost. What can you say?","key":"May I help you?","b":"You’re late.","c":"I have a ticket.","challenge":"遇到需要帮助的旅客，为什么应该先询问而非直接代办？"},{"i":49,"t":10,"lesson":10,"unit":"PRETCO","branch":"口语交际","sub":"铁路志愿服务","name":"复述确认","lens":"安全责任","rule":"用重复关键信息并请求确认的方式核对数字。","q":"You said Gate 15. How do you check it?","key":"Gate fifteen, right?","b":"I am fifteen.","c":"It takes five minutes.","challenge":"自己没有听清时，怎样避免随口指路？"},{"i":50,"t":10,"lesson":10,"unit":"PRETCO","branch":"口语交际","sub":"铁路志愿服务","name":"双语指路","lens":"文化互鉴","rule":"turn left 的动词后直接接方向词，用 at 指明转弯处。","q":"Turn left ___ the service desk.","key":"at","b":"for","c":"with","challenge":"把本校实训中心的路线说给访客听，怎样确认他听懂了？"},{"i":51,"t":7,"lesson":8,"unit":"UNIT 03","branch":"翻译与写作","sub":"海报要素","name":"日期与时段","lens":"守时自律","rule":"星期前通常用 on，但 next Friday 前不加介词。","q":"The show will be held ___ Friday.","key":"next","b":"on next","c":"in next","challenge":"为开放日写时间栏，怎样避免不同读者误解“下周五”？"},{"i":52,"t":7,"lesson":8,"unit":"UNIT 03","branch":"翻译与写作","sub":"海报要素","name":"起止时间表达","lens":"守时自律","rule":"from 和 to 配对表示时段。","q":"Open from 3 p.m. ___ 5 p.m.","key":"to","b":"at","c":"by","challenge":"给提前到校和即将迟到的同学各写一句时间提醒。"},{"i":53,"t":8,"lesson":8,"unit":"UNIT 03","branch":"翻译与写作","sub":"海报要素","name":"报名与联系人","lens":"协作担当","rule":"contact 作动词时直接接人名，不用 with。","q":"Please ___ Li Ming to sign up.","key":"contact","b":"contact with","c":"contacting","challenge":"写报名方式时，怎样做到信息清楚又保护同学隐私？"},{"i":54,"t":8,"lesson":8,"unit":"UNIT 03","branch":"翻译与写作","sub":"段落组织","name":"邀请结尾","lens":"文化互鉴","rule":"邀请海报结尾要让读者知道下一步可以做什么。","q":"Which line invites readers to take part?","key":"Come and join us!","b":"This is a wall.","c":"It ended last year.","challenge":"向中外学生发出同一邀请时，哪些校内简称需要解释？"},{"i":55,"t":8,"lesson":8,"unit":"UNIT 03","branch":"翻译与写作","sub":"段落组织","name":"信息完整性","lens":"严谨求实","rule":"先核对标题、时间、地点、联系人，再润色语言。","q":"“Model Show. Friday at 3. Contact Lin.” What is missing?","key":"The place.","b":"The time.","c":"The contact.","challenge":"如果海报漏写地点，会给参与者造成什么影响？"},{"i":56,"t":13,"lesson":13,"unit":"PRETCO","branch":"翻译与写作","sub":"段落组织","name":"顺序衔接","lens":"协作担当","rule":"first 和 then 表示先后次序。","q":"First, sign up. ___, collect your badge.","key":"Then","b":"However","c":"Because","challenge":"为志愿者写出两步交接说明，请同伴判断顺序是否清楚。"},{"i":57,"t":13,"lesson":13,"unit":"PRETCO","branch":"翻译与写作","sub":"岗位信息翻译","name":"禁止性提示","lens":"安全责任","rule":"must not 表示禁止，不能译成“不必”。","q":"“You must not enter.” means ___.","key":"禁止进入","b":"不必进入","c":"可以进入","challenge":"翻译警示标识时，为什么不能弱化禁止语气？"},{"i":58,"t":13,"lesson":13,"unit":"PRETCO","branch":"翻译与写作","sub":"岗位信息翻译","name":"数字与单位","lens":"严谨求实","rule":"翻译时间和数量时保留原数字及单位。","q":"“The visit lasts 50 minutes.” means ___.","key":"参观持续50分钟","b":"参观持续15分钟","c":"参观持续5小时","challenge":"交付双语通知前，请同伴逐项复核数字和单位。"},{"i":59,"t":13,"lesson":13,"unit":"PRETCO","branch":"翻译与写作","sub":"岗位信息翻译","name":"礼貌与得体","lens":"文化互鉴","rule":"公共提示可用 Please 加动词原形，措辞自然简洁。","q":"请选择“请在此等候”的英文表达。","key":"Please wait here.","b":"You must leave now.","c":"No one is here.","challenge":"为校园访客写一句温和、清晰的等候提示。"}],css=":host{--ink:#143936;--pine:#075e50;--muted:#53706c;--edge:#d8e6df;display:block;color:var(--ink);font:15px/1.55 \"Microsoft YaHei UI\",\"PingFang SC\",sans-serif;text-align:left}\n*{box-sizing:border-box}button,select,input,textarea{font:inherit;color:inherit;max-width:100%}button{background:none;border:none;font-weight:600;cursor:pointer;padding:0;transition:color .15s,background .15s,transform .2s}button:disabled{cursor:wait;opacity:.65}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #eb983a;outline-offset:2px}button:active{transform:scale(.97)}h1,h2,h3,p,ol{margin:0}small,.foot87,#say87{font-size:13px;color:var(--muted)}[hidden]{display:none!important}\n.area{min-width:0;overflow-wrap:anywhere;container-type:inline-size}.tools,.modes,.origin,.graphHead,.tryHead,.actions,.row,.who,.tips,.head,.promptBar{display:flex;align-items:center;gap:9px}.tools,.origin,.graphHead,.tryHead,.row,.head,.promptBar{justify-content:space-between}\n.tools{margin:0 0 14px;flex-wrap:wrap}.modes{background:#e6ede7;padding:4px;border-radius:14px;gap:1px}.modes button{padding:9px 21px;font-size:15px;color:#496560;border-radius:11px}.modes .on{background:white;box-shadow:0 2px 5px #0a34201a;color:var(--pine)}\n.search{position:relative;width:min(290px,100%)}.search input{width:100%;padding:11px 16px 11px 42px;border:1px solid #ccded4;border-radius:30px;background:#fff;font-size:14px}.search:before{content:\"\";position:absolute;left:17px;top:14px;width:10px;height:10px;border:2px solid #37645e;border-radius:50%}.search:after{content:\"\";position:absolute;top:27px;left:28px;width:7px;height:2px;background:#37645e;transform:rotate(45deg)}\n#hits87{position:absolute;z-index:6;top:calc(100% + 6px);background:white;width:100%;box-shadow:0 15px 35px #09322c2b;padding:9px;border-radius:16px;max-height:320px;overflow:auto}#hits87 button{display:flex;align-items:center;width:100%;justify-content:space-between;gap:10px;text-align:left;padding:10px;font-size:14px}#hits87 small{font-weight:400;font-size:12px;white-space:nowrap}#hits87 button:hover{background:#edf5f1}\n.body87{display:grid;grid-template-columns:minmax(0,1.83fr) minmax(365px,1fr);gap:18px;align-items:stretch}.body87>*{min-width:0}\n.atlas87{--warm:#ffd596;--night:#092e3a;--glow:#146263;--glint:#98e4ce;--tone:#d8fff6;display:flex;flex-direction:column;border-radius:24px;background:radial-gradient(ellipse at 84% 89%,var(--glow),transparent 78%),var(--night);position:relative;isolation:isolate;overflow:hidden;color:white;padding:25px 27px 81px;min-height:555px}\n.values{--night:#182f46;--glow:#495575;--tone:#f1eaff;--glint:#c8caff;--warm:#ffd599}\n.atlas87:before{content:\"\";position:absolute;inset:0;background-image:radial-gradient(circle,#ddfefc20 .77px,transparent 1px);background-size:18px 18px;z-index:-1}\n.graphHead{flex-wrap:wrap;gap:6px}.graphHead small{font:600 11px/1.1 Arial;letter-spacing:.19em;color:var(--glint)}.graphHead h2{font-size:24px;letter-spacing:.055em;margin-top:5px}.graphHead span{font-size:13px;color:var(--tone)}.world{position:absolute;z-index:-1;bottom:-2%;width:100%;left:0}.emu{animation:arrive .8s both ease-out}@keyframes arrive{from{transform:translateX(-145px)}}.branches{flex:1;position:relative;display:grid;grid-template-columns:27% 10% 63%;margin:20px 0 8px;align-items:stretch}.rail,.clusters{display:grid;min-width:0;position:relative}.rail{grid-auto-rows:1fr;gap:0}.rail:before{content:\"\";position:absolute;top:8.33%;bottom:8.33%;left:16px;width:2px;background:var(--glint);opacity:.65}.rail button{align-self:center;position:relative;display:flex;align-items:center;gap:10px;text-align:left;font-size:clamp(14px,1.2vw,17px);color:var(--tone);padding:9px 5px 9px 1px}.rail button:hover{color:white}.rail button i,.answers i{font:600 13px/1 Arial;display:grid;place-items:center;flex:none;width:31px;height:31px;color:var(--glint);background:var(--night);border:1px solid var(--glint);border-radius:50%}.rail button span{font-size:12px;color:var(--glint);font-weight:400}.rail .chosen{color:var(--warm)}.rail .chosen i{box-shadow:0 0 0 6px #ffcf7740;background:var(--warm);color:var(--night);border-color:var(--warm)}.rail .chosen:after{content:\"\";flex:1;height:1px;background:var(--warm);margin-right:-5px}\n.lines87{width:100%;height:100%;position:absolute;left:27%;width:10%;color:var(--warm);opacity:.8}.clusters{grid-column:3;display:flex;flex-direction:column;justify-content:space-around}.cluster{flex:1;display:flex;justify-content:center;flex-direction:column;position:relative;padding:11px 0 11px 20px;border-left:1px solid #eaffff38}.cluster:before{content:\"\";position:absolute;left:-5px;top:calc(50% - 5px);height:9px;width:9px;background:var(--warm);border-radius:50%;box-shadow:0 0 0 5px #ffd99122}.sectionName{font-size:13px;letter-spacing:.055em;margin:0 0 7px;color:var(--glint);font-weight:bold}.points{display:flex;gap:7px;flex-wrap:wrap}.points button{background:#f5ffff0e;border:1px solid #ddfffa47;color:white;padding:8px 12px;border-radius:11px;font-size:14px;line-height:1.45}.points button:hover{background:#fffffe28}.points .current,.points .current:hover{background:var(--warm);border-color:var(--warm);color:#2e322b;box-shadow:0 4px 16px #0a272c25}\n.card87{min-height:100%;background:white;padding:clamp(17px,1.6vw,28px);border:1px solid var(--edge);border-radius:23px;display:flex;flex-direction:column;gap:13px}.origin,.inline{font-size:13px;color:var(--pine);font-weight:700}.origin span{font-size:12px;letter-spacing:.04em}.origin .inline,.soft,.yes{background:#e6f2eb;color:#075949;border-radius:9px;padding:6px 10px}.inline:hover{text-decoration:underline}.paired h2{font-size:24px;line-height:1.45;margin:3px 0}.paired p{color:#365451;font-size:15px;margin-top:6px}.mission{border-radius:13px;padding:12px 15px;background:#fbf5e8}.mission small{font-weight:700;color:#874b16}.mission p{font-size:14px;margin-top:3px}.tryHead{padding-top:12px;border-top:1px solid var(--edge)}.example{font:600 19px/1.44 Georgia,\"Microsoft YaHei\",serif;margin-top:-6px;color:#173939}.answers{display:grid;gap:6px}.answers button{font-weight:500;text-align:left;display:flex;align-items:center;gap:10px;border-radius:10px;padding:8px 12px;border:1px solid var(--edge);font-size:15px}.answers .yes{border-color:#379579}.answers .no{background:#fff2e8;border-color:#e8b58d}.answers button:hover{border-color:#379579}.answers i{background:#eff5f2;color:#346c61;border:0;width:24px;height:24px}.verdict:not(:empty){font-size:14px;color:#125846;margin-top:8px}.proof{font-size:13px;color:var(--muted)}.actions{margin-top:3px;flex-wrap:wrap}.card87{min-height:0}.body87 aside{align-self:start}.back87{display:none}\n@container(max-width:900px){.back87{display:inline-flex;margin-right:auto}.tools{scroll-margin-top:90px}}.solid,.soft{padding:10px 14px;border-radius:11px;font-size:14px;font-weight:650}.solid{color:white;background:var(--pine)}.solid:hover{background:#094139}.actions .inline{margin-left:auto}.foot87{margin:11px 0 16px}#say87:empty{display:none}\n@container(max-width:1110px){.atlas87{padding:19px 19px 68px}.rail button{gap:7px}.rail button span{display:none}.points button{padding:7px 9px}.cluster{padding-left:15px}.actions{gap:6px}}\n@container(max-width:900px){.body87{grid-template-columns:1fr;gap:12px}.body87 aside{scroll-margin-top:90px}.atlas87{min-height:auto}.branches{min-height:325px}.card87{min-height:0}.tools{gap:10px}.rail button span{display:inline}}\n@container(max-width:620px){.search,.modes{width:100%}.modes button{flex:1;font-size:14px;padding:9px 4px}.graphHead h2{font-size:20px}.graphHead small{font-size:10px}.graphHead span{font-size:12px}.atlas87{border-radius:18px;padding:17px 14px 44px}.branches{display:block;min-height:0;margin:10px 0 0}.rail{grid-template-columns:repeat(3,1fr);gap:6px;border-bottom:1px solid #ffffff42;padding-bottom:12px;margin-bottom:6px}.rail button{font-size:13px;justify-content:center;padding:9px 1px;background:#ffffff12;border-radius:10px;line-height:1.5}.rail .chosen{background:var(--warm);color:var(--night)}.rail:before,.rail button span,.rail button i,.rail .chosen:after,.lines87{display:none}.clusters{margin:13px 0 0 6px}.cluster{padding:5px 0 6px 10px}.points{gap:5px}.points button{font-size:13px;padding:6px 8px}.sectionName{font-size:12px;margin:0 0 5px}.actions .inline{margin-left:0}.actions{justify-content:space-between}.actions button{padding:9px 8px}.card87{border-radius:17px}.paired h2{font-size:22px}.answers button{font-size:16px}.search input{padding-block:9px}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n\n.overlay87{container-type:normal}.overlay87 a{color:var(--pine)}#dock87{position:fixed;right:clamp(12px,1.4vw,28px);bottom:max(30px,env(safe-area-inset-bottom));z-index:4100;display:flex;align-items:center;flex-direction:column;gap:6px}.meet{display:grid;justify-items:center;filter:drop-shadow(0 6px 10px #08372a23)}.dname{padding:4px 13px;border-radius:18px;font-size:13px;color:white;background:#09574c;line-height:1.6;position:relative;margin-top:-6px}.atlasKey{font-size:13px;padding:5px 14px;background:white;color:#175c53;border:1px solid #cadad3;box-shadow:0 3px 8px #103f321a;border-radius:18px}\n.portrait{width:77px;height:77px;display:inline-grid;position:relative;place-items:center;flex:none;vertical-align:middle;isolation:isolate}.engine,.portrait img{width:100%;height:100%;display:block}.portrait img{object-fit:cover;object-position:50% 42%;border-radius:50%;border:3px solid white;background:transparent;box-shadow:0 3px 10px #0e44351f}.initial87{position:absolute;inset:2px;background:#ffedcb;color:#075e50;font-weight:700;display:grid;place-items:center;font-size:20px;border-radius:50%;z-index:-1}.gesture{position:absolute;bottom:7%;right:-5%;font-size:23px;line-height:1;transform-origin:bottom center;filter:drop-shadow(0 1px 2px white);opacity:0}.spark{position:absolute;right:0;top:0;color:#ffb048;text-shadow:0 1px 2px #fff;font-size:18px}.wave,.blink,.bob{transform-box:fill-box;transform-origin:center}.wave{transform-origin:left bottom}\n.blink{animation:blink 5.2s infinite}.bob{animation:float87 5s infinite}.spark{animation:twinkle 4s infinite}\n[data-move=wave] .gesture,[data-move=cheer] .gesture,[data-move=point] .gesture,[data-move=think] .gesture,[data-move=read] .gesture,.meet:hover .gesture{opacity:1}\n[data-move=wave] :is(.wave,.gesture),.meet:hover :is(.wave,.gesture){animation:wave87 .5s 4 ease-in-out}\n[data-move=point] .portrait,[data-move=cheer] .portrait{animation:nod87 .6s 2}\n[data-move=think] .portrait{animation:ponder 2s infinite}\n[data-move=cheer] .spark{animation:yay .6s 4}\n@keyframes blink{0%,95%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes wave87{50%{transform:rotate(22deg)}}@keyframes twinkle{0%,82%,100%{transform:scale(.6);opacity:.7}90%{transform:scale(1.1);opacity:1}}@keyframes float87{50%{transform:translateY(-3px)}}@keyframes nod87{50%{transform:translateY(-3px) rotate(-7deg)}}@keyframes ponder{50%{transform:rotate(6deg)}}@keyframes yay{60%{transform:translateY(-6px) scale(1.7)}}\n#chat87{width:min(418px,calc(100vw - 28px));height:min(690px,calc(100dvh - 40px));position:fixed;right:18px;bottom:18px;border:1px solid #cbddd6;border-radius:25px;background:#fff;box-shadow:0 22px 80px #062d3040;z-index:4200;display:flex;flex-direction:column;overflow:hidden}\n#chat87 .head{padding:15px 17px 8px;background:#f1f7f2}.head .portrait{width:51px;height:51px}.who small{font-size:12px}.x{border-radius:50%;width:37px;height:37px;background:#fff;border:1px solid var(--edge);font:24px/1 Arial;flex-shrink:0}.ctx{padding:5px 18px 13px;font-size:13px;color:#1b5e50;background:#f1f7f2;border-bottom:1px solid #e0ebe3}.ctx select{padding:5px;border:1px solid #c7d9d3;background:white;border-radius:8px;font-size:13px;max-width:48%}\n#log87{overflow-y:auto;overscroll-behavior:contain;flex:1;min-height:0;padding:14px 16px;display:flex;flex-direction:column;gap:12px;background:#fafbf9}\n.hello{text-align:center;margin:auto 6px}.hello .portrait{width:110px;height:110px;margin-bottom:12px}.hello .gesture{font-size:32px}.hello p{font-size:14px;color:var(--muted);margin:8px auto;width:min(290px,100%)}\n.q,.a{border-radius:15px 15px 15px 2px;background:white;border:1px solid var(--edge);padding:12px 15px;align-self:start;white-space:pre-line}.q{max-width:87%;border-radius:15px 15px 2px 15px;align-self:end;background:#d6efe4;border:none}.a p{line-height:1.65}.a blockquote{margin:9px 0;padding:11px 13px;background:#faf4e7;border-radius:10px;font:600 17px/1.45 Georgia,serif}.a small{color:var(--pine);font-weight:bold}.a button{margin-top:12px}.thinking{color:var(--muted);font-size:14px}.err{color:#953c1d}\n.compose{padding:12px 14px;background:white;border-top:1px solid var(--edge)}.compose small{font-size:11px;display:block;margin-top:6px}.tips{gap:5px;flex-wrap:wrap}.tips button{font-size:12px;color:#165647;padding:5px 8px;background:#edf5ee;border-radius:8px}.compose form{border:1px solid #c4d8d0;margin:9px 0 0;border-radius:15px;padding:9px 10px}.compose textarea{width:100%;resize:none;border:0;font-size:16px;display:block;padding:3px}.promptBar{margin-top:5px}.promptBar .solid{padding:8px 16px}\n#sheet87{position:fixed;inset:0;z-index:4050;overflow:auto;overscroll-behavior:contain;background:#f4f6f1}.sheetInner{width:min(1390px,96%);margin:auto;padding:16px 18px 136px}.sheetInner>.row{padding-bottom:18px}.sheetInner h3{font-size:18px}\n@media(max-width:1550px){#dock87{bottom:14px;right:10px}#dock87 .portrait{width:61px;height:61px}.dname{font-size:12px;padding:4px 9px}}\n@media(max-width:740px){#chat87{bottom:6px;right:6px;width:calc(100vw - 12px);height:calc(100dvh - 12px);border-radius:20px;padding-bottom:env(safe-area-inset-bottom)}.sheetInner{width:100%;padding:12px 12px 130px}#dock87 .portrait{width:53px;height:53px}#dock87 .gesture{font-size:18px}.dname{font-size:11px;padding:3px 7px}.tips{gap:4px}.tips button{font-size:12px;padding-inline:5px}.compose{padding:10px}.atlasKey{font-size:12px;padding:4px 11px}}\n#sheet87:not([hidden]) ~ #dock87 .atlasKey{display:none}\n#dock87 .meet{touch-action:none;user-select:none;-webkit-touch-callout:none}\n@media(max-width:740px){#dock87{bottom:max(8px,env(safe-area-inset-bottom));right:8px;gap:4px;flex-direction:row-reverse}#dock87 .meet{display:flex;align-items:center}#dock87 .portrait{height:44px;width:44px;z-index:1}#dock87 .dname{margin:-1px 0 0 -7px;padding:5px 10px 5px 12px;font-size:12px}#dock87 .atlasKey{padding:6px 11px}}\n[data-move=read] .gesture{animation:openBook87 1s ease-in-out 2}[data-move=read] .portrait img{animation:study87 1.1s ease-in-out 2}[data-move=wave] .portrait img{animation:greet87 .95s ease-in-out 2}[data-move=point] .gesture{animation:hint87 .75s ease-out 3}\n@keyframes openBook87{0%,100%{transform:translateY(2px) scale(.8)}50%{transform:translateY(-3px) scale(1.1)}}\n@keyframes study87{50%{transform:translateY(2px) rotate(5deg)}}\n@keyframes greet87{40%{transform:translateY(-3px) rotate(-5deg)}}\n@keyframes hint87{50%{transform:translateY(-5px)}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n",people={july:'July',lisa:'Lisa',cherie:'Cherie',alice:'Alice',zhai:'Zhai'}
const station=['严谨求实','安全责任','服务关怀','守时自律','协作担当','文化互鉴']
const targets=['核实来源，按证据表达','识别风险，复述确认','体察需要，礼貌回应','管理时间，信守约定','明确分工，主动补位','尊重差异，讲好中国故事']
const scene=['Verify the facts','Check before you act','Offer a hand','Keep your word','Work as a team','Build understanding']
const unique=arr=>[...new Set(arr)],skills=unique(bank.map(x=>x.branch)),esc=x=>String(x??'').replace(/[<>&"']/g,v=>'&#'+v.charCodeAt(0)+';'),pad=n=>String(n).padStart(2,'0')
const base='/july-speaking-lab/',backend='https://cloudbase-d3gxxe4l88c3d5907-1431364187.ap-shanghai.app.tcloudbase.com/learningArchiveApi'
const btn=(k,t,cl='',attrs='')=>'<button type="button" data-at="'+esc(k)+'" class="'+cl+'" '+attrs+'>'+t+'</button>'
const tabBtn=(k,t,on)=>btn(k,esc(t),on?'on':'','aria-pressed="'+on+'"')
let lens=false,p=bank[7],bridge,teacherAPI,map,older=false,chosen=false,dash,chatRoot,dock,opened=false,profile='',choice='',lastToken,threadMap=new Map(),sheetOpen=false,seed,seq=0
const checked=new Map(),order=new Map()
const row87=x=>lens?x.lens:x.branch,guide=x=>lens?x.branch:x.sub,group=()=>lens?station:skills
function start(host){const root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+css+'</style><section class="area"></section>';return root.querySelector('.area')}
const lines='<svg class="lines87" viewBox="0 0 110 100" preserveAspectRatio="none" aria-hidden="true">'
function world(){
 return '<svg class="world" viewBox="0 0 880 118" aria-hidden="true"><path fill="#3a938f" opacity=".24" d="M0 38Q22 4 48 33T101 44Q121 37 135 13Q161 -15 188 31T235 55L251 46Q292 27 304 58L385 61Q422 17 457 47T523 61Q557 57 571 34T603 31Q634 63 652 33T695 17Q713 24 736 48T773 42Q813 -16 859 27L880 39V104H0Z"/><g fill="none" stroke="#86c5b3" opacity=".75"><path stroke-width="3" d="M0 78H880"/>'+Array.from({length:10},(_,i)=>'<path d="M'+88*i+' 111v-8q44-43 88 0v8"/>').join('')+'</g><g class="emu"><path fill="#e1f8e9" d="M-20 51H225q39 0 97 19q8 5 -12 5H-20Z"/><path fill="#234a53" d="M223 54h19l45 11h-32Z"/><path stroke="#ff9a4b" stroke-width="3" d="M-20 69h269l60 3"/><path stroke="#124452" stroke-width="7" stroke-linecap="round" stroke-dasharray="8 15" d="M-10 60H204"/><path stroke="#649f94" stroke-width="3" d="M104 52v22m8-22v22"/></g></svg>'
}
function graph(){
 const menus=group(),current=row87(p),leaves=bank.filter(x=>row87(x)===current),groups=unique(leaves.map(guide))
 const menu=menus.map((name,i)=>btn('group:'+i,'<i>'+pad(i+1)+'</i><b>'+esc(name)+'</b><span>'+bank.filter(x=>row87(x)===name).length+'</span>',name===current?'chosen':'','aria-pressed="'+(name===current)+'"')).join('')
 const rows=groups.map(sub=>'<div class="cluster"><div class="sectionName">'+esc(sub)+'</div><div class="points">'+leaves.filter(x=>guide(x)===sub).map(x=>btn('p:'+x.i,(checked.get(x.i)===x.key?'✓ ':'')+esc(x.name),x===p?'current':'','aria-pressed="'+(x===p)+'"')).join('')+'</div></div>').join('')
 const wire=lines+groups.map((_,i)=>'<path d="M0 '+(100*(menus.indexOf(current)+.5)/menus.length)+' C60 '+(100*(menus.indexOf(current)+.5)/menus.length)+' 46 '+(100*(i+.5)/groups.length)+' 110 '+(100*(i+.5)/groups.length)+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>').join('')+'</svg>'
 return '<div class="atlas87 '+(lens?'values':'')+'"><div class="graphHead"><div><small>LIUZHOU　 /　 RAIL ENGLISH</small><h2>'+(lens?'课程思政图谱':'英语知识图谱')+'</h2></div><span>'+(lens?'6 个育人主题':'6 项语言能力')+'　·　60 个知识点</span></div><div class="branches"><div class="rail">'+menu+'</div>'+wire+'<div class="clusters">'+rows+'</div></div>'+world()+'</div>'
}
function answers(){
 if(!order.has(p.i)){
  const arr=[p.key,p.b,p.c]
  for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
  order.set(p.i,arr)
 }
 const pick=checked.get(p.i)
 return '<div class="answers">'+order.get(p.i).map((v,i)=>btn('pick:'+i,'<i>'+'ABC'[i]+'</i>'+esc(v),v===pick?(v===p.key?'yes':'no'):'','aria-pressed="'+(pick===v)+'"')).join('')+'</div><div role="status" class="verdict">'+(pick?pick===p.key?'答对了！'+esc(p.rule):'再想一想。'+esc(p.rule):'')+'</div>'
}
function card(){
 const n=station.indexOf(p.lens),info=bridge?.evidence(p),syllabus=p.unit+'　/　第 '+p.lesson+' 课'
 const details='<div class="paired"><small>'+esc(p.branch+'　·　'+p.sub)+'</small><h2>'+esc(p.name)+'</h2><p>'+esc(p.rule)+'</p></div>'
 const mission='<div class="mission"><small>课程思政　·　'+p.lens+'</small><p>'+esc(p.challenge)+'</p></div>'
 const pointTask='<div class="tryHead"><b>练一练</b>'+btn('speak','▷ 听英文','inline')+'</div><div class="example" lang="en">'+esc(p.q)+'</div><div id="practice87">'+answers()+'</div>'
 return '<div class="card87"><div class="origin"><span>'+esc(syllabus)+'</span>'+btn('cross',lens?'对应知识点 ↗':p.lens+' ↗','inline')+'</div>'+
 (lens?'<div class="paired"><h2>'+p.lens+'</h2><small>'+esc(targets[n])+' · '+scene[n]+'</small><p>'+esc(p.challenge)+'</p></div><div class="mission"><small>'+p.branch+'　·　'+p.name+'</small><p>'+esc(p.rule)+'</p></div>':details)+
 pointTask+(lens?'':mission)+
 (teacher&&info?'<div class="proof">'+esc(info)+'</div>':'')+
 '<div class="actions">'+btn('back','↑ 图谱','inline back87')+(teacher?btn('prep','用这一点备课','solid'):'')+btn('ask',teacher?'问启程 ↗':'问 AI 老师 ↗',teacher?'soft':'solid')+btn('next','下一点 →','inline')+'</div><div id="say87" role="status"></div></div>'
}
let observer87
function draw(focus=false){
 if(!map?.isConnected)return
 const notes=teacher?'统计取自关联任务。未单独评分的知识点不推算掌握率。':'图中练习仅供自测，本次正确作答会显示 ✓，不计入平时分。'
 map.innerHTML='<div class="tools"><div class="modes">'+tabBtn('lang','知识图谱',!lens&&!older)+tabBtn('values','课程思政',lens&&!older)+(bridge?btn('old','按课次看',older?'on':'','data-mode87="old"'):'')+'</div><div class="search"><input type="search" id="find87" aria-label="搜索知识点或育人主题" placeholder="搜索知识点、课次或主题" autocomplete="off" maxlength="45"><div id="hits87" hidden></div></div></div>'+
 (older?'':'<div class="body87">'+graph()+'<aside>'+card()+'</aside></div><div class="foot87">'+notes+'</div>')
 if(bridge)bridge.old(older)
 observer87?.disconnect()
 const area=map.querySelector('.branches')
 if(area){
  const adjust=()=>{
   const h=area.getBoundingClientRect()
   if(!h.width||!h.height)return
   const mid=el=>{const r=el.getBoundingClientRect();return 100*(r.y+r.height/2-h.y)/h.height}
   const from=mid(area.querySelector('.chosen')),nodes=area.querySelectorAll('.cluster')
   area.querySelectorAll('svg.lines87 path').forEach((path,i)=>{const to=mid(nodes[i]);path.setAttribute('d','M0 '+from+' C60 '+from+' 46 '+to+' 110 '+to)})
  }
  adjust()
  if(window.ResizeObserver){observer87=new ResizeObserver(adjust);observer87.observe(area)}
 }
 map.querySelector('#find87').oninput=search87
 if(focus&&map.clientWidth<=900)map.querySelector('aside')?.scrollIntoView({block:'start'})
}
function search87(e){
 const text=e.target.value.trim().toLowerCase(),hits=map.querySelector('#hits87')
 hits.hidden=!text
 if(!text)return
 const xs=bank.filter(x=>[x.name,x.branch,x.lens,x.sub,x.q,x.challenge,'第'+x.lesson+'课'].some(z=>z.toLowerCase().includes(text)))
 hits.innerHTML=xs.map(x=>btn('p:'+x.i,'<b>'+esc(x.name)+'</b><small>第'+x.lesson+'课 · '+x.lens+'</small>')).join('')||'<p>换个词试试，例如“被动”或“服务”。</p>'
}
function pickPoint(n,focus=true){
 p=n;chosen=true;older=false
 if(bridge)bridge.choose(p)
 draw(focus)
}
function attach(area,api){
 bridge=api
 if(api){
  if(!chosen||p.t!==api.t)p=bank.find(x=>x.t===api.t&&x.name==='一般将来时被动')||bank.find(x=>x.t===api.t)||p
 }
 map=start(area);draw()
 map.addEventListener('keydown',e=>{if(e.key==='Escape')map.querySelector('#hits87').hidden=true;if(e.key==='Enter'&&e.target.id==='find87')map.querySelector('#hits87 button')?.click()})
 map.addEventListener('focusout',e=>{if(!e.relatedTarget?.closest('.search')){const list=map.querySelector('#hits87');setTimeout(()=>{if(list&&!list.getRootNode()?.activeElement?.closest('.search'))list.hidden=true},180)}})
 map.addEventListener('click',e=>{
  const target=e.target.closest('[data-at]');if(!target)return
  const [key,num]=target.dataset.at.split(':'),k=+num
  if(['lang','values','cross','old'].includes(key)){older=key==='old';lens=key==='cross'?!lens:key==='values';draw();if(key==='cross'&&map.clientWidth<=900)map.querySelector('.tools').scrollIntoView({block:'start'});return}
  if(key==='group')pickPoint(bank.find(x=>row87(x)===group()[k]),false)
  if(key==='p')pickPoint(bank[k])
  if(key==='next'){const xs=bank.filter(x=>row87(x)===row87(p));pickPoint(xs[(xs.indexOf(p)+1)%xs.length])}
  if(key==='pick'){checked.set(p.i,order.get(p.i)[k]);map.querySelector('#practice87').innerHTML=answers();map.querySelector('.points .current').textContent=(checked.get(p.i)===p.key?'✓ ':'')+p.name;animate(checked.get(p.i)===p.key?'cheer':'think')}
  if(key==='back')map.querySelector('.tools').scrollIntoView({block:'start'})
  if(key==='prep')plan(p)
  if(key==='ask')talk(true)
  if(key==='speak')speak()
 })
}
let speaking
function speak(){
 const spot=map.querySelector('#say87')
 try{
 if(speaking&&speechSynthesis.speaking){speechSynthesis.cancel();speaking=null;return}
 const line=p.q.replace(/_{2,}/g,' ... ').replace(/[^a-z0-9‘’'!?.,:; \-]/gi,'')
 if(!/[a-z]/i.test(line))throw Error()
 const u=new SpeechSynthesisUtterance(line);u.lang='en-US';u.rate=.88
 const voices=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang))
 u.voice=voices.find(v=>/natural|google|online/i.test(v.name))||voices[0]||null
 u.onstart=()=>{spot.textContent='朗读中，再点一次停止。'};u.onerror=()=>{spot.textContent='此设备暂不支持英文朗读。'};u.onend=()=>{spot.textContent=''}
 speaking=u;speechSynthesis.speak(u)
 }catch{spot.textContent='请使用带英文语音的浏览器。'}
}
function plan(x,advice=''){
 const prompt='请为「'+x.name+'」设计一页可投屏的英语活动。具体目标是'+x.rule+' 参考例题 '+x.q+' 结合本班专业设计新情境。'+(lens?'融入课程思政，围绕「'+x.lens+'」引导学生思考：'+x.challenge:' 在教师备注里提供可选的思政追问：'+x.challenge)+' 学生页用简短英文，教师备注写参考答案、错因与追问。'+advice
 if(bridge&&map?.isConnected)bridge.plan(x,prompt.slice(0,690))
 else teacherAPI?.plan(x,prompt.slice(0,690))
}



let paintSeq=0;function engine(){const id=++paintSeq
 return '<svg viewBox="0 0 100 100" aria-hidden="true" class="engine"><defs><linearGradient id="paint" x2=".15" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#9cd7d9"/></linearGradient><linearGradient id="visor" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#194559"/><stop offset="1" stop-color="#0c2836"/></linearGradient></defs><ellipse cx="48" cy="92" rx="34" ry="5" fill="#133b48" opacity=".18"/><g class="bob"><rect x="19" y="55" width="60" height="34" rx="16" fill="#176861"/><path fill="#e3f9ff" d="M29 69h41l-5 18H32Z"/><path fill="#ffa858" d="M39 70h20L53 79l6 13H42l5-13Z"/><rect x="10" y="23" width="78" height="52" rx="24" fill="url(#paint)" stroke="#387177" stroke-width="1.6"/><path d="M13 57Q48 76 85 57" stroke="#f17c40" stroke-width="4" fill="none"/><rect x="16" y="31" width="66" height="32" rx="16" fill="url(#visor)"/><path d="M23 42q1-6 13-6" fill="none" stroke="white" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><g class="blink"><rect x="32" y="39" width="6.5" height="13" rx="3" fill="#7bf6e2"/><rect x="59" y="39" width="6.5" height="13" rx="3" fill="#7bf6e2"/></g><path d="M44 52q5 6 10 0" stroke="#f7ffec" stroke-width="2.7" stroke-linecap="round" fill="none"/><path d="M12 19Q47-7 87 17L76 30Q47 23 22 31Z" fill="#135a61" stroke="#b6ece7" stroke-width="2"/><path d="M22 26Q48 19 76 26L79 31Q46 26 22 33Z" fill="#082e40"/><path d="M18 24Q49 16 80 24" stroke="#ffc681" fill="none" stroke-width="3"/><circle cx="49" cy="16" r="7" fill="#ffcf72"/><path d="M44 15l5 5 5-5" stroke="#1c675f" stroke-width="2" fill="none"/><ellipse cx="17" cy="79" rx="9" ry="11" fill="url(#paint)"/><g class="wave"><path d="M76 82Q87 82 89 69" stroke="#21635e" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M82 71q-4-10-1-12q3-2 5 4l-1-10q3-6 5 1l2 6 2-7q5-2 4 5l-1 11q-7 9-15 2Z" fill="url(#paint)" stroke="#418286"/></g></g></svg>'.replaceAll('paint','paint'+id).replaceAll('visor','visor'+id)
}
function identity(){
 if(teacher)return teacherAPI?.token()||''
 try{
  const a=JSON.parse(localStorage.getItem('july.course.identity.v1')||'null')
  if(a?.expiresAt>Date.now()&&/^[a-f0-9]{64}$/.test(a.token))return a.token
  const k='july.archive.student-session.v1',s=sessionStorage.getItem(k)||localStorage.getItem(k)
  if(s)return s
  const key='july.archive.access-request.v1',b=JSON.parse(sessionStorage.getItem(key)||localStorage.getItem(key)||'null')
  if(b?.practiceExpiresAt>Date.now())return b.practiceToken||''
 }catch{}
 return ''
}
function liveProfile(){return choice||profile||'july'}
const label=()=>teacher?'启程 · AI 伴教':people[liveProfile()]+' · AI 伴学'
function face(){
 return '<span class="portrait">'+(teacher?engine():'<span class="initial87" aria-hidden="true">'+people[liveProfile()][0]+'</span><img fetchpriority="high" src="'+base+'teachers/'+liveProfile()+'.webp" alt=""><span class="gesture">👋</span>')+'<span class="spark">✦</span></span>'
}
function renderDock(){
 dock.innerHTML=btn('talk',face()+'<span class="dname">'+(teacher?'问启程':'问 '+people[liveProfile()])+'</span>','meet','aria-label="'+label()+'，打开 DeepSeek 对话"')+(teacher?'':btn('atlas','图谱','atlasKey','aria-label="知识与思政图谱"'))
 animate('wave')
}
let timer
function animate(act){
 if(!chatRoot)return
 clearTimeout(timer)
 chatRoot.dataset.move=act
 for(const g of chatRoot.querySelectorAll('.gesture'))g.textContent=({wave:'👋',think:'💭',point:'☝️',cheer:'👏',read:'📖'})[act]||'👋'
 timer=setTimeout(()=>{if(act!=='think'||!opened||!thread?.pending)chatRoot.dataset.move='idle'},2800)
}
function resetAccount(){
 const token=identity()
 if(lastToken===token)return
 lastToken=token;profile='';choice='';seq++;threadMap.clear();checked.clear()
 if(!teacher){chosen=false;p=bank[7];lens=false}
 thread=null;activeContext=null;Q('#chat87').replaceChildren()
 if(opened)closeTalk()
 if(sheetOpen)closeSheet()
 if(!teacher&&token)request({op:'identity'},token).then(res=>{
   if(lastToken===token&&people[res.profile]){profile=res.profile;renderDock();if(opened&&!choice&&!thread?.pending)talk()}
 }).catch(()=>{})
 renderDock()
}
async function request(payload,token){
 const ac=new AbortController(),t=setTimeout(()=>ac.abort(),45000)
 try{
 const r=await fetch(backend,{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(teacher?{action:'englishStudio',...payload,op:'ask87',token}:{action:'englishCompanion',...payload,studentToken:token})})
 const data=await r.json()
 if(!r.ok||!data.ok||!data.payload)throw Error(r.status===401?'请重新登录后再提问。':r.status===429?'提问较频繁，请稍后再试。':r.status===400?'请确认当前班级或提问内容。':'暂未收到完整回复，请重试。')
 return data.payload
 }finally{clearTimeout(t)}
}
let thread,activeContext
function context(explicit=false){
 const a=teacher?teacherAPI.read():{}
 const related=explicit||(!teacher&&chosen)||(teacher&&a.onMap&&!older)||(teacher&&chosen&&p.t===a.t&&a.l===p.lesson)
 const node=related?p:null,tag=related&&lens
 const title=[a.c,node?'第 '+node.lesson+' 课 · '+node.name+(tag?' · '+node.lens:''):a.l>0?'第 '+a.l+' 课':'公共英语'].filter(Boolean).join('　')
 return {...a,title,node,tag,key:[a.c,a.l&& !node?a.l:'',node?.i??'',tag,teacher?'coach':liveProfile()].join('|')}
}
const Q=s=>chatRoot.querySelector(s)
function closeTalk(){
 opened=false;Q('#chat87').hidden=true;dock.hidden=false;animate('idle')
}
function talk(explicit=false){
 resetAccount()
 const ctx=context(explicit)
 activeContext=ctx
 const panel=Q('#chat87')
 opened=true;panel.hidden=false;dock.hidden=true
 if(!threadMap.has(ctx.key))threadMap.set(ctx.key,{items:[],draft:''})
 thread=threadMap.get(ctx.key)
 const prompts=teacher?['给我一个导入','设计分层练习','怎么融入思政？']:['用简单的话讲','举个铁路例子','陪我练一句']
 const swap=teacher?'':'<select aria-label="切换 AI 老师" id="person87">'+Object.keys(people).map(k=>'<option value="'+k+'" '+(k===liveProfile()?'selected':'')+'>'+people[k]+(k===profile?' · 任课老师':'')+'</option>').join('')+'</select>'
 panel.innerHTML='<div class="head"><div class="who">'+face()+'<div><h3>'+label()+'</h3><small>DeepSeek　·　'+(teacher?'公共英语教学助手':'AI 回复，非教师本人')+'</small></div></div>'+btn('close','×','x','aria-label="关闭对话"')+'</div><div class="row ctx"><b>'+esc(ctx.title)+'</b>'+swap+'</div>'+
 '<div id="log87" aria-live="polite"></div><div class="compose"><div class="tips">'+prompts.map((s,i)=>btn('tip:'+i,s)).join('')+'</div><form><textarea rows="2" maxlength="500" placeholder="'+(teacher?'想怎么教这节课？可以连续追问。':'哪一句没听懂？中英文都可以问。')+'" aria-label="向 DeepSeek 提问"></textarea><div class="promptBar">'+btn('clear','清空','inline')+(teacher?'':btn('atlas','打开图谱','inline'))+'<button type="submit" class="solid">发送 ↑</button></div></form><small>仅在本页保留对话。请勿输入姓名、学号或联系方式。</small></div>'
 if(!teacher)Q('#person87').onchange=e=>{choice=e.target.value;renderDock();talk(!!ctx.node)}
 const field=Q('textarea')
 field.value=thread.draft;field.oninput=()=>thread.draft=field.value
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit()}}
 Q('form').onsubmit=e=>{e.preventDefault();submit()}
 renderLog();animate(thread.pending?'think':'wave')
 if(innerWidth>=720)field.focus()
}
function renderLog(){
 const log=Q('#log87'),ctx=activeContext
 if(!log||!opened)return
 const input=Q('textarea'),busy=!!thread.pending
 Q('button[type=submit]').disabled=busy||!lastToken
 for(const b of chatRoot.querySelectorAll('.tips button'))b.disabled=busy||!lastToken
 input.disabled=busy||!lastToken
 log.innerHTML=thread.items.map((m,i)=>'<div class="q">'+esc(m.q)+'</div><div class="a"><p>'+esc(m.answer)+'</p><blockquote>'+esc(m.example)+'</blockquote><small>'+(teacher?'试一试 · 课堂任务':'轮到你了')+'</small><p>'+esc(m.try)+'</p>'+(teacher&&ctx.node?btn('use:'+i,'带入备课室 →','inline'):'')+'</div>').join('')+
 (busy?'<div class="q">'+esc(thread.pending)+'</div><div class="thinking">正在想一个合适的例子<span> · · ·</span></div>':'')+
 (!busy&&!thread.items.length?'<div class="hello">'+face()+'<h3>'+(teacher?'这节课，想从哪里入手？':'今天想练哪一句英语？')+'</h3><p>'+(ctx.node?'可以问我「'+esc(ctx.node.name)+'」'+(ctx.tag?'怎样用在真实情境里。':'，也可以接着追问。'):teacher?'我能帮你拆解难点、设计活动、准备英文例句。':'我能陪你练对话、讲语法，或一起读懂一段话。')+'</p></div>':'')+
 (thread.error?'<p class="err">'+esc(thread.error)+'</p>':'')+
 (!lastToken?'<div class="a">请先用自己的班级和姓名连接英语平台，再回来提问。<br><a href="'+base+'archive/">进入英语学习档案 →</a></div>':'')
 log.scrollTop=log.scrollHeight
}
async function submit(){
 const a=thread,ctx=activeContext,field=Q('textarea'),token=identity()
 if(!token||lastToken!==token){resetAccount();return}
 if(a.pending)return
 const q=field.value.trim();if(!q){field.focus();return}
 const history=a.items.slice(-5).map(m=>({q:m.q,a:m.answer+' '+m.example+' '+m.try}))
 a.pending=q;a.error='';a.draft='';field.value='';renderLog();animate('think')
 try{
  const r=await request({op:'ask',point:ctx.node?.i,lens:ctx.tag,c:ctx.c,l:ctx.l,method:ctx.method,profile:teacher?undefined:liveProfile(),history,q},token)
  if(!r.answer||!r.example||!r.try)throw Error('回复不完整，请再试一次。')
  a.items.push({q,...r});if(a.items.length>12)a.items.shift()
 }catch(e){a.draft=q;a.error=/[\u4e00-\u9fff]/.test(e.message)?e.message:'网络暂时不可用，问题已保留，稍后再试。'}
 finally{
  a.pending=''
  if(identity()!==token)resetAccount()
  else if(a===thread&&opened){Q('textarea').value=a.draft;renderLog();animate(a.error?'read':'point')}
  else if(!opened)animate('cheer')
 }
}
function closeSheet(){
 observer87?.disconnect();sheetOpen=false;Q('#sheet87').hidden=true;Q('#sheet87').innerHTML='';map=null
}
function studentMap(){
 if(teacher)return
 if(opened)closeTalk()
 const sheet=Q('#sheet87');sheet.hidden=false;sheetOpen=true
 sheet.innerHTML='<div class="sheetInner"><div class="row"><h3>英启未来　/　自主练习</h3>'+btn('leave','×','x','aria-label="关闭图谱"')+'</div><div id="mount87"></div></div>'
 attach(Q('#mount87'),null);chosen=true;animate('read')
}
function install(api){
 if(chatRoot)return
 teacherAPI=api
 const host=document.createElement('div');host.id='rail-companion87';document.body.append(host)
 chatRoot=start(host);chatRoot.classList.add('overlay87');chatRoot.innerHTML='<section id="sheet87" hidden></section><div id="dock87"></div><section id="chat87" aria-label="DeepSeek 英语助手" hidden></section>'
 dock=Q('#dock87')
 chatRoot.classList.toggle('isStudent',!teacher)
 let drag=null,justMoved=false
 const place=(x,y)=>{
  const w=dock.offsetWidth,h=dock.offsetHeight
  Object.assign(dock.style,{left:Math.max(4,Math.min(innerWidth-w-4,x))+'px',top:Math.max(4,Math.min(innerHeight-h-4,y))+'px',bottom:'auto',right:'auto'})
 }
 dock.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||!e.target.closest('.meet'))return
  const r=dock.getBoundingClientRect()
  justMoved=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top}
 })
 dock.addEventListener('dragstart',e=>e.preventDefault())
 window.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId||!e.buttons)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!justMoved&&Math.hypot(dx,dy)<7)return
  if(!justMoved&&dock.isConnected)try{dock.setPointerCapture(e.pointerId)}catch{}
  justMoved=true;place(drag.left+dx,drag.top+dy)
 })
 const finishDrag=e=>{if(drag?.id===e.pointerId){drag=null;setTimeout(()=>{justMoved=false},300)}}
 window.addEventListener('pointerup',finishDrag);window.addEventListener('pointercancel',finishDrag)
 dock.addEventListener('click',e=>{if(justMoved){justMoved=false;e.stopPropagation();e.preventDefault()}},true)
 addEventListener('resize',()=>{if(!drag)dock.removeAttribute('style')})
 chatRoot.addEventListener('click',e=>{
 const b=e.target.closest('[data-at]');if(!b)return
 const [a,v]=b.dataset.at.split(':')
 if(a==='talk')talk()
 if(a==='close')closeTalk()
 if(a==='leave')closeSheet()
 if(a==='atlas')studentMap()
 if(a==='tip'){
 const prompts=teacher?['围绕当前学习内容设计一个两分钟的课堂导入，给出师生英文对话。','请用同一知识点设计基础练习与提高练习，各附答案和讲解。','怎样自然融入课程思政？给一个需要作选择的铁路情境和英文提问。']:['用简单的话解释一下，再给我一个常见错误。','请用一个铁路场景举例，并告诉我怎么说。','请用英语扮演一个访客和我对话。每次只问一句，等我回答再纠错。']
 if(Q('textarea').value.trim()&&!confirm('用快捷提问替换尚未发送的内容？'))return
 Q('textarea').value=prompts[+v];submit()
 }
 if(a==='clear'&&!thread.pending){threadMap.delete(activeContext.key);talk(!!activeContext.node)}
 if(a==='use'){
 const r=thread.items[+v],x=activeContext.node
 if(!x||teacherAPI.read().c!==activeContext.c)return
 closeTalk();plan(x,' 参考本轮建议：'+r.answer+' '+r.example+' '+r.try)
 }
 })
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(opened)closeTalk();else if(sheetOpen)closeSheet()}})
 addEventListener('storage',resetAccount);resetAccount()
 setInterval(()=>{
 if(document.hidden)return
 resetAccount()
 if(teacher){
  const a=api.read()
  host.hidden=!document.body.classList.contains('desk-ready')||a.hide
  if(opened&&!host.hidden&&context().key!==activeContext.key)talk()
 }
 },850)
 if(!teacher&&new URLSearchParams(location.search).get('view')==='atlas')studentMap()
}
if(teacher)window.yqAtlas={install,attach}
else install(null)
})()
