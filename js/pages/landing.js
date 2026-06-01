import { logoHospital, logoSport, heroIllustration } from '../svg.js';
import { playClick } from '../sound.js';

/**
 * 首页：
 * - 内容整体下移，顶部留较大缓冲（已无音效按钮，无需避让）
 * - Logo / 主视觉 / 标题 / 亮点卡片紧凑相邻，中间不再出现大块空白
 * - 底部按钮位于视口下方，离底边保留呼吸距离
 */
export function renderLanding(root, onStart) {
    root.innerHTML = `
        <div class="fade-in page-fullscreen">
            <!-- 顶部留白（让内容整体下移） -->
            <div class="flex-shrink-0 h-[8vh] min-h-[40px]"></div>

            <!-- 顶部双 Logo -->
            <header class="px-5 pb-1 flex items-center justify-between gap-3 flex-shrink-0">
                <div class="flex-shrink-0 origin-left scale-[0.85]">${logoHospital}</div>
                <div class="text-xl text-warm-orange-deep font-black px-1">×</div>
                <div class="flex-shrink-0 origin-right scale-[0.85]">${logoSport}</div>
            </header>

            <!-- 主视觉 -->
            <section class="px-6 pt-1 pb-1 flex-shrink-0">
                <div class="relative">
                    <div class="hero-illu mx-auto">
                        ${heroIllustration}
                    </div>
                    <div class="absolute top-1 left-1 bg-medical-blue text-white text-[12px] font-bold px-2.5 py-1 rounded-full shadow-md slide-in-left">
                        <i class="fa-solid fa-heart-pulse mr-1"></i>权威评估
                    </div>
                    <div class="absolute top-6 right-1 bg-warm-orange text-white text-[12px] font-bold px-2.5 py-1 rounded-full shadow-md slide-in-right">
                        <i class="fa-solid fa-shield-halved mr-1"></i>科学防跌
                    </div>
                </div>
            </section>

            <!-- 标题区 -->
            <section class="px-6 text-center flex-shrink-0 mt-2">
                <h1 class="text-[28px] leading-[1.25] font-black text-ink tracking-tight">
                    测测你的<span class="text-warm-orange-deep">"底盘"</span>有多稳？
                </h1>
                <p class="mt-1.5 text-[17px] font-bold text-medical-blue-deep">
                    中老年跌倒风险评估测试
                </p>
                <p class="mt-1 text-[13px] text-ink-soft font-medium">
                    清华长庚医院 × 时光运动圈 联合发布
                </p>
            </section>

            <!-- 测试亮点 -->
            <section class="px-6 mt-3 grid grid-cols-2 gap-3 flex-shrink-0">
                <div class="bg-white rounded-2xl py-3 text-center border-2 border-warm-orange/20 shadow-sm">
                    <div class="text-warm-orange-deep text-[22px] font-black leading-none">10题</div>
                    <div class="text-[13px] text-ink-soft font-semibold mt-1">趣味问答</div>
                </div>
                <div class="bg-white rounded-2xl py-3 text-center border-2 border-warm-orange/20 shadow-sm">
                    <div class="text-warm-orange-deep text-[22px] font-black leading-none">2分钟</div>
                    <div class="text-[13px] text-ink-soft font-semibold mt-1">快速完成</div>
                </div>
            </section>

            <!-- 弹性占位（吸收剩余空间，但不会过大） -->
            <div class="flex-1 min-h-[12px]"></div>

            <!-- 底部按钮 -->
            <div class="px-6 flex-shrink-0">
                <button id="startBtn" class="btn-breathe w-full bg-gradient-to-r from-warm-orange to-warm-orange-deep text-white text-[20px] font-black py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition">
                    开始测试
                    <i class="fa-solid fa-arrow-right text-lg"></i>
                </button>
                <p class="mt-2 text-[12px] text-ink-soft text-center">
                    <i class="fa-solid fa-lock text-medical-blue mr-1"></i>
                    测试匿名进行，结果仅供个人参考
                </p>
            </div>

            <!-- 底部安全间距（按钮远离屏幕底边） -->
            <div class="flex-shrink-0 h-[max(env(safe-area-inset-bottom),24px)]"></div>
            <div class="flex-shrink-0 h-[3vh] min-h-[12px]"></div>
        </div>
    `;

    document.getElementById('startBtn').addEventListener('click', () => {
        playClick();
        onStart();
    });
}
