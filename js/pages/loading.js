import { radarSvg } from '../svg.js';

export function renderLoading(root, onDone) {
    root.innerHTML = `
        <div class="fade-in page-fullscreen items-center justify-center">
            <div class="flex-1"></div>

            <main class="flex flex-col items-center px-6">
                <div class="w-56 h-56 max-w-[60vw] max-h-[34vh]">${radarSvg}</div>

                <h2 class="mt-6 fz-title font-black text-medical-blue-deep text-center leading-snug">
                    正在为您评估底盘稳定性
                </h2>

                <p class="mt-2 fz-body text-ink-soft font-bold text-center max-w-xs">
                    清华长庚专家模型正在分析您的答题数据
                    <span class="inline-flex ml-1">
                        <span class="dot-flash">.</span>
                        <span class="dot-flash">.</span>
                        <span class="dot-flash">.</span>
                    </span>
                </p>

                <div class="mt-7 w-full max-w-xs space-y-2.5">
                    <div class="flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 shadow-sm border border-medical-blue/15">
                        <div class="w-8 h-8 rounded-full bg-medical-blue text-white flex items-center justify-center">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <span class="fz-body font-bold text-ink">采集答题数据</span>
                    </div>
                    <div class="flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 shadow-sm border border-warm-orange/30">
                        <div class="w-8 h-8 rounded-full bg-warm-orange text-white flex items-center justify-center">
                            <i class="fa-solid fa-spinner fa-spin"></i>
                        </div>
                        <span class="fz-body font-bold text-ink">分析平衡力指数</span>
                    </div>
                    <div class="flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 shadow-sm border border-gray-200 opacity-60">
                        <div class="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center">
                            <i class="fa-solid fa-clock"></i>
                        </div>
                        <span class="fz-body font-bold text-gray-500">生成个性化报告</span>
                    </div>
                </div>
            </main>

            <div class="flex-1"></div>
        </div>
    `;

    setTimeout(onDone, 1800);
}
