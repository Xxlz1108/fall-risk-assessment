// 使用 Web Audio API 合成短促清脆的点击/选择/通过音效，避免音频文件依赖。
let ctx = null;
let enabled = true;

function getCtx() {
    if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
}

// 通用合成器
function tone({ freq = 880, duration = 0.12, type = 'sine', gain = 0.18, slideTo = null }) {
    if (!enabled) return;
    const ac = getCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + duration);
    }
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(gain, ac.currentTime + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);
    osc.connect(g).connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + duration + 0.02);
}

// 点击：温馨柔和的"咚"（低频正弦短促轻响，类似木鱼/水滴）
export function playClick() {
    tone({ freq: 520, duration: 0.14, type: 'sine', gain: 0.16, slideTo: 380 });
}

// 选项确认：温馨柔和的"咚~咚"（低频正弦+轻微下滑，类似敲木鱼/铃声尾韵）
export function playSelect() {
    tone({ freq: 480, duration: 0.18, type: 'sine', gain: 0.14, slideTo: 360 });
    setTimeout(() => tone({ freq: 660, duration: 0.22, type: 'sine', gain: 0.10, slideTo: 520 }), 100);
}

// 进入下一题：柔和上扬"嗯~"（低频正弦小幅上滑，温润不刺耳）
export function playNext() {
    tone({ freq: 420, duration: 0.22, type: 'sine', gain: 0.12, slideTo: 620 });
}

// 完成评测：和弦
export function playFinish() {
    tone({ freq: 523, duration: 0.35, type: 'triangle', gain: 0.16 }); // C
    setTimeout(() => tone({ freq: 659, duration: 0.35, type: 'triangle', gain: 0.16 }), 90); // E
    setTimeout(() => tone({ freq: 784, duration: 0.5,  type: 'triangle', gain: 0.18 }), 180); // G
}

// 返回（上一题）：下滑音
export function playBack() {
    tone({ freq: 1100, duration: 0.16, type: 'sine', gain: 0.12, slideTo: 540 });
}

// 切换音效开关
export function toggleSound() {
    enabled = !enabled;
    if (enabled) playClick();
    return enabled;
}

export function isSoundOn() {
    return enabled;
}
