import { questions } from '../data.js';
import { bulbIcon } from '../svg.js';
import { playSelect, playNext, playBack } from '../sound.js';

/**
 * 答题页：
 * - 顶部进度
 * - 中部题干 + 选项（均匀间距）
 * - 底部固定操作栏（上一题左下、下一题右下）
 * - 选择带 tip 的题目后，弹出居中柔和 modal 显示防跌小知识，点击"下一题"关闭并跳转
 */
export function renderQuestion(root, ctx) {
    const { index, onAnswer, onBack } = ctx;
    const q = questions[index];
    const total = questions.length;
    const progressPercent = ((index) / total) * 100;
    const isLast = index === total - 1;
    const hasTip = !!q.tip;

    root.innerHTML = `
        <div class="fade-in page-fullscreen">
            <!-- 顶部进度区 -->
            <header class="px-6 pt-5 pb-3 bg-white/85 backdrop-blur-sm flex-shrink-0 border-b border-warm-orange/15">
                <div class="flex items-center justify-between mb-2">
                    <div class="fz-mini font-bold text-ink-soft truncate pr-2">
                        <i class="fa-solid fa-list-check text-warm-orange-deep mr-1"></i>
                        中老年跌倒风险评估
                    </div>
                    <div class="fz-mini font-bold text-ink-soft flex-shrink-0">
                        已答 <span class="text-warm-orange-deep text-[18px] font-black">${index}</span>/${total}
                    </div>
                </div>
                <div class="flex items-center gap-2.5">
                    <div class="flex-1 h-3 bg-cream-deep rounded-full overflow-hidden">
                        <div class="progress-fill h-full bg-gradient-to-r from-warm-orange to-warm-orange-deep rounded-full" style="width: ${progressPercent}%"></div>
                    </div>
                    <div class="text-[18px] font-black text-warm-orange-deep tabular-nums leading-none">
                        ${index + 1}<span class="text-ink-soft text-[13px] font-bold">/${total}</span>
                    </div>
                </div>
            </header>

            <!-- 主体内容 -->
            <main class="flex-1 min-h-0 flex flex-col px-6 pt-5 pb-3 overflow-hidden">
                <!-- 题目区 -->
                <section class="flex-shrink-0">
                    <div class="inline-block bg-medical-blue/10 text-medical-blue-deep fz-mini font-bold px-3 py-0.5 rounded-full mb-2">
                        <i class="fa-solid fa-folder-open mr-1"></i>${q.section}
                    </div>
                    <div class="flex items-start gap-3">
                        <div class="flex-shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br from-warm-orange to-warm-orange-deep text-white text-[19px] font-black flex items-center justify-center shadow-md">
                            Q${q.id}
                        </div>
                        <h2 class="flex-1 fz-title leading-[1.4] font-black text-ink pt-1.5">
                            ${q.title}
                        </h2>
                    </div>
                </section>

                <!-- 选项区（占据剩余空间，均匀分布） -->
                <section class="mt-4 flex-1 min-h-0 flex flex-col justify-center gap-3" id="optionList">
                    ${q.options.map((opt, i) => `
                        <button data-idx="${i}" data-score="${opt.score}" class="option-card w-full text-left px-4 py-3.5 flex items-center gap-3">
                            <div class="opt-letter flex-shrink-0 w-11 h-11 rounded-full bg-cream-deep text-warm-orange-deep text-[20px] font-black flex items-center justify-center">
                                ${opt.label}
                            </div>
                            <div class="opt-text flex-1 fz-option font-bold text-ink leading-snug">
                                ${opt.text}
                            </div>
                        </button>
                    `).join('')}
                </section>

                <!-- 底部小提示（不再挤压选项） -->
                <section class="flex-shrink-0 mt-3">
                    <div class="rounded-2xl border-2 border-dashed border-medical-blue/25 bg-medical-blue/5 px-4 py-2.5 text-center">
                        <p class="fz-mini text-medical-blue-deep font-semibold">
                            <i class="fa-solid fa-circle-info mr-1"></i>
                            如实作答，结果更准确哦~
                        </p>
                    </div>
                </section>
            </main>

            <!-- 底部固定操作栏 -->
            <div class="bottom-bar">
                <div class="flex items-center justify-between gap-3">
                    <button id="backBtn" class="back-btn rounded-full px-5 py-2.5 fz-mini font-bold flex items-center gap-1.5 ${index === 0 ? 'invisible' : ''}">
                        <i class="fa-solid fa-chevron-left"></i> 上一题
                    </button>
                    <div class="flex items-center justify-end">
                        <div id="hintTip" class="fz-mini text-ink-soft font-semibold pr-2">
                            <i class="fa-solid fa-hand-pointer text-warm-orange-deep mr-1"></i>
                            请选择最符合您的选项
                        </div>
                        <button id="nextBtn" class="next-btn hidden bg-gradient-to-r from-warm-orange to-warm-orange-deep text-white rounded-full px-6 py-2.5 text-[16px] font-black items-center gap-1.5 shadow-lg">
                            ${isLast ? '查看结果' : '下一题'}
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- 防跌小知识弹窗（默认隐藏） -->
            <div id="tipModal" class="tip-modal hidden" role="dialog" aria-modal="true">
                <div class="tip-modal-mask"></div>
                <div class="tip-modal-card">
                    <div class="tip-modal-icon">${bulbIcon}</div>
                    <div class="tip-modal-title">防跌小知识</div>
                    <p class="tip-modal-text" id="tipModalText"></p>
                    <button id="tipModalNext" class="tip-modal-btn">
                        ${isLast ? '查看结果' : '下一题'}
                        <i class="fa-solid fa-arrow-right ml-1"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    // 上一题
    const backBtn = document.getElementById('backBtn');
    if (backBtn && index > 0) {
        backBtn.addEventListener('click', () => {
            playBack();
            onBack();
        });
    }

    const optionList = document.getElementById('optionList');
    const nextBtn = document.getElementById('nextBtn');
    const hintTip = document.getElementById('hintTip');
    const tipModal = document.getElementById('tipModal');
    const tipModalText = document.getElementById('tipModalText');
    const tipModalNext = document.getElementById('tipModalNext');

    let answered = false;
    let chosenScore = null;

    function showBottomNextButton() {
        if (hintTip) hintTip.classList.add('hidden');
        if (nextBtn) {
            nextBtn.classList.remove('hidden');
            nextBtn.classList.add('flex', 'next-btn-pop');
        }
    }

    function openTipModal(text) {
        if (!tipModal) return;
        tipModalText.textContent = text;
        tipModal.classList.remove('hidden');
        // 触发动画
        requestAnimationFrame(() => tipModal.classList.add('show'));
    }

    function closeTipModal() {
        if (!tipModal) return;
        tipModal.classList.remove('show');
        setTimeout(() => tipModal.classList.add('hidden'), 220);
    }

    optionList.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            optionList.querySelectorAll('button').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            playSelect();

            chosenScore = parseInt(btn.dataset.score, 10);

            if (hasTip) {
                // 选项高亮停留一会，再弹出小知识弹窗（底部不再出现"下一题"按钮）
                setTimeout(() => openTipModal(q.tip), 380);
            } else {
                // 无小知识：保持自动跳转
                setTimeout(() => {
                    playNext();
                    onAnswer(chosenScore);
                }, 600);
            }
        });
    });

    // 弹窗"下一题"
    if (tipModalNext) {
        tipModalNext.addEventListener('click', () => {
            if (!answered) return;
            playNext();
            closeTipModal();
            // 等待关闭动画后再切换
            setTimeout(() => onAnswer(chosenScore), 200);
        });
    }

    // 底部"下一题"
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (!answered || nextBtn.classList.contains('hidden')) return;
            playNext();
            closeTipModal();
            setTimeout(() => onAnswer(chosenScore), 200);
        });
    }
}
