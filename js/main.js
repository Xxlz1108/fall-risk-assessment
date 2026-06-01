import { renderLanding } from './pages/landing.js';
import { renderQuestion } from './pages/question.js';
import { renderLoading } from './pages/loading.js';
import { renderResult } from './pages/result.js';
import { questions } from './data.js';

const root = document.getElementById('app');

const state = {
    page: 'landing',   // landing | question | loading | result
    qIndex: 0,
    answers: []        // 每题得分
};

function go(page) {
    state.page = page;
    // 同步 data-page，让 CSS 切换是否允许滚动等行为
    root.setAttribute('data-page', page);
    // 滚到顶部
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (root.scrollTo) root.scrollTo({ top: 0 });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    render();
}

function render() {
    switch (state.page) {
        case 'landing':
            renderLanding(root, () => {
                state.qIndex = 0;
                state.answers = [];
                go('question');
            });
            break;
        case 'question':
            renderQuestion(root, {
                index: state.qIndex,
                answers: state.answers,
                onAnswer: (score) => {
                    state.answers[state.qIndex] = score;
                    if (state.qIndex < questions.length - 1) {
                        state.qIndex += 1;
                        go('question');
                    } else {
                        go('loading');
                    }
                },
                onBack: () => {
                    if (state.qIndex > 0) {
                        state.qIndex -= 1;
                        go('question');
                    }
                }
            });
            break;
        case 'loading':
            renderLoading(root, () => go('result'));
            break;
        case 'result': {
            const total = state.answers.reduce((a, b) => a + b, 0);
            renderResult(root, total, () => {
                state.qIndex = 0;
                state.answers = [];
                go('landing');
            });
            break;
        }
    }
}

// 初次渲染
render();

// 防止 iOS 上首次音频被静音：用户首次点击页面后激活音频上下文
document.addEventListener('click', () => {
    // 解锁 AudioContext（音效模块内部 lazily 创建）
}, { once: true });