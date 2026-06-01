// ============== SVG 资源库（全部矢量绘制，避免使用图片/emoji） ==============

// 清华长庚医院 Logo（自绘替代）
export const logoHospital = `
<svg viewBox="0 0 200 56" xmlns="http://www.w3.org/2000/svg" class="h-12 w-auto">
  <defs>
    <linearGradient id="hosG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2F6FE0"/>
      <stop offset="100%" stop-color="#1E4FAE"/>
    </linearGradient>
  </defs>
  <g>
    <!-- 医疗十字盾牌 -->
    <path d="M28 4 L48 12 V28 C48 40 38 50 28 52 C18 50 8 40 8 28 V12 Z" fill="url(#hosG)"/>
    <rect x="24" y="14" width="8" height="28" rx="2" fill="#fff"/>
    <rect x="14" y="24" width="28" height="8" rx="2" fill="#fff"/>
  </g>
  <text x="58" y="26" font-family="PingFang SC, Microsoft YaHei" font-size="17" font-weight="800" fill="#1E4FAE">清华长庚</text>
  <text x="58" y="46" font-family="PingFang SC, Microsoft YaHei" font-size="13" font-weight="600" fill="#374151" letter-spacing="2">BEIJING TSINGHUA</text>
</svg>`;

// 时光运动圈 Logo（自绘）
export const logoSport = `
<svg viewBox="0 0 200 56" xmlns="http://www.w3.org/2000/svg" class="h-12 w-auto">
  <defs>
    <linearGradient id="sptG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFB37A"/>
      <stop offset="100%" stop-color="#F26B1A"/>
    </linearGradient>
  </defs>
  <g>
    <!-- 圆形跑道 + 时钟指针 -->
    <circle cx="28" cy="28" r="22" fill="url(#sptG)"/>
    <circle cx="28" cy="28" r="16" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 3"/>
    <path d="M28 28 L28 14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M28 28 L38 32" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="28" cy="28" r="2.5" fill="#fff"/>
  </g>
  <text x="58" y="26" font-family="PingFang SC, Microsoft YaHei" font-size="17" font-weight="800" fill="#F26B1A">时光运动圈</text>
  <text x="58" y="46" font-family="PingFang SC, Microsoft YaHei" font-size="12" font-weight="600" fill="#92400E" letter-spacing="1">SHIGUANG SPORTS</text>
</svg>`;

// 主视觉插画：稳稳站立的人物 + 平衡感
export const heroIllustration = `
<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <defs>
    <linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFE9C9"/>
      <stop offset="100%" stop-color="#FFF8EC"/>
    </linearGradient>
    <linearGradient id="bodyG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFB37A"/>
      <stop offset="100%" stop-color="#F26B1A"/>
    </linearGradient>
  </defs>
  <!-- 背景圆 -->
  <circle cx="160" cy="120" r="110" fill="url(#bgG)"/>
  <!-- 平衡光环 -->
  <ellipse cx="160" cy="200" rx="100" ry="14" fill="#FCD9B6" opacity="0.7"/>
  <!-- 人物 -->
  <g transform="translate(120,60)">
    <!-- 头 -->
    <circle cx="40" cy="22" r="18" fill="#FFE0BD"/>
    <!-- 灰白头发 -->
    <path d="M22 18 Q40 0 58 18 Q56 10 40 6 Q24 8 22 18 Z" fill="#9CA3AF"/>
    <!-- 笑脸 -->
    <circle cx="33" cy="22" r="1.6" fill="#1F2937"/>
    <circle cx="47" cy="22" r="1.6" fill="#1F2937"/>
    <path d="M34 28 Q40 32 46 28" stroke="#1F2937" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <!-- 身体 -->
    <path d="M22 44 Q40 38 58 44 L60 96 L20 96 Z" fill="url(#bodyG)"/>
    <!-- 双手张开（平衡姿势） -->
    <path d="M22 50 L4 70" stroke="#FFE0BD" stroke-width="9" stroke-linecap="round"/>
    <path d="M58 50 L76 70" stroke="#FFE0BD" stroke-width="9" stroke-linecap="round"/>
    <!-- 腿 -->
    <rect x="24" y="94" width="12" height="40" rx="5" fill="#2F6FE0"/>
    <rect x="44" y="94" width="12" height="40" rx="5" fill="#2F6FE0"/>
    <!-- 鞋 -->
    <ellipse cx="30" cy="138" rx="9" ry="5" fill="#1F2937"/>
    <ellipse cx="50" cy="138" rx="9" ry="5" fill="#1F2937"/>
  </g>
  <!-- 平衡指示装饰 -->
  <g opacity="0.85">
    <circle cx="60" cy="80" r="6" fill="#2F6FE0"/>
    <circle cx="260" cy="70" r="8" fill="#FF8A3D"/>
    <circle cx="70" cy="170" r="5" fill="#FF8A3D"/>
    <circle cx="250" cy="160" r="6" fill="#2F6FE0"/>
  </g>
</svg>`;

// 等级勋章（5个，按等级 key 索引）
function badge({ ringColor, innerStart, innerEnd, starCount, label }) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        const cx = 50 + (i - 2) * 14;
        const filled = i < starCount;
        stars.push(`<polygon points="${cx},120 ${cx-4},128 ${cx+4},128" fill="${filled ? '#FBBF24' : '#E5E7EB'}"/>`);
    }
    return `
<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <defs>
    <linearGradient id="grad-${label}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${innerStart}"/>
      <stop offset="100%" stop-color="${innerEnd}"/>
    </linearGradient>
    <linearGradient id="ribbon-${label}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${ringColor}"/>
      <stop offset="100%" stop-color="${innerEnd}"/>
    </linearGradient>
  </defs>
  <!-- 飘带 -->
  <path d="M28 70 L18 140 L34 130 L50 140 L66 130 L82 140 L72 70 Z" fill="url(#ribbon-${label})" opacity="0.92"/>
  <!-- 外环齿轮 -->
  <circle cx="50" cy="55" r="42" fill="${ringColor}"/>
  <g fill="${ringColor}">
    ${Array.from({length: 12}).map((_, i) => {
      const a = (i * 30) * Math.PI / 180;
      const x = 50 + Math.cos(a) * 46;
      const y = 55 + Math.sin(a) * 46;
      return `<circle cx="${x}" cy="${y}" r="4"/>`;
    }).join('')}
  </g>
  <!-- 内圆 -->
  <circle cx="50" cy="55" r="34" fill="url(#grad-${label})"/>
  <circle cx="50" cy="55" r="30" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 3" opacity="0.7"/>
  <!-- 中心字 -->
  <text x="50" y="62" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei" font-size="22" font-weight="900" fill="#fff">${label}</text>
  <!-- 星级 -->
  ${Array.from({length: 5}).map((_, i) => {
      const cx = 24 + i * 13;
      const filled = i < starCount;
      const fill = filled ? '#FBBF24' : 'rgba(255,255,255,0.4)';
      const stroke = filled ? '#B45309' : 'transparent';
      return `<polygon points="${cx},108 ${cx+2.4},113 ${cx+7.6},113.6 ${cx+3.6},117.4 ${cx+4.8},122.6 ${cx},119.6 ${cx-4.8},122.6 ${cx-3.6},117.4 ${cx-7.6},113.6 ${cx-2.4},113" fill="${fill}" stroke="${stroke}" stroke-width="0.6"/>`;
  }).join('')}
</svg>`;
}

export const badges = {
    low:     badge({ ringColor: '#15803D', innerStart: '#22C55E', innerEnd: '#15803D', starCount: 5, label: '王' }),
    low2:    badge({ ringColor: '#0369A1', innerStart: '#38BDF8', innerEnd: '#0369A1', starCount: 4, label: '稳' }),
    mid:     badge({ ringColor: '#B45309', innerStart: '#FBBF24', innerEnd: '#B45309', starCount: 3, label: '练' }),
    high:    badge({ ringColor: '#B91C1C', innerStart: '#F87171', innerEnd: '#B91C1C', starCount: 2, label: '惕' }),
    extreme: badge({ ringColor: '#7F1D1D', innerStart: '#EF4444', innerEnd: '#7F1D1D', starCount: 1, label: '护' })
};

// 医生头像图标
export const doctorIcon = `
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="w-14 h-14">
  <circle cx="32" cy="32" r="32" fill="#DBEAFE"/>
  <!-- 头 -->
  <circle cx="32" cy="26" r="11" fill="#FFE0BD"/>
  <!-- 头发 -->
  <path d="M21 25 Q22 12 32 12 Q42 12 43 25 L40 22 Q36 18 32 18 Q28 18 24 22 Z" fill="#1F2937"/>
  <!-- 听诊器 -->
  <path d="M22 38 Q32 50 42 38" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M22 38 Q32 50 42 38" stroke="#2F6FE0" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- 白大褂 -->
  <path d="M14 60 Q14 44 22 40 L32 48 L42 40 Q50 44 50 60 Z" fill="#fff"/>
  <!-- 红十字 -->
  <rect x="29" y="50" width="6" height="2" fill="#DC2626"/>
  <rect x="31" y="48" width="2" height="6" fill="#DC2626"/>
</svg>`;

// 教练头像图标
export const coachIcon = `
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="w-14 h-14">
  <circle cx="32" cy="32" r="32" fill="#FFE2BC"/>
  <!-- 头 -->
  <circle cx="32" cy="24" r="10" fill="#FFE0BD"/>
  <!-- 头发 -->
  <path d="M22 24 Q22 12 32 12 Q42 12 42 24 L38 20 Q32 17 26 20 Z" fill="#7C2D12"/>
  <!-- 帽檐 -->
  <rect x="20" y="20" width="24" height="3" fill="#F26B1A"/>
  <!-- 哨子 -->
  <circle cx="40" cy="30" r="3" fill="#F59E0B"/>
  <!-- 运动衣 -->
  <path d="M14 60 Q14 42 24 38 L32 44 L40 38 Q50 42 50 60 Z" fill="#F26B1A"/>
  <!-- 衣服V领 -->
  <path d="M28 38 L32 46 L36 38" stroke="#fff" stroke-width="2" fill="none"/>
  <!-- 哑铃符号 -->
  <rect x="27" y="50" width="10" height="3" rx="1" fill="#fff"/>
  <rect x="25" y="48" width="3" height="7" rx="1" fill="#fff"/>
  <rect x="36" y="48" width="3" height="7" rx="1" fill="#fff"/>
</svg>`;

// 雷达扫描动画
export const radarSvg = `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <defs>
    <radialGradient id="radarBg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#DBEAFE"/>
      <stop offset="100%" stop-color="#FFFCF7"/>
    </radialGradient>
    <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="rgba(47,111,224,0)"/>
      <stop offset="100%" stop-color="rgba(47,111,224,0.6)"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="92" fill="url(#radarBg)" stroke="#2F6FE0" stroke-width="1.5" opacity="0.6"/>
  <circle cx="100" cy="100" r="68" fill="none" stroke="#2F6FE0" stroke-width="1" opacity="0.45"/>
  <circle cx="100" cy="100" r="44" fill="none" stroke="#2F6FE0" stroke-width="1" opacity="0.45"/>
  <circle cx="100" cy="100" r="20" fill="none" stroke="#2F6FE0" stroke-width="1" opacity="0.45"/>
  <line x1="100" y1="8" x2="100" y2="192" stroke="#2F6FE0" stroke-width="1" opacity="0.3"/>
  <line x1="8" y1="100" x2="192" y2="100" stroke="#2F6FE0" stroke-width="1" opacity="0.3"/>
  <!-- 扫描扇形 -->
  <g class="radar-sweep" style="transform-origin: 100px 100px;">
    <path d="M100 100 L100 10 A90 90 0 0 1 180 70 Z" fill="url(#sweep)"/>
  </g>
  <!-- 中心点脉冲 -->
  <circle cx="100" cy="100" r="14" fill="#2F6FE0" opacity="0.2" class="radar-pulse"/>
  <circle cx="100" cy="100" r="6" fill="#2F6FE0"/>
  <!-- 数据点 -->
  <circle cx="140" cy="60" r="3" fill="#F26B1A"/>
  <circle cx="60" cy="130" r="3" fill="#F26B1A"/>
  <circle cx="150" cy="140" r="3" fill="#F26B1A"/>
</svg>`;

// 盾牌+对勾（权威背书）
export const shieldIcon = `
<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 inline-block align-middle">
  <path d="M14 2 L24 6 V14 C24 20 19 25 14 26 C9 25 4 20 4 14 V6 Z" fill="#2F6FE0"/>
  <path d="M9 14 L13 18 L20 10" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

// 灯泡图标（防跌小知识）
export const bulbIcon = `
<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 inline-block align-middle">
  <path d="M14 3 C9 3 6 7 6 11 C6 14 8 16 9 18 H19 C20 16 22 14 22 11 C22 7 19 3 14 3 Z" fill="#FBBF24"/>
  <rect x="10" y="19" width="8" height="3" rx="1" fill="#92400E"/>
  <rect x="11" y="22" width="6" height="2" rx="1" fill="#92400E"/>
  <path d="M14 6 C11 6 9 8 9 11" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>
</svg>`;
