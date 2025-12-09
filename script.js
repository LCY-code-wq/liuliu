// 党史学习软件 JavaScript

// 全局变量
let currentQuestionIndex = 0;
let userAnswers = [];
let testStarted = false;

// 党史题库（100道题）
const questions = [
    // 选择题
    {
        id: 1,
        type: "选择题",
        question: "中国共产党成立于哪一年？",
        options: {
            A: "1919年",
            B: "1921年",
            C: "1923年",
            D: "1949年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 2,
        type: "选择题",
        question: "中国共产党第一次全国代表大会在哪个城市召开？",
        options: {
            A: "北京",
            B: "上海",
            C: "广州",
            D: "武汉"
        },
        answer: "B",
        score: 1
    },
    {
        id: 3,
        type: "选择题",
        question: "中国共产党的创始人之一，被称为'南陈北李'中的'南陈'指的是？",
        options: {
            A: "陈独秀",
            B: "陈毅",
            C: "陈赓",
            D: "陈潭秋"
        },
        answer: "A",
        score: 1
    },
    {
        id: 4,
        type: "选择题",
        question: "中国共产党党旗党徽的图案是什么？",
        options: {
            A: "镰刀和斧头",
            B: "镰刀和锤头",
            C: "镰刀和锄头",
            D: "镰刀和犁头"
        },
        answer: "B",
        score: 1
    },
    {
        id: 5,
        type: "选择题",
        question: "中国共产党的根本宗旨是什么？",
        options: {
            A: "全心全意为人民服务",
            B: "实现共产主义",
            C: "领导人民进行革命",
            D: "发展生产力"
        },
        answer: "A",
        score: 1
    },
    {
        id: 6,
        type: "选择题",
        question: "五四运动爆发于哪一年？",
        options: {
            A: "1918年",
            B: "1919年",
            C: "1920年",
            D: "1921年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 7,
        type: "选择题",
        question: "南昌起义发生在哪一年？",
        options: {
            A: "1926年",
            B: "1927年",
            C: "1928年",
            D: "1929年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 8,
        type: "选择题",
        question: "秋收起义的主要领导人是谁？",
        options: {
            A: "周恩来",
            B: "朱德",
            C: "毛泽东",
            D: "刘少奇"
        },
        answer: "C",
        score: 1
    },
    {
        id: 9,
        type: "选择题",
        question: "中国共产党在农村建立的第一个革命根据地是？",
        options: {
            A: "井冈山革命根据地",
            B: "中央革命根据地",
            C: "陕北革命根据地",
            D: "大别山革命根据地"
        },
        answer: "A",
        score: 1
    },
    {
        id: 10,
        type: "选择题",
        question: "红军长征开始于哪一年？",
        options: {
            A: "1933年",
            B: "1934年",
            C: "1935年",
            D: "1936年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 11,
        type: "选择题",
        question: "遵义会议召开于哪一年？",
        options: {
            A: "1934年",
            B: "1935年",
            C: "1936年",
            D: "1937年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 12,
        type: "选择题",
        question: "西安事变发生在哪一年？",
        options: {
            A: "1935年",
            B: "1936年",
            C: "1937年",
            D: "1938年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 13,
        type: "选择题",
        question: "抗日战争全面爆发的标志是什么？",
        options: {
            A: "九一八事变",
            B: "一二八事变",
            C: "七七事变",
            D: "八一三事变"
        },
        answer: "C",
        score: 1
    },
    {
        id: 14,
        type: "选择题",
        question: "中国共产党领导的第一个敌后抗日根据地是？",
        options: {
            A: "晋察冀抗日根据地",
            B: "晋绥抗日根据地",
            C: "晋冀鲁豫抗日根据地",
            D: "山东抗日根据地"
        },
        answer: "A",
        score: 1
    },
    {
        id: 15,
        type: "选择题",
        question: "解放战争开始于哪一年？",
        options: {
            A: "1945年",
            B: "1946年",
            C: "1947年",
            D: "1948年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 16,
        type: "选择题",
        question: "三大战役中最先开始的是？",
        options: {
            A: "辽沈战役",
            B: "淮海战役",
            C: "平津战役",
            D: "渡江战役"
        },
        answer: "A",
        score: 1
    },
    {
        id: 17,
        type: "选择题",
        question: "中华人民共和国成立于哪一年？",
        options: {
            A: "1948年",
            B: "1949年",
            C: "1950年",
            D: "1951年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 18,
        type: "选择题",
        question: "中国人民志愿军入朝作战开始于哪一年？",
        options: {
            A: "1950年",
            B: "1951年",
            C: "1952年",
            D: "1953年"
        },
        answer: "A",
        score: 1
    },
    {
        id: 19,
        type: "选择题",
        question: "第一个五年计划开始于哪一年？",
        options: {
            A: "1952年",
            B: "1953年",
            C: "1954年",
            D: "1955年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 20,
        type: "选择题",
        question: "中国共产党第八次全国代表大会召开于哪一年？",
        options: {
            A: "1954年",
            B: "1955年",
            C: "1956年",
            D: "1957年"
        },
        answer: "C",
        score: 1
    },
    {
        id: 21,
        type: "选择题",
        question: "我国第一颗原子弹爆炸成功是在哪一年？",
        options: {
            A: "1964年",
            B: "1965年",
            C: "1966年",
            D: "1967年"
        },
        answer: "A",
        score: 1
    },
    {
        id: 22,
        type: "选择题",
        question: "我国第一颗人造卫星发射成功是在哪一年？",
        options: {
            A: "1968年",
            B: "1969年",
            C: "1970年",
            D: "1971年"
        },
        answer: "C",
        score: 1
    },
    {
        id: 23,
        type: "选择题",
        question: "中国共产党第十一届三中全会召开于哪一年？",
        options: {
            A: "1977年",
            B: "1978年",
            C: "1979年",
            D: "1980年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 24,
        type: "选择题",
        question: "改革开放的总设计师是谁？",
        options: {
            A: "毛泽东",
            B: "周恩来",
            C: "邓小平",
            D: "江泽民"
        },
        answer: "C",
        score: 1
    },
    {
        id: 25,
        type: "选择题",
        question: "我国第一个经济特区是？",
        options: {
            A: "深圳",
            B: "珠海",
            C: "厦门",
            D: "汕头"
        },
        answer: "A",
        score: 1
    },
    {
        id: 26,
        type: "选择题",
        question: "香港回归祖国是在哪一年？",
        options: {
            A: "1996年",
            B: "1997年",
            C: "1998年",
            D: "1999年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 27,
        type: "选择题",
        question: "澳门回归祖国是在哪一年？",
        options: {
            A: "1997年",
            B: "1998年",
            C: "1999年",
            D: "2000年"
        },
        answer: "C",
        score: 1
    },
    {
        id: 28,
        type: "选择题",
        question: "中国加入世界贸易组织（WTO）是在哪一年？",
        options: {
            A: "2000年",
            B: "2001年",
            C: "2002年",
            D: "2003年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 29,
        type: "选择题",
        question: "中国共产党第十六次全国代表大会确立了什么重要思想为党的指导思想？",
        options: {
            A: "毛泽东思想",
            B: "邓小平理论",
            C: "三个代表重要思想",
            D: "科学发展观"
        },
        answer: "C",
        score: 1
    },
    {
        id: 30,
        type: "选择题",
        question: "北京奥运会举办于哪一年？",
        options: {
            A: "2006年",
            B: "2007年",
            C: "2008年",
            D: "2009年"
        },
        answer: "C",
        score: 1
    },
    {
        id: 31,
        type: "选择题",
        question: "中国共产党第十七次全国代表大会确立了什么重要思想为党的指导思想？",
        options: {
            A: "毛泽东思想",
            B: "邓小平理论",
            C: "三个代表重要思想",
            D: "科学发展观"
        },
        answer: "D",
        score: 1
    },
    {
        id: 32,
        type: "选择题",
        question: "中国共产党第十八次全国代表大会确立了什么重要思想为党的指导思想？",
        options: {
            A: "毛泽东思想",
            B: "邓小平理论",
            C: "三个代表重要思想",
            D: "科学发展观"
        },
        answer: "D",
        score: 1
    },
    {
        id: 33,
        type: "选择题",
        question: "中国共产党第十九次全国代表大会确立了什么重要思想为党的指导思想？",
        options: {
            A: "毛泽东思想",
            B: "邓小平理论",
            C: "习近平新时代中国特色社会主义思想",
            D: "科学发展观"
        },
        answer: "C",
        score: 1
    },
    {
        id: 34,
        type: "选择题",
        question: "中国特色社会主义进入新时代是在哪一年？",
        options: {
            A: "2012年",
            B: "2017年",
            C: "2020年",
            D: "2021年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 35,
        type: "选择题",
        question: "脱贫攻坚战取得全面胜利是在哪一年？",
        options: {
            A: "2019年",
            B: "2020年",
            C: "2021年",
            D: "2022年"
        },
        answer: "C",
        score: 1
    },
    {
        id: 36,
        type: "选择题",
        question: "中国共产党成立100周年是在哪一年？",
        options: {
            A: "2020年",
            B: "2021年",
            C: "2022年",
            D: "2023年"
        },
        answer: "B",
        score: 1
    },
    {
        id: 37,
        type: "选择题",
        question: "中国共产党的根本组织原则是什么？",
        options: {
            A: "民主集中制",
            B: "集体领导制",
            C: "个人负责制",
            D: "民主协商制"
        },
        answer: "A",
        score: 1
    },
    {
        id: 38,
        type: "选择题",
        question: "中国共产党的最高理想和最终目标是什么？",
        options: {
            A: "实现共同富裕",
            B: "建设社会主义现代化强国",
            C: "实现共产主义",
            D: "构建人类命运共同体"
        },
        answer: "C",
        score: 1
    },
    {
        id: 39,
        type: "选择题",
        question: "中国特色社会主义最本质的特征是什么？",
        options: {
            A: "中国共产党领导",
            B: "人民当家作主",
            C: "依法治国",
            D: "改革开放"
        },
        answer: "A",
        score: 1
    },
    {
        id: 40,
        type: "选择题",
        question: "中国特色社会主义制度的最大优势是什么？",
        options: {
            A: "人民当家作主",
            B: "中国共产党领导",
            C: "依法治国",
            D: "改革开放"
        },
        answer: "B",
        score: 1
    },
    // 填空题
    {
        id: 41,
        type: "填空题",
        question: "中国共产党的初心和使命是__________，__________。",
        answer: "为中国人民谋幸福，为中华民族谋复兴",
        score: 2
    },
    {
        id: 42,
        type: "填空题",
        question: "中国共产党的行动指南是马克思列宁主义、毛泽东思想、邓小平理论、'三个代表'重要思想、科学发展观、__________。",
        answer: "习近平新时代中国特色社会主义思想",
        score: 2
    },
    {
        id: 43,
        type: "填空题",
        question: "中国共产党党员必须履行__________义务，享有__________权利。",
        answer: "八项，八项",
        score: 2
    },
    {
        id: 44,
        type: "填空题",
        question: "中国共产党的党徽党旗是中国共产党的象征和标志。党的各级组织和每一个党员都要维护党徽党旗的尊严。要按照规定制作和使用党徽党旗。",
        answer: "中国共产党的党徽党旗",
        score: 2
    },
    {
        id: 45,
        type: "填空题",
        question: "中国共产党是中国工人阶级的先锋队，同时是__________和__________的先锋队，是中国特色社会主义事业的领导核心。",
        answer: "中国人民，中华民族",
        score: 2
    },
    {
        id: 46,
        type: "填空题",
        question: "党的最高领导机关，是__________和它所产生的中央委员会。",
        answer: "党的全国代表大会",
        score: 2
    },
    {
        id: 47,
        type: "填空题",
        question: "中国共产党在社会主义初级阶段的基本路线是：领导和团结全国各族人民，以经济建设为中心，坚持四项基本原则，坚持改革开放，自力更生，艰苦创业，为把我国建设成为富强民主文明和谐美丽的社会主义现代化强国而奋斗。",
        answer: "以经济建设为中心，坚持四项基本原则，坚持改革开放",
        score: 2
    },
    {
        id: 48,
        type: "填空题",
        question: "四项基本原则是坚持社会主义道路、坚持人民民主专政、坚持__________、坚持马克思列宁主义毛泽东思想。",
        answer: "中国共产党的领导",
        score: 2
    },
    {
        id: 49,
        type: "填空题",
        question: "中国共产党的根本宗旨是__________。",
        answer: "全心全意为人民服务",
        score: 2
    },
    {
        id: 50,
        type: "填空题",
        question: "中国共产党的根本组织原则是__________。",
        answer: "民主集中制",
        score: 2
    },
    {
        id: 51,
        type: "填空题",
        question: "党的思想路线是一切从实际出发，理论联系实际，__________，在实践中检验真理和发展真理。",
        answer: "实事求是",
        score: 2
    },
    {
        id: 52,
        type: "填空题",
        question: "党的群众路线是一切为了群众，一切依靠群众，从群众中来，__________。",
        answer: "到群众中去",
        score: 2
    },
    {
        id: 53,
        type: "填空题",
        question: "中国共产党在长期的革命斗争中形成了理论联系实际、__________、批评与自我批评三大优良作风。",
        answer: "密切联系群众",
        score: 2
    },
    {
        id: 54,
        type: "填空题",
        question: "中国特色社会主义的总任务是实现社会主义现代化和__________。",
        answer: "中华民族伟大复兴",
        score: 2
    },
    {
        id: 55,
        type: "填空题",
        question: "中国特色社会主义事业总体布局是'__________'、战略布局是'__________'。",
        answer: "五位一体，四个全面",
        score: 2
    },
    {
        id: 56,
        type: "填空题",
        question: "全面深化改革的总目标是完善和发展中国特色社会主义制度、推进国家治理体系和__________现代化。",
        answer: "治理能力",
        score: 2
    },
    {
        id: 57,
        type: "填空题",
        question: "全面推进依法治国的总目标是建设中国特色社会主义法治体系、建设__________国家。",
        answer: "社会主义法治",
        score: 2
    },
    {
        id: 58,
        type: "填空题",
        question: "全面从严治党的核心是加强党的领导，基础在全面，关键在严，要害在__________。",
        answer: "治",
        score: 2
    },
    {
        id: 59,
        type: "填空题",
        question: "中国特色社会主义进入新时代，我国社会主要矛盾已经转化为人民日益增长的美好生活需要和__________之间的矛盾。",
        answer: "不平衡不充分的发展",
        score: 2
    },
    {
        id: 60,
        type: "填空题",
        question: "决胜全面建成小康社会，开启全面建设社会主义现代化国家新征程的战略安排是'两个一百年'奋斗目标。第一个一百年，是到中国共产党成立100年时全面建成小康社会；第二个一百年，是到新中国成立100年时建成富强民主文明和谐美丽的社会主义现代化强国。",
        answer: "两个一百年",
        score: 2
    },
    {
        id: 61,
        type: "填空题",
        question: "从全面建成小康社会到基本实现现代化，再到全面建成社会主义现代化强国，是新时代中国特色社会主义发展的__________。",
        answer: "战略安排",
        score: 2
    },
    {
        id: 62,
        type: "填空题",
        question: "实现中华民族伟大复兴是近代以来中华民族最伟大的梦想。这个梦想，就是要实现国家富强、民族振兴、__________。",
        answer: "人民幸福",
        score: 2
    },
    {
        id: 63,
        type: "填空题",
        question: "中国梦的本质是国家富强、民族振兴、__________。",
        answer: "人民幸福",
        score: 2
    },
    {
        id: 64,
        type: "填空题",
        question: "坚持和发展中国特色社会主义，总任务是实现社会主义现代化和中华民族伟大复兴，在全面建成小康社会的基础上，分两步走在本世纪中叶建成富强民主文明和谐美丽的社会主义现代化强国。",
        answer: "分两步走",
        score: 2
    },
    {
        id: 65,
        type: "填空题",
        question: "党的十九大报告指出，要坚定实施科教兴国战略、人才强国战略、创新驱动发展战略、乡村振兴战略、区域协调发展战略、可持续发展战略、__________。",
        answer: "军民融合发展战略",
        score: 2
    },
    {
        id: 66,
        type: "填空题",
        question: "发展是解决我国一切问题的基础和关键，发展必须是科学发展，必须坚定不移贯彻创新、协调、绿色、开放、__________的发展理念。",
        answer: "共享",
        score: 2
    },
    {
        id: 67,
        type: "填空题",
        question: "创新是引领发展的__________。",
        answer: "第一动力",
        score: 2
    },
    {
        id: 68,
        type: "填空题",
        question: "协调是持续健康发展的__________。",
        answer: "内在要求",
        score: 2
    },
    {
        id: 69,
        type: "填空题",
        question: "绿色是永续发展的__________。",
        answer: "必要条件",
        score: 2
    },
    {
        id: 70,
        type: "填空题",
        question: "开放是国家繁荣发展的__________。",
        answer: "必由之路",
        score: 2
    },
    // 解答题
    {
        id: 71,
        type: "解答题",
        question: "简述中国共产党的性质。",
        answer: "中国共产党是中国工人阶级的先锋队，同时是中国人民和中华民族的先锋队，是中国特色社会主义事业的领导核心，代表中国先进生产力的发展要求，代表中国先进文化的前进方向，代表中国最广大人民的根本利益。党的最高理想和最终目标是实现共产主义。",
        score: 5
    },
    {
        id: 72,
        type: "解答题",
        question: "简述中国共产党的指导思想。",
        answer: "中国共产党以马克思列宁主义、毛泽东思想、邓小平理论、'三个代表'重要思想、科学发展观、习近平新时代中国特色社会主义思想作为自己的行动指南。",
        score: 5
    },
    {
        id: 73,
        type: "解答题",
        question: "简述中国共产党在社会主义初级阶段的基本路线。",
        answer: "领导和团结全国各族人民，以经济建设为中心，坚持四项基本原则，坚持改革开放，自力更生，艰苦创业，为把我国建设成为富强民主文明和谐美丽的社会主义现代化强国而奋斗。",
        score: 5
    },
    {
        id: 74,
        type: "解答题",
        question: "简述中国特色社会主义的'五位一体'总体布局。",
        answer: "中国特色社会主义事业总体布局是'五位一体'，即经济建设、政治建设、文化建设、社会建设、生态文明建设五位一体。",
        score: 5
    },
    {
        id: 75,
        type: "解答题",
        question: "简述中国特色社会主义的'四个全面'战略布局。",
        answer: "中国特色社会主义事业战略布局是'四个全面'，即全面建成小康社会、全面深化改革、全面依法治国、全面从严治党。",
        score: 5
    },
    {
        id: 76,
        type: "解答题",
        question: "简述中国共产党的三大优良作风。",
        answer: "理论联系实际、密切联系群众、批评与自我批评是中国共产党的三大优良作风。",
        score: 5
    },
    {
        id: 77,
        type: "解答题",
        question: "简述中国共产党的群众路线。",
        answer: "一切为了群众，一切依靠群众，从群众中来，到群众中去，把党的正确主张变为群众的自觉行动。",
        score: 5
    },
    {
        id: 78,
        type: "解答题",
        question: "简述中国共产党的思想路线。",
        answer: "一切从实际出发，理论联系实际，实事求是，在实践中检验真理和发展真理。",
        score: 5
    },
    {
        id: 79,
        type: "解答题",
        question: "简述中国共产党的根本组织原则。",
        answer: "民主集中制是中国共产党的根本组织原则和领导制度，是马克思主义政党区别于其他政党的重要标志。",
        score: 5
    },
    {
        id: 80,
        type: "解答题",
        question: "简述中国共产党的初心和使命。",
        answer: "为中国人民谋幸福，为中华民族谋复兴是中国共产党人的初心和使命，是激励一代代中国共产党人前赴后继、英勇奋斗的根本动力。",
        score: 5
    },
    {
        id: 81,
        type: "解答题",
        question: "简述习近平新时代中国特色社会主义思想的核心内容。",
        answer: "习近平新时代中国特色社会主义思想的核心内容是'八个明确'和'十四个坚持'。",
        score: 5
    },
    {
        id: 82,
        type: "解答题",
        question: "简述中国特色社会主义进入新时代的意义。",
        answer: "中国特色社会主义进入新时代，在中华人民共和国发展史上、中华民族发展史上具有重大意义，在世界社会主义发展史上、人类社会发展史上也具有重大意义。",
        score: 5
    },
    {
        id: 83,
        type: "解答题",
        question: "简述中国特色社会主义的本质特征。",
        answer: "中国共产党领导是中国特色社会主义最本质的特征，是中国特色社会主义制度的最大优势。",
        score: 5
    },
    {
        id: 84,
        type: "解答题",
        question: "简述中国特色社会主义制度的最大优势。",
        answer: "中国共产党领导是中国特色社会主义制度的最大优势。",
        score: 5
    },
    {
        id: 85,
        type: "解答题",
        question: "简述中国共产党的最高理想和最终目标。",
        answer: "中国共产党的最高理想和最终目标是实现共产主义。",
        score: 5
    },
    {
        id: 86,
        type: "解答题",
        question: "简述中国共产党的根本宗旨。",
        answer: "全心全意为人民服务是中国共产党的根本宗旨。",
        score: 5
    },
    {
        id: 87,
        type: "解答题",
        question: "简述中国共产党的奋斗目标。",
        answer: "人民对美好生活的向往就是我们的奋斗目标。",
        score: 5
    },
    {
        id: 88,
        type: "解答题",
        question: "简述中国共产党的历史使命。",
        answer: "实现中华民族伟大复兴是近代以来中华民族最伟大的梦想。中国共产党一经成立，就把实现共产主义作为党的最高理想和最终目标，义无反顾肩负起实现中华民族伟大复兴的历史使命。",
        score: 5
    },
    {
        id: 89,
        type: "解答题",
        question: "简述中国共产党的历史贡献。",
        answer: "中国共产党领导中国人民取得了新民主主义革命的胜利，建立了中华人民共和国；完成了社会主义革命，确立了社会主义基本制度；进行了改革开放新的伟大革命，开创、坚持、发展了中国特色社会主义。",
        score: 5
    },
    {
        id: 90,
        type: "解答题",
        question: "简述中国共产党的历史经验。",
        answer: "中国共产党在长期奋斗中积累了宝贵的历史经验，包括坚持党的领导、坚持人民至上、坚持理论创新、坚持独立自主、坚持中国道路、坚持胸怀天下、坚持开拓创新、坚持敢于斗争、坚持统一战线、坚持自我革命。",
        score: 5
    },
    {
        id: 91,
        type: "解答题",
        question: "简述中国共产党的组织体系。",
        answer: "中国共产党的组织体系包括中央组织、地方组织和基层组织。",
        score: 5
    },
    {
        id: 92,
        type: "解答题",
        question: "简述中国共产党的纪律。",
        answer: "中国共产党的纪律是党的各级组织和全体党员必须遵守的行为规则，是维护党的团结统一、完成党的任务的保证。",
        score: 5
    },
    {
        id: 93,
        type: "解答题",
        question: "简述中国共产党的党员条件。",
        answer: "年满十八岁的中国工人、农民、军人、知识分子和其他社会阶层的先进分子，承认党的纲领和章程，愿意参加党的一个组织并在其中积极工作、执行党的决议和按期交纳党费的，可以申请加入中国共产党。",
        score: 5
    },
    {
        id: 94,
        type: "解答题",
        question: "简述中国共产党的入党程序。",
        answer: "入党程序包括申请入党、确定入党积极分子、培养教育考察、确定发展对象、政治审查、短期集中培训、支部大会讨论、上级党委审批、预备党员教育考察、预备党员转正。",
        score: 5
    },
    {
        id: 95,
        type: "解答题",
        question: "简述中国共产党的党员义务。",
        answer: "党员必须履行下列义务：认真学习马克思列宁主义、毛泽东思想、邓小平理论、'三个代表'重要思想、科学发展观、习近平新时代中国特色社会主义思想，学习党的路线、方针、政策和决议，学习党的基本知识，学习科学、文化、法律和业务知识，努力提高为人民服务的本领。贯彻执行党的基本路线和各项方针、政策，带头参加改革开放和社会主义现代化建设，带动群众为经济发展和社会进步艰苦奋斗，在生产、工作、学习和社会生活中起先锋模范作用。坚持党和人民的利益高于一切，个人利益服从党和人民的利益，吃苦在前，享受在后，克己奉公，多做贡献。自觉遵守党的纪律，首先是党的政治纪律和政治规矩，模范遵守国家的法律法规，严格保守党和国家的秘密，执行党的决定，服从组织分配，积极完成党的任务。维护党的团结和统一，对党忠诚老实，言行一致，坚决反对一切派别组织和小集团活动，反对阳奉阴违的两面派行为和一切阴谋诡计。切实开展批评和自我批评，勇于揭露和纠正违反党的原则的言行和工作中的缺点、错误，坚决同消极腐败现象作斗争。密切联系群众，向群众宣传党的主张，遇事同群众商量，及时向党反映群众的意见和要求，维护群众的正当利益。发扬社会主义新风尚，带头实践社会主义核心价值观和社会主义荣辱观，提倡共产主义道德，弘扬中华民族传统美德，为了保护国家和人民的利益，在一切困难和危险的时刻挺身而出，英勇斗争，不怕牺牲。",
        score: 5
    },
    {
        id: 96,
        type: "解答题",
        question: "简述中国共产党的党员权利。",
        answer: "党员享有下列权利：参加党的有关会议，阅读党的有关文件，接受党的教育和培训。在党的会议上和党报党刊上，参加关于党的政策问题的讨论。对党的工作提出建议和倡议。在党的会议上有根据地批评党的任何组织和任何党员，向党负责地揭发、检举党的任何组织和任何党员违法乱纪的事实，要求处分违法乱纪的党员，要求罢免或撤换不称职的干部。行使表决权、选举权，有被选举权。在党组织讨论决定对党员的党纪处分或作出鉴定时，本人有权参加和进行申辩，其他党员可以为他作证和辩护。对党的决议和政策如有不同意见，在坚决执行的前提下，可以声明保留，并且可以把自己的意见向党的上级组织直至中央提出。向党的上级组织直至中央提出请求、申诉和控告，并要求有关组织给以负责的答复。党的任何一级组织直至中央都无权剥夺党员的上述权利。",
        score: 5
    },
    {
        id: 97,
        type: "解答题",
        question: "简述中国共产党的党徽党旗。",
        answer: "中国共产党党徽为镰刀和锤头组成的图案。中国共产党党旗为旗面缀有金黄色党徽图案的红旗。中国共产党的党徽党旗是中国共产党的象征和标志。党的各级组织和每一个党员都要维护党徽党旗的尊严。要按照规定制作和使用党徽党旗。",
        score: 5
    },
    {
        id: 98,
        type: "解答题",
        question: "简述中国共产党的纪律处分。",
        answer: "党的纪律处分有五种：警告、严重警告、撤销党内职务、留党察看、开除党籍。",
        score: 5
    },
    {
        id: 99,
        type: "解答题",
        question: "简述中国共产党的监督体系。",
        answer: "党内监督体系包括党中央统一领导，党委（党组）全面监督，纪律检查机关专责监督，党的工作部门职能监督，党的基层组织日常监督，党员民主监督。",
        score: 5
    },
    {
        id: 100,
        type: "解答题",
        question: "简述中国共产党的百年奋斗历史经验。",
        answer: "坚持党的领导，坚持人民至上，坚持理论创新，坚持独立自主，坚持中国道路，坚持胸怀天下，坚持开拓创新，坚持敢于斗争，坚持统一战线，坚持自我革命。",
        score: 5
    }
];

// 页面初始化
window.addEventListener('DOMContentLoaded', function() {
    // 初始化测试页面
    initTestPage();
    
    // 初始化导航链接
    initNavigation();
    
    // 初始化聊天输入
    initChatInput();
});

// 初始化测试页面
function initTestPage() {
    // 生成题目列表
    generateQuestionList();
    
    // 加载第一题
    loadQuestion(0);
}

// 生成题目列表
function generateQuestionList() {
    const questionList = document.getElementById('question-list');
    questionList.innerHTML = '';
    
    questions.forEach((question, index) => {
        const questionItem = document.createElement('div');
        questionItem.className = 'question-item';
        questionItem.textContent = question.id;
        questionItem.addEventListener('click', () => loadQuestion(index));
        questionList.appendChild(questionItem);
    });
}

// 加载题目
function loadQuestion(index) {
    if (index < 0 || index >= questions.length) return;
    
    currentQuestionIndex = index;
    const question = questions[index];
    
    // 更新当前题目信息
    document.getElementById('current-question').textContent = index + 1;
    document.getElementById('total-questions').textContent = questions.length;
    document.getElementById('question-type').textContent = question.type;
    document.getElementById('question-number').textContent = `第${question.id}题`;
    document.getElementById('question-text').textContent = question.question;
    
    // 更新题目列表状态
    updateQuestionList();
    
    // 根据题目类型显示不同的答题区域
    if (question.type === '选择题') {
        showQuestionOptions(question.options);
    } else {
        showQuestionAnswer();
    }
    
    // 加载用户已答答案
    loadUserAnswer();
}

// 显示选择题选项
function showQuestionOptions(options) {
    const optionsContainer = document.getElementById('question-options');
    const answerContainer = document.getElementById('question-answer');
    
    optionsContainer.style.display = 'flex';
    answerContainer.style.display = 'none';
    
    optionsContainer.innerHTML = '';
    
    for (const [key, value] of Object.entries(options)) {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';
        optionItem.innerHTML = `
            <input type="radio" name="option" value="${key}" id="option${key}">
            <label for="option${key}">${key}. ${value}</label>
        `;
        optionsContainer.appendChild(optionItem);
    }
}

// 显示填空题/解答题答案输入
function showQuestionAnswer() {
    const optionsContainer = document.getElementById('question-options');
    const answerContainer = document.getElementById('question-answer');
    
    optionsContainer.style.display = 'none';
    answerContainer.style.display = 'block';
}

// 加载用户已答答案
function loadUserAnswer() {
    const userAnswer = userAnswers[currentQuestionIndex];
    
    if (!userAnswer) return;
    
    const question = questions[currentQuestionIndex];
    
    if (question.type === '选择题') {
        const optionInput = document.getElementById(`option${userAnswer}`);
        if (optionInput) {
            optionInput.checked = true;
        }
    } else {
        const answerInput = document.getElementById('answer-input');
        answerInput.value = userAnswer;
    }
}

// 更新题目列表状态
function updateQuestionList() {
    const questionItems = document.querySelectorAll('.question-item');
    
    questionItems.forEach((item, index) => {
        item.className = 'question-item';
        
        if (index === currentQuestionIndex) {
            item.classList.add('active');
        }
        
        if (userAnswers[index]) {
            item.classList.add('answered');
        }
    });
}

// 保存答案
function saveAnswer() {
    const question = questions[currentQuestionIndex];
    let answer;
    
    if (question.type === '选择题') {
        const selectedOption = document.querySelector('input[name="option"]:checked');
        if (selectedOption) {
            answer = selectedOption.value;
        } else {
            alert('请选择一个选项');
            return;
        }
    } else {
        const answerInput = document.getElementById('answer-input');
        if (answerInput.value.trim()) {
            answer = answerInput.value.trim();
        } else {
            alert('请输入答案');
            return;
        }
    }
    
    userAnswers[currentQuestionIndex] = answer;
    updateQuestionList();
    updateTestStats();
    
    // 自动跳转到下一题
    loadQuestion(currentQuestionIndex + 1);
}

// 更新测试统计信息
function updateTestStats() {
    const answeredCount = userAnswers.filter(answer => answer !== undefined).length;
    const remainingCount = questions.length - answeredCount;
    
    document.getElementById('answered-count').textContent = answeredCount;
    document.getElementById('remaining-count').textContent = remainingCount;
    
    // 计算正确率
    let correctCount = 0;
    userAnswers.forEach((answer, index) => {
        if (answer && answer === questions[index].answer) {
            correctCount++;
        }
    });
    
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    document.getElementById('accuracy').textContent = `${accuracy}%`;
}

// 上一题
function prevQuestion() {
    loadQuestion(currentQuestionIndex - 1);
}

// 下一题
function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

// 提交测试
function submitTest() {
    if (userAnswers.filter(answer => answer !== undefined).length === 0) {
        alert('请至少回答一题');
        return;
    }
    
    // 计算得分
    const score = calculateScore();
    const accuracy = calculateAccuracy();
    const answeredCount = userAnswers.filter(answer => answer !== undefined).length;
    
    // 显示测试结果
    document.querySelector('.test-content').style.display = 'none';
    document.querySelector('.test-results').style.display = 'block';
    
    document.getElementById('total-score').textContent = score;
    document.getElementById('final-accuracy').textContent = `${accuracy}%`;
    document.getElementById('final-answered').textContent = answeredCount;
}

// 计算得分
function calculateScore() {
    let score = 0;
    
    userAnswers.forEach((answer, index) => {
        if (answer && answer === questions[index].answer) {
            score += questions[index].score;
        }
    });
    
    return score;
}

// 计算正确率
function calculateAccuracy() {
    const answeredCount = userAnswers.filter(answer => answer !== undefined).length;
    if (answeredCount === 0) return 0;
    
    let correctCount = 0;
    userAnswers.forEach((answer, index) => {
        if (answer && answer === questions[index].answer) {
            correctCount++;
        }
    });
    
    return Math.round((correctCount / answeredCount) * 100);
}

// 重新测试
function restartTest() {
    currentQuestionIndex = 0;
    userAnswers = [];
    
    document.querySelector('.test-content').style.display = 'grid';
    document.querySelector('.test-results').style.display = 'none';
    
    loadQuestion(0);
    updateTestStats();
}

// 显示测试页面
function showTestPage() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    document.getElementById('test').style.display = 'block';
    updateActiveNavLink('test');
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

// 显示AI问答页面
function showAIChatPage() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    document.getElementById('ai-chat').style.display = 'block';
    updateActiveNavLink('ai-chat');
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

// 初始化导航链接
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            document.getElementById(targetId).style.display = 'block';
            updateActiveNavLink(targetId);
            
            // 滚动到顶部
            window.scrollTo(0, 0);
        });
    });
}

// 更新活动导航链接
function updateActiveNavLink(targetId) {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${targetId}`) {
            link.classList.add('active');
        }
    });
}

// 初始化聊天输入
function initChatInput() {
    const chatInput = document.getElementById('chat-input');
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
}

// 发送消息
function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const messageText = chatInput.value.trim();
    
    if (!messageText) return;
    
    // 添加用户消息
    addMessage('user', messageText);
    
    // 清空输入框
    chatInput.value = '';
    
    // 模拟AI回复
    setTimeout(() => {
        const aiResponse = generateAIResponse(messageText);
        addMessage('bot', aiResponse);
    }, 1000);
}

// 添加消息
function addMessage(sender, text) {
    const chatMessages = document.getElementById('chat-messages');
    const messageItem = document.createElement('div');
    messageItem.className = `message-item ${sender}`;
    
    const avatar = sender === 'user' ? '' : '';
    
    messageItem.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <div class="message-text">${text}</div>
        </div>
    `;
    
    chatMessages.appendChild(messageItem);
    
    // 滚动到底部
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 生成AI回复（模拟）
function generateAIResponse(message) {
    const responses = [
        "感谢您的提问！让我为您解答这个党史问题。",
        "您的问题很好，关于这个党史知识点，我可以为您详细解释。",
        "这是一个重要的党史问题，让我来为您分析一下。",
        "感谢您的咨询，我将为您提供详细的党史解答。",
        "这个党史知识点非常重要，让我为您深入讲解。",
        "您的问题涉及到党史的关键内容，让我为您详细说明。",
        "非常好的问题！关于这个党史主题，我可以为您提供全面的解答。",
        "感谢您的提问，我将为您介绍相关的党史知识。",
        "这是一个经典的党史问题，让我为您解析。",
        "您的问题很有深度，关于这个党史内容，我可以为您详细阐述。"
    ];
    
    // 随机选择一个回复
    return responses[Math.floor(Math.random() * responses.length)];
}
