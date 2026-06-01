// 题目数据
export const questions = [
    {
        id: 1,
        title: '您今年的年龄是？',
        section: '基础信息篇',
        options: [
            { label: 'A', text: '50岁以下（正值壮年）', score: 0 },
            { label: 'B', text: '50-65岁（成熟稳重）', score: 1 },
            { label: 'C', text: '65-75岁（德高望重）', score: 2 },
            { label: 'D', text: '75岁以上（武林泰斗）', score: 3 }
        ],
        tip: null
    },
    {
        id: 2,
        title: '回想过去的一年，您是否有过"马失前蹄"（跌倒或差点跌倒）的经历？',
        section: '既往史与身体状况',
        options: [
            { label: 'A', text: '稳如泰山，一次都没有', score: 0 },
            { label: 'B', text: '有过1-2次差点摔倒，但被我机智地稳住了', score: 1 },
            { label: 'C', text: '确实摔倒过1次', score: 2 },
            { label: 'D', text: '摔倒过2次及以上', score: 3 }
        ],
        tip: null
    },
    {
        id: 3,
        title: '平时穿裤子或鞋袜时，您通常是怎么操作的？',
        section: '既往史与身体状况',
        options: [
            { label: 'A', text: '经常"金鸡独立"站着穿，毫无压力', score: 0 },
            { label: 'B', text: '偶尔站着穿，但会摇晃，需要扶一下墙', score: 1 },
            { label: 'C', text: '必须坐在椅子上或床上穿才安心', score: 2 },
            { label: 'D', text: '坐着穿也觉得费劲，需要家人帮忙', score: 3 }
        ],
        tip: '单腿站立对平衡力要求高，坐着穿鞋袜能有效避免重心不稳导致的跌倒。'
    },
    {
        id: 4,
        title: '行走江湖，您的"火眼金睛"（视力状况）目前处于什么段位？',
        section: '既往史与身体状况',
        options: [
            { label: 'A', text: '眼神犀利，看清脚下毫无压力', score: 0 },
            { label: 'B', text: '戴上老花镜/近视镜后，世界依然清晰', score: 1 },
            { label: 'C', text: '视力有点模糊，有时看不清地上的小台阶或水渍', score: 2 },
            { label: 'D', text: '有白内障/青光眼等眼疾，看东西经常重影或发暗', score: 3 }
        ],
        tip: '视力下降、白内障、青光眼会导致对台阶、障碍物判断失误，是跌倒的重要诱因。'
    },
    {
        id: 5,
        title: '面对一段长长的楼梯，您的膝盖和双腿会作何反应？',
        section: '既往史与身体状况',
        options: [
            { label: 'A', text: '健步如飞，一口气上五楼不费劲', score: 0 },
            { label: 'B', text: '正常上下，但习惯性地要扶着楼梯扶手', score: 1 },
            { label: 'C', text: '膝盖会酸痛打软，需要一步一停', score: 2 },
            { label: 'D', text: '望楼兴叹，腿脚没力气，尽量避免爬楼', score: 3 }
        ],
        tip: '上下楼梯是测试股四头肌力量和膝关节稳定性的"黄金标准"，是评估下肢功能的重要指标。'
    },
    {
        id: 6,
        title: '出门遛弯或去买菜，您最爱翻牌哪双"战靴"？',
        section: '防跌倒意识与环境',
        options: [
            { label: 'A', text: '尺码合适、底部有防滑纹路的运动鞋/健步鞋', score: 0 },
            { label: 'B', text: '平底舒适，但鞋底纹路已磨平的旧鞋子', score: 1 },
            { label: 'C', text: '宽松舒适的老北京布鞋', score: 2 },
            { label: 'D', text: '方便穿脱的拖鞋，或者带点跟的皮鞋', score: 3 }
        ],
        tip: '不合适的鞋子是导致室外跌倒的直接原因。老北京布鞋通常缺乏足弓支撑且鞋底防滑性差；旧鞋底纹路磨平极易打滑；拖鞋不跟脚也容易绊倒。建议出门首选底部有防滑纹路的健步鞋。'
    },
    {
        id: 7,
        title: '夜里突然想去洗手间，您的标准动作是？',
        section: '防跌倒意识与环境',
        options: [
            { label: 'A', text: '遵循"三个半分钟"（醒半分钟，坐半分钟，站半分钟再走）', score: 0 },
            { label: 'B', text: '醒来后直接坐起穿鞋，开灯去洗手间', score: 1 },
            { label: 'C', text: '摸黑去，我对家里的地形了如指掌', score: 2 },
            { label: 'D', text: '猛地起身就走，雷厉风行', score: 3 }
        ],
        tip: '突然起身易引发"体位性低血压"导致头晕目眩。"三个半分钟"能给大脑充足的供血缓冲时间，是预防夜间跌倒的法宝。'
    },
    {
        id: 8,
        title: '家里浴室的地面，您是怎么处理的？',
        section: '防跌倒意识与环境',
        options: [
            { label: 'A', text: '铺了防滑垫，还装了扶手', score: 0 },
            { label: 'B', text: '穿防滑拖鞋，洗完澡会把地拖干', score: 1 },
            { label: 'C', text: '只有普通的瓷砖地，偶尔会有水渍', score: 2 },
            { label: 'D', text: '啥也没弄，甚至经常光脚进出', score: 3 }
        ],
        tip: '卫生间是居家跌倒的"重灾区"。水渍加上光滑的瓷砖极易滑倒，安装扶手和防滑垫是居家适老化的关键一步。'
    },
    {
        id: 9,
        title: '为了让骨骼这副"钢筋铁骨"更结实，您平时的秘籍是？',
        section: '防跌倒意识与环境',
        options: [
            { label: 'A', text: '喝牛奶、晒太阳，还会补充钙片和维生素D', score: 0 },
            { label: 'B', text: '偶尔喝牛奶，想起来才吃点钙片', score: 1 },
            { label: 'C', text: '经常熬骨头汤喝，觉得以形补形', score: 2 },
            { label: 'D', text: '顺其自然，没怎么关注过骨骼健康', score: 3 }
        ],
        tip: '跌倒最怕骨折，骨密度是防跌倒伤害的最后一道防线。骨头汤里几乎不含钙，大部分都是脂肪。科学补钙、多晒太阳、补充维生素D才是硬道理。'
    },
    {
        id: 10,
        title: '如果想让自己的"底盘"更稳，您觉得哪种运动最靠谱？',
        section: '防跌倒意识与环境',
        options: [
            { label: 'A', text: '做太极、八段锦，或其他简单的抗阻运动', score: 0 },
            { label: 'B', text: '偶尔散散步', score: 1 },
            { label: 'C', text: '每天暴走两万步，占领微信运动封面', score: 2 },
            { label: 'D', text: '生命在于静止，不动最安全', score: 3 }
        ],
        tip: '适当的抗阻运动能有效增强肌肉力量和身体协调性。每天过度暴走容易严重损伤膝关节；而长期"静止不动"会导致肌肉萎缩、腿脚无力，反而大大增加跌倒风险。'
    }
];

// 结果等级
export const levels = [
    {
        min: 0, max: 5,
        title: '凌波微步王者',
        riskLabel: '低风险',
        riskKey: 'low',
        color: '#16A34A',
        bgGradient: 'linear-gradient(160deg, #DCFCE7 0%, #BBF7D0 100%)',
        slogan: '您的底盘稳如泰山，平衡力击败了全国95%的同龄人！',
        doctor: '您的身体状况非常棒，请继续保持良好的生活习惯，定期体检。',
        coach: '优秀的人都在持续进步！使用"时光运动圈"，每天运动打卡领红包，让好状态保持到100岁！',
        riskPercent: 8
    },
    {
        min: 6, max: 11,
        title: '稳健前行达人',
        riskLabel: '较低风险',
        riskKey: 'low2',
        color: '#0EA5E9',
        bgGradient: 'linear-gradient(160deg, #DBEAFE 0%, #BFDBFE 100%)',
        slogan: '您的底盘基本稳固，只有极小的跌倒风险，继续保持哦！',
        doctor: '您的身体机能保持得不错，但随着年龄增长，仍需注意日常细节，防患于未然。',
        coach: '巩固优势是关键！使用"时光运动圈"每天运动打卡，稳稳走好每一步。',
        riskPercent: 28
    },
    {
        min: 12, max: 17,
        title: '不倒翁练习生',
        riskLabel: '中度风险',
        riskKey: 'mid',
        color: '#F59E0B',
        bgGradient: 'linear-gradient(160deg, #FEF3C7 0%, #FDE68A 100%)',
        slogan: '您的底盘偶尔会"漂移"，存在中度跌倒风险，需要开始注意啦！',
        doctor: '建议排查一下家里的环境（如地毯边缘、浴室防滑），起夜时动作慢一点，必要时可做一次视力或骨密度筛查。',
        coach: '别慌！使用"时光运动圈"每天运动打卡，带你找回稳稳的幸福。',
        riskPercent: 55
    },
    {
        min: 18, max: 23,
        title: '步步惊心体验官',
        riskLabel: '较高风险',
        riskKey: 'high',
        color: '#EF4444',
        bgGradient: 'linear-gradient(160deg, #FEE2E2 0%, #FECACA 100%)',
        slogan: '警报！您的跌倒风险较高，请立刻开启"重点保护"模式！',
        doctor: '跌倒不是小事，建议您近期由家人陪同，来清华长庚医院（老年医学科/骨科）做一次全面的跌倒风险评估。',
        coach: '运动需谨慎！建议您先从使用"时光运动圈"最基础的防跌倒训练动作开始，切勿盲目进行剧烈运动。',
        riskPercent: 78
    },
    {
        min: 24, max: 30,
        title: '重点呵护国宝',
        riskLabel: '高风险预警',
        riskKey: 'extreme',
        color: '#B91C1C',
        bgGradient: 'linear-gradient(160deg, #FECACA 0%, #F87171 100%)',
        slogan: '红色预警！您的跌倒风险偏高，日常行动请务必小心，家人需多加看护！',
        doctor: '建议您到医院进行专业的步态、平衡及骨质疏松全面检查，排查潜在的神经或骨骼问题，必要时请使用助行器。',
        coach: '安全第一！请在家人的陪同下进行"时光运动圈"坐姿微运动，切勿自行尝试站立训练。',
        riskPercent: 94
    }
];

export function calcLevel(score) {
    return levels.find(l => score >= l.min && score <= l.max) || levels[levels.length - 1];
}
