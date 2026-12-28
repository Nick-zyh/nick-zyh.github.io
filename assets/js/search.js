(function () {
	var INDEX = [
		{ title: "中医体质测试", type: "功能", url: "tizhi.html", kw: "体质 测试 九种 平和 气虚 阳虚 阴虚 痰湿 湿热 血瘀 气郁 特禀 调理", desc: "36 道题，了解您的体质倾向与调理方向" },
		{ title: "AI 智能问诊", type: "功能", url: "https://docs.google.com/forms/d/e/1FAIpQLSd2BiUrU1f3hgsg5mBQ8t5VlSSggniOidL--pR0ziH0aRsrKA/viewform", kw: "问诊 辨证 症状 咨询 舌苔 睡眠 胃口", desc: "填写症状问卷，AI 辨证分析后联系您给出建议" },
		{ title: "上古天真论（黄帝内经 · 素问）", type: "古籍", url: "guji.html", kw: "黄帝内经 素问 上古天真论 养生 治未病 法于阴阳 食饮有节 起居有常 百岁", desc: "原文节选与白话解读：古人为何能度百岁乃去" },
		{ title: "四气调神大论 · 冬藏（黄帝内经 · 素问）", type: "古籍", url: "guji.html#dongcang", kw: "冬至 冬藏 四气调神大论 黄帝内经 素问 早卧晚起 闭藏 冬季养生 养藏", desc: "冬三月，此谓闭藏：顺应冬气的养藏之道" },
		{ title: "九九消寒图", type: "养生", url: "xiaohan.html", kw: "九九消寒 数九 冬至 消寒图 梅花 一九二九不出手 冬季养生 冬藏", desc: "冬至起数九八十一天，一天染一瓣梅，每日自动点亮" },
		{ title: "每日一方 · 时令养生", type: "养生", url: "meiri.html", kw: "每日一方 经方 伤寒论 金匮要略 时令养生 养生菜 冬令 食疗 菜谱", desc: "左边每天一则经方原文与白话，右边每天一道冬令养生菜" },
		{ title: "人参", type: "药材", url: "yaocai.html#herb-renshen", kw: "人参 补气 元气 大补元气 疲劳 脾肺", desc: "甘、微苦，微温；大补元气，补脾益肺" },
		{ title: "黄芪", type: "药材", url: "yaocai.html#herb-huangqi", kw: "黄芪 补气 固表 止汗 出汗 利水", desc: "甘，微温；补气升阳，固表止汗" },
		{ title: "当归", type: "药材", url: "yaocai.html#herb-danggui", kw: "当归 补血 活血 调经 月经 润肠", desc: "甘、辛，温；补血活血，调经止痛" },
		{ title: "枸杞子", type: "药材", url: "yaocai.html#herb-gouqi", kw: "枸杞 枸杞子 明目 肝肾 眼睛 滋补", desc: "甘，平；滋补肝肾，益精明目" },
		{ title: "茯苓", type: "药材", url: "yaocai.html#herb-fuling", kw: "茯苓 祛湿 利水 健脾 宁心 失眠", desc: "甘、淡，平；利水渗湿，健脾宁心" },
		{ title: "甘草", type: "药材", url: "yaocai.html#herb-gancao", kw: "甘草 调和 解毒 止咳 补脾", desc: "甘，平；补脾益气，清热解毒，调和诸药" },
		{ title: "桂枝汤", type: "经方", url: "guji.html#fang-guizhi", kw: "桂枝汤 伤寒论 经方 调和营卫 感冒 发热 汗出", desc: "群方之冠：解肌发表，调和营卫" },
		{ title: "麻黄汤", type: "经方", url: "guji.html#fang-mahuang", kw: "麻黄汤 伤寒论 经方 无汗而喘 太阳伤寒 表实 发汗解表 宣肺平喘", desc: "辛温发汗峻剂：发汗解表，宣肺平喘" },
		{ title: "小柴胡汤", type: "经方", url: "guji.html#fang-chaihu", kw: "小柴胡汤 伤寒论 经方 往来寒热 少阳 半表半里 和解 但见一证便是", desc: "和解少阳：寒热往来小柴胡" },
		{ title: "足三里", type: "针灸", url: "guji.html#xue-zusanli", kw: "足三里 穴位 针灸 艾灸 健脾 保健 按摩", desc: "强壮保健要穴：健脾和胃，扶正培元" },
		{ title: "决脉精要", type: "古籍", url: "guji.html#book-juemai", kw: "决脉精要 脉学 脉诊 影印 全书", desc: "脉学专著影印本，全一册 26 页，站内翻阅" },
		{ title: "延寿神方", type: "古籍", url: "guji.html#book-yanshou", kw: "延寿神方 养生 方书 影印 全书 长寿", desc: "养生方书影印本，两册 256 页，站内翻阅" },
		{ title: "四大经典", type: "古籍", url: "guji.html#sijing", kw: "四大经典 黄帝内经 难经 神农本草经 伤寒杂病论", desc: "中医理论体系的四大源头" },
		{ title: "民间养生", type: "养生", url: "guji.html#minjian", kw: "民间养生 食疗 生姜红枣茶 山药粥 食养", desc: "民间日常食养之法（仅供文化了解）" },
		{ title: "流失海外 · 影印回归", type: "古籍", url: "guji.html#yingyin", kw: "影印回归 孤本 古本 内阁文库 敦煌 康平本 金匮玉函经 医心方 仲景全书 太素 巢氏诸病源候论 针灸甲乙经 脉经 真本千金方 本草和名 康赖本草 延庆本医心方 重广补注素问 新刊灵枢 千金翼方 证类本草 流失海外", desc: "书柜第六层：国内散佚、存世海外的古本孤本影印" },
		{ title: "医心方", type: "古籍", url: "guji.html#book-yixin", kw: "医心方 丹波康赖 半井家本 安政影刻 影印 隋唐医籍", desc: "984年丹波康赖辑隋唐以前医籍204种，安政影刻本1564页四册影印" },
		{ title: "黄帝内经太素", type: "古籍", url: "guji.html#book-taisu", kw: "太素 杨上善 黄帝内经 分类编注 古影抄本 京都大学 丹波赖基 影印", desc: "杨上善分类编注内经，京都大学藏古影抄本787页两册影印" },
		{ title: "巢氏诸病源候论", type: "古籍", url: "guji.html#book-chaoshi", kw: "巢氏 诸病源候论 巢元方 病源 影宋 内阁文库 金泽文库 影印", desc: "隋巢元方病源学专著，内阁文库影宋抄本496页两册影印" },
		{ title: "本草和名·康赖本草", type: "古籍", url: "guji.html#book-bencao-hemin", kw: "本草和名 康赖本草 深根辅仁 丹波康赖 和名 京都大学 影印", desc: "日本早期本草名物二种，京都大学藏本67页与64页影印合架" },
		{ title: "延庆本医心方卷八残钞", type: "古籍", url: "guji.html#book-yanqing-yixin", kw: "延庆本 医心方 丹波康赖 残钞 京都大学 富士川文库 影印", desc: "医心方古抄本系统延庆本卷八残钞，京都大学富士川文库藏15页影印" },
		{ title: "重广补注黄帝内经素问", type: "古籍", url: "guji.html#book-suwen-yingyin", kw: "素问 黄帝内经 重广补注 王冰 林亿 内阁文库 明刊 影印", desc: "内经素问明刊本，内阁文库藏五册417页影印" },
		{ title: "新刊黄帝内经灵枢", type: "古籍", url: "guji.html#book-lingshu-yingyin", kw: "灵枢 黄帝内经 针经 经络 腧穴 内阁文库 明刊 影印", desc: "内经灵枢明刊本，内阁文库藏四册216页影印" },
		{ title: "千金翼方", type: "古籍", url: "guji.html#book-qianjin-yifang", kw: "千金翼方 孙思邈 千金方 内阁文库 影印 本草 针灸", desc: "孙思邈晚年著作，内阁文库藏二十四册1162页影印" },
		{ title: "证类本草", type: "古籍", url: "guji.html#book-zhenglei-bencao", kw: "证类本草 唐慎微 曹孝忠 政和本草 京都大学 成化刊 影印", desc: "宋代官修本草集大成，京都大学藏明成化刊本1218页影印" },
		{ title: "真本千金方卷一", type: "古籍", url: "guji.html#book-zhenben-qianjin", kw: "真本千金方 千金要方 孙思邈 宋校本 京都大学 富士川文库 影印", desc: "日本传真本系统仅存卷一，京都大学富士川文库藏天保三年跋刊本61页影印" },
		{ title: "脉经", type: "古籍", url: "guji.html#book-maijing", kw: "脉经 王叔和 林亿 脉学 寸口 二十四脉 活字本 京都大学 影印", desc: "现存最早脉学专著，京都大学藏万历三年活字本209页影印" },
		{ title: "针灸甲乙经", type: "古籍", url: "guji.html#book-zhenjiu-jiayi", kw: "针灸甲乙经 皇甫谧 腧穴 和刻本 京都大学 富士川文库 影印", desc: "针灸学开山之作，京都大学富士川文库和刻全卷本310页影印" },
		{ title: "仲景全书", type: "古籍", url: "guji.html#book-zhongjing-quanshu", kw: "仲景全书 赵开美 宋本 伤寒论 金匮要略 内阁文库 影印 张仲景", desc: "明赵开美汇刻仲景书，内阁文库藏本十册 635 页影印，站内翻阅" },
		{ title: "敦煌医书合辑", type: "古籍", url: "guji.html#book-dunhuang-heji", kw: "敦煌 伤寒论辨脉法 S.202 食疗本草 新修本草 灸法图 灵枢残卷 斯坦因 伯希和", desc: "藏经洞医学写本八件影印合辑，英法国家图书馆藏" },
		{ title: "敦煌医书合辑·第二辑", type: "古籍", url: "guji.html#book-dunhuang-heji-2", kw: "敦煌 医书合辑 第二辑 五藏论 平脉略例 备急单验药方 脉书 S.5614 S.1468 斯坦因 影印", desc: "英藏敦煌医药写卷十二件影印合辑，英国国家图书馆藏" },
		{ title: "敦煌医书合辑·第三辑", type: "古籍", url: "guji.html#book-dunhuang-heji-3", kw: "敦煌 医书合辑 第三辑 唐人选方 玄感脉经 删繁方 辟谷 治病药名 伯希和 斯坦因 影印", desc: "英法敦煌医药写卷三十八件影印合辑，英法国家图书馆藏" },
		{ title: "阴阳", type: "理论", url: "index.html", kw: "阴阳 阴阳平衡 对立统一", desc: "首页理论卡片：万物负阴而抱阳" },
		{ title: "五行相生相克", type: "理论", url: "index.html", kw: "五行 木火土金水 相生 相克", desc: "首页理论卡片：五脏与五行的对应" },
		{ title: "虚则补 · 实则泄", type: "理论", url: "index.html", kw: "虚 实 补 泄 治则 治法", desc: "首页理论卡片：基本治疗原则" },
		{ title: "寒者热之 · 热者寒之", type: "理论", url: "index.html", kw: "寒 热 温 凉 四气 治则", desc: "首页理论卡片：按寒热性质选药" }
	];
	function run(q) {
		var box = document.getElementById("search-results");
		q = (q || "").trim();
		if (!q) { box.innerHTML = ""; return; }
		var hits = INDEX.filter(function (e) {
			return (e.title + " " + e.kw + " " + e.desc).indexOf(q) !== -1;
		});
		if (!hits.length) {
			box.innerHTML = "<p>没有找到与「" + q + "」相关的内容，换个关键词试试。</p>";
			return;
		}
		var html = "<p>找到 " + hits.length + " 条结果：</p>";
		hits.forEach(function (e) {
			html += '<div class="classic" style="margin-bottom:.8em;"><strong>[' + e.type + '] <a href="' + e.url + '">' + e.title + "</a></strong><br />" + e.desc + "</div>";
		});
		box.innerHTML = html;
	}
	document.getElementById("search-form").addEventListener("submit", function (ev) {
		ev.preventDefault();
		run(document.getElementById("search-input").value);
	});
})();
