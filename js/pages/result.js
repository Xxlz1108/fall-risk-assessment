import { calcLevel, levels } from '../data.js';
import { badges, doctorIcon, coachIcon, logoHospital, logoSport } from '../svg.js';
import { playClick, playFinish } from '../sound.js';

export function renderResult(root, score, onRestart) {
    const level = calcLevel(score);
    const levelIndex = levels.indexOf(level);

    root.innerHTML = `
        <div class="fade-in pb-8" id="resultRoot">
            <!-- 顶部品牌条 -->
            <header class="px-5 pt-5 pb-3 flex items-center justify-between gap-2 bg-white/80 sticky top-0 z-10 border-b border-warm-orange/15 backdrop-blur-sm">
                <div class="scale-90 origin-left">${logoHospital}</div>
                <div class="text-warm-orange-deep font-black">×</div>
                <div class="scale-90 origin-right">${logoSport}</div>
            </header>

            <!-- 板块一：情绪价值 -->
            <section class="px-5 pt-5">
                <div class="rounded-3xl p-6 relative overflow-hidden" style="background:${level.bgGradient}">
                    <!-- 装饰光点 -->
                    <div class="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/30"></div>
                    <div class="absolute -bottom-8 -left-4 w-20 h-20 rounded-full bg-white/20"></div>

                    <div class="relative flex flex-col items-center text-center">
                        <div class="text-[14px] font-bold text-ink-soft tracking-widest mb-1">YOUR TITLE · 您的称号</div>
                        <!-- 勋章 -->
                        <div class="w-32 h-44 my-2 badge-glow">${badges[level.riskKey] || badges.mid}</div>

                        <h1 class="text-[32px] leading-tight font-black mb-2" style="color:${level.color}">
                            ${level.title}
                        </h1>

                        <!-- 风险标签 -->
                        <div class="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border-2" style="border-color:${level.color}">
                            <span class="w-3 h-3 rounded-full" style="background:${level.color}"></span>
                            <span class="text-[18px] font-black" style="color:${level.color}">${level.riskLabel}</span>
                            <span class="text-ink-soft text-[16px] font-bold">· 总分 ${score}</span>
                        </div>

                        <p class="mt-4 text-[18px] leading-relaxed font-bold text-ink px-2">
                            ${level.slogan}
                        </p>
                    </div>
                </div>
            </section>

            <!-- 风险等级条 -->
            <section class="px-5 mt-5">
                <div class="bg-white rounded-2xl p-5 shadow-sm border border-cream-deep">
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-[16px] font-black text-ink">
                            <i class="fa-solid fa-gauge-high mr-1 text-warm-orange-deep"></i>
                            您在风险等级中的位置
                        </span>
                    </div>
                    <div class="px-3 py-4">
                        <div class="risk-bar">
                            <div class="risk-pin" style="left: ${level.riskPercent}%"></div>
                        </div>
                        <div class="flex justify-between mt-3 text-[12px] font-bold text-ink-soft">
                            <span>低风险</span>
                            <span>较低</span>
                            <span>中度</span>
                            <span>较高</span>
                            <span>高风险</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 板块二：权威建议 -->
            <section class="px-5 mt-5">
                <h3 class="text-[20px] font-black text-ink mb-3 flex items-center gap-2">
                    <span class="w-1 h-5 bg-warm-orange-deep rounded-full"></span>
                    专家权威建议
                </h3>

                <!-- 医生卡片 -->
                <div class="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-4 border-2 border-medical-blue/20 mb-3 shadow-sm">
                    <div class="flex items-start gap-3">
                        <div class="flex-shrink-0">${doctorIcon}</div>
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1.5">
                                <span class="text-[17px] font-black text-medical-blue-deep">清华长庚医生说</span>
                                <span class="bg-medical-blue text-white text-[11px] font-bold px-2 py-0.5 rounded">医学</span>
                            </div>
                            <p class="text-[17px] leading-relaxed text-ink font-medium">
                                ${level.doctor}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- 教练卡片 -->
                <div class="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-4 border-2 border-warm-orange/30 shadow-sm">
                    <div class="flex items-start gap-3">
                        <div class="flex-shrink-0">${coachIcon}</div>
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1.5">
                                <span class="text-[17px] font-black text-warm-orange-deep">时光运动圈教练说</span>
                                <span class="bg-warm-orange text-white text-[11px] font-bold px-2 py-0.5 rounded">运动</span>
                            </div>
                            <p class="text-[17px] leading-relaxed text-ink font-medium">
                                ${level.coach}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 板块三：CTA -->
            <section class="px-5 mt-6">
                <button id="ctaBtn" class="btn-breathe w-full bg-gradient-to-r from-warm-orange to-warm-orange-deep text-white text-[22px] font-black py-5 rounded-2xl flex items-center justify-center gap-2 active:scale-95 shadow-xl">
                    <i class="fa-solid fa-gift text-xl"></i>
                    领取专属防跌倒训练计划
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
                <p class="text-center text-[13px] text-ink-soft mt-2 font-bold">
                    免费领取 · 时光运动圈小程序专享
                </p>
            </section>

            <!-- 板块四：分享区 -->
            <section class="px-5 mt-7">
                <h3 class="text-[20px] font-black text-ink mb-3 flex items-center gap-2">
                    <span class="w-1 h-5 bg-medical-blue-deep rounded-full"></span>
                    一键分享
                </h3>
                <div class="grid grid-cols-2 gap-3">
                    <button id="posterBtn" class="bg-white border-2 border-warm-orange/40 text-warm-orange-deep py-4 rounded-2xl font-black text-[16px] flex flex-col items-center gap-1 active:scale-95 transition shadow-sm">
                        <i class="fa-solid fa-image text-2xl"></i>
                        生成专属海报
                    </button>
                    <button id="inviteBtn" class="bg-white border-2 border-medical-blue/40 text-medical-blue-deep py-4 rounded-2xl font-black text-[16px] flex flex-col items-center gap-1 active:scale-95 transition shadow-sm">
                        <i class="fa-solid fa-people-arrows text-2xl"></i>
                        邀请父母测一测
                    </button>
                </div>
            </section>

            <!-- 重测 -->
            <section class="px-5 mt-5">
                <button id="restartBtn" class="w-full bg-cream-deep/60 border border-warm-orange/20 text-ink-soft py-3 rounded-xl font-bold text-[16px] active:scale-95 transition">
                    <i class="fa-solid fa-rotate-right mr-1"></i> 重新测一次
                </button>
            </section>

            <!-- 免责声明 -->
            <footer class="px-6 mt-6 text-center" style="padding-bottom: calc(var(--safe-bottom) + 12px);">
                <p class="text-[13px] leading-relaxed text-gray-500 font-medium">
                    <i class="fa-solid fa-circle-info mr-1"></i>
                    本测试结果仅供参考，不能替代专业医疗诊断。如有不适请及时就医。
                </p>
            </footer>
        </div>

        <!-- 海报浮层 -->
        <div id="posterMask" class="hidden-page fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5">
            <div class="poster-card w-full max-w-sm p-5 relative">
                <button id="closePoster" class="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white shadow-lg text-ink flex items-center justify-center font-black">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div class="bg-white rounded-2xl p-4 text-center">
                    <div class="flex items-center justify-center gap-2 mb-3">
                        <div class="scale-75 origin-center">${logoHospital}</div>
                    </div>
                    <div class="text-[14px] text-ink-soft font-bold mb-1">我在跌倒风险测试中被评为</div>

                    <div class="w-28 h-36 mx-auto my-2">${badges[level.riskKey] || badges.mid}</div>

                    <h2 class="text-[26px] font-black mb-1" style="color:${level.color}">
                        ${level.title}
                    </h2>
                    <div class="inline-block bg-white border-2 px-3 py-1 rounded-full text-[14px] font-black mb-3" style="color:${level.color};border-color:${level.color}">
                        ${level.riskLabel} · ${score}分
                    </div>

                    <p class="text-[15px] text-ink leading-relaxed font-bold px-2">
                        ${level.slogan}
                    </p>

                    <!-- 二维码占位 -->
                    <div class="mt-4 flex items-center gap-3 bg-cream-deep/40 rounded-xl p-3">
                        <div class="w-16 h-16 bg-white rounded-lg flex items-center justify-center border-2 border-ink">
                            <svg viewBox="0 0 64 64" class="w-14 h-14">
                                <rect x="4" y="4" width="14" height="14" fill="#1F2937"/>
                                <rect x="46" y="4" width="14" height="14" fill="#1F2937"/>
                                <rect x="4" y="46" width="14" height="14" fill="#1F2937"/>
                                <rect x="8" y="8" width="6" height="6" fill="#fff"/>
                                <rect x="50" y="8" width="6" height="6" fill="#fff"/>
                                <rect x="8" y="50" width="6" height="6" fill="#fff"/>
                                <rect x="24" y="8" width="4" height="4" fill="#1F2937"/>
                                <rect x="32" y="14" width="4" height="4" fill="#1F2937"/>
                                <rect x="40" y="22" width="4" height="4" fill="#1F2937"/>
                                <rect x="24" y="28" width="4" height="4" fill="#1F2937"/>
                                <rect x="32" y="34" width="4" height="4" fill="#1F2937"/>
                                <rect x="22" y="42" width="4" height="4" fill="#1F2937"/>
                                <rect x="46" y="46" width="4" height="4" fill="#1F2937"/>
                                <rect x="54" y="42" width="4" height="4" fill="#1F2937"/>
                                <rect x="48" y="54" width="4" height="4" fill="#1F2937"/>
                            </svg>
                        </div>
                        <div class="flex-1 text-left">
                            <div class="text-[14px] font-black text-ink">扫码测一测你的底盘</div>
                            <div class="text-[12px] text-ink-soft mt-0.5">清华长庚 × 时光运动圈</div>
                        </div>
                    </div>
                </div>

                <p class="text-white text-center text-[13px] mt-3 font-bold">
                    长按图片保存到相册，分享到朋友圈
                </p>
            </div>
        </div>

        <!-- 通用提示浮层 -->
        <div id="toast" class="hidden-page fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
            <div class="bg-ink/90 text-white px-5 py-3 rounded-xl text-[16px] font-bold shadow-2xl"></div>
        </div>
    `;

    // 完成音效
    playFinish();

    document.getElementById('ctaBtn').addEventListener('click', () => {
        playClick();
        showToast('请在微信中打开，跳转到时光运动圈小程序');
    });

    document.getElementById('posterBtn').addEventListener('click', () => {
        playClick();
        const mask = document.getElementById('posterMask');
        mask.classList.remove('hidden-page');
    });

    document.getElementById('closePoster').addEventListener('click', () => {
        playClick();
        document.getElementById('posterMask').classList.add('hidden-page');
    });

    document.getElementById('inviteBtn').addEventListener('click', () => {
        playClick();
        showToast('请在微信中点击右上角菜单进行转发');
    });

    document.getElementById('restartBtn').addEventListener('click', () => {
        playClick();
        onRestart();
    });
}

function showToast(text) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.querySelector('div').textContent = text;
    toast.classList.remove('hidden-page');
    setTimeout(() => toast.classList.add('hidden-page'), 2200);
}
