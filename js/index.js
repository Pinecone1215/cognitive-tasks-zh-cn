history.pushState(null, "", location.href);
window.addEventListener("popstate", () => history.pushState(null, "", location.href));
function now() { return performance.now(); }
function show(element_ls) { element_ls.forEach((e) => { e.hidden = false; }); }
function hide(element_ls) { element_ls.forEach((e) => { e.hidden = true; }); }
function schedule(timestamp, action=()=>{}) {
    return new Promise((resolve) => {
        function check() {
            if(now() >= timestamp.value) {
                action(); resolve(now());
            }else { requestAnimationFrame(check); }
        } requestAnimationFrame(check);
    });
}
const env = document.getElementById("env");
const env_btn = document.getElementById("env-btn");
const stai = document.getElementById("stai");
const stai_btn = document.getElementById("stai-btn");
const labt_instr = document.getElementById("labt-instr");
env.onchange = () => {
    const ls = env.querySelectorAll('input[type="checkbox"]');
    env_btn.disabled = ![...ls].every(box => box.checked);
};
env_btn.onclick = async () => {
    try { await document.documentElement.requestFullscreen(); } catch(e) {}
    hide([env]); show([stai]);
};
stai.onchange = () => {
    const ls = document.querySelectorAll("#stai div-input");
    stai_btn.disabled = ![...ls].every(
        q => q.querySelector('input[type="radio"]:checked') !== null
    );
}
stai_btn.onclick = () => { hide([stai]); show([labt_instr]); };
const labt_instr_ls = [...labt_instr.querySelectorAll("div-cover, div-instr")];
const labt_instr_cover_btn = labt_instr_ls[0].querySelector("button");
const labt_instr_nav = labt_instr.querySelector("nav");
const labt_instr_nav_page = labt_instr_nav.querySelector("span");
const labt_instr_nav_back = labt_instr_nav.querySelectorAll("button")[0];
const labt_instr_nav_next = labt_instr_nav.querySelectorAll("button")[1];
const labt = document.getElementById("labt");
let labt_instr_idx = 0;
labt_instr_cover_btn.onclick = () => {
    labt_instr_idx = 1;
    labt_instr_nav_page.textContent = `1/${labt_instr_ls.length - 1}`;
    hide([labt_instr_ls[0]]);
    show([labt_instr_ls[1], labt_instr_nav]);
};
labt_instr_nav_back.onclick = () => {
    labt_instr_idx = Math.max(0, labt_instr_idx - 1);
    labt_instr_nav_page.textContent = `${labt_instr_idx}/${labt_instr_ls.length - 1}`;
    if(labt_instr_idx === 0) hide([labt_instr_nav]);
    if(labt_instr_idx !== labt_instr_ls.length - 1)
        labt_instr_nav_next.textContent = "下一页";
    hide([labt_instr_ls[labt_instr_idx + 1]]);
    show([labt_instr_ls[labt_instr_idx]]);
};
labt_instr_nav_next.onclick = () => {
    if(labt_instr_idx === labt_instr_ls.length - 1) {
        hide([labt_instr]); show([labt]);
        return;
    }
    labt_instr_idx = Math.min(labt_instr_ls.length - 1, labt_instr_idx + 1);
    labt_instr_nav_page.textContent = `${labt_instr_idx}/${labt_instr_ls.length - 1}`;
    if(labt_instr_idx === labt_instr_ls.length - 1)
        labt_instr_nav_next.textContent = "前往测验";
    hide([labt_instr_ls[labt_instr_idx - 1]]);
    show([labt_instr_ls[labt_instr_idx]]);
};
const param = new URLSearchParams(window.location.search);
const id = param.get("id");
const group = param.get("group");
const level = param.get("level");
if(!id?.trim()) {
    alert("id 參數錯誤");
    throw new Error("id 參數錯誤");
}
if(!["younger", "older"].includes(group)) {
    alert("group 參數錯誤");
    throw new Error("group 參數錯誤");
}
if(!["easy", "difficult"].includes(level)) {
    alert("level 參數錯誤");
    throw new Error("level 參數錯誤");
}
const labt_cover = labt.querySelector("div-cover");
const labt_cover_btn = labt_cover.querySelector("button");
const labt_fix = labt.querySelector("div-fix");
const labt_msg = labt.querySelector("div-msg");
const labt_msg_title = labt_msg.querySelector("h1");
const labt_msg_desc = labt_msg.querySelector("p");
const labt_pairs = labt.querySelector("div-pairs");
const labt_pair_ls = labt_pairs.querySelectorAll("div-pair");
const labt_word = labt.querySelector("div-word");
const labt_mcq = labt.querySelector("div-mcq");
const labt_qword = labt_mcq.querySelector("span");
const labt_btn_ls = labt_mcq.querySelectorAll("button");
const labt_trial_ls = (level === "easy") ? labt_easy.trials : labt_difficult.trials;
const labt_finish = labt.querySelector("div-finish");
function shuffle(array) {
    const shuffled = [...array];
    for(let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    } return shuffled;
}
async function run_labt() {
    const timestamp = { value: 0 };
    timestamp.value = await new Promise((resolve) => 
        labt_cover_btn.onclick = e => resolve(e.timeStamp)
    );
    let finish_prev = () => {};
    let apr = labt_config[group].init_apr;
    const labt_history = [];
    for(const [i, trial] of labt_trial_ls.entries()) {
        await schedule(timestamp, () => {
            finish_prev();
            labt_msg_title.textContent = `第 ${i + 1} 回合`;
            hide([labt_cover, labt_mcq]); show([labt_msg]);
        });
        timestamp.value += labt_config.common.dur.ord;
        await schedule(timestamp, () => { hide([labt_msg]); show([labt_fix]); });
        timestamp.value += labt_config.common.dur.fix;
        const shuffled = shuffle(trial.pairs);
        await schedule(timestamp, () => {
            for(const [i, pair] of labt_pair_ls.entries()) {
                const ls = pair.querySelectorAll("span");
                ls[0].textContent = shuffled[i][0];
                ls[2].textContent = shuffled[i][1];
            }
            hide([labt_fix]); show([labt_pairs]);
        });
        timestamp.value += apr;
        await schedule(timestamp, () => { hide([labt_pairs]); show([labt_fix]); });
        timestamp.value += labt_config.common.dur.fix;
        await schedule(timestamp, () => { 
            labt_word.textContent = trial.words[0];
            hide([labt_fix]); show([labt_word]);
        });
        timestamp.value += labt_config.common.dur.word;
        await schedule(timestamp, () => { hide([labt_word]); show([labt_fix]); });
        timestamp.value += labt_config.common.dur.fix;
        await schedule(timestamp, () => { 
            labt_word.textContent = trial.words[1];
            hide([labt_fix]); show([labt_word]);
        });
        timestamp.value += labt_config.common.dur.word;
        await schedule(timestamp, () => { hide([labt_word]); show([labt_fix]); });
        timestamp.value += labt_config.common.dur.fix;
        const mcq_timestamp = await schedule(timestamp, () => {
            labt_qword.textContent = trial.qword;
            labt_btn_ls.forEach((btn, i) => btn.textContent = trial.opts[i]);
            hide([labt_fix]); show([labt_mcq]);
        });
        timestamp.value = mcq_timestamp + labt_config.common.dur.rsp_limit;
        const limit_timestamp = timestamp.value;
        const rsp = { idx: null };
        finish_prev = () => {
            labt_btn_ls.forEach((btn) => btn.onclick = null);
            const rsp_timestamp = timestamp.value;
            const valid = rsp_timestamp < limit_timestamp;
            const rt = valid ? rsp_timestamp - mcq_timestamp : null;
            const idx = valid ? rsp.idx + 1 : null;
            const cor = (idx === trial.ans_idx) ? 1 : 0;
            labt_history.push(cor);
            const over_len = labt_history.length > labt_config.common.win_len;
            if(over_len) labt_history.shift();
            const count = labt_history.reduce((sum, value) => sum + value, 0);
            const acc = count / labt_history.length;
            if(acc > labt_config.common.acc_thr) {
                apr += labt_config[group].apr_adj.above_thr;
            }else if(acc < labt_config.common.acc_thr) {
                apr += labt_config[group].apr_adj.below_thr;
            }
            apr = Math.max(
                labt_config.common.apr.min, 
                Math.min(apr, labt_config.common.apr.max)
            );
        };
        labt_btn_ls.forEach((btn, i) => btn.onclick = e => {
            labt_btn_ls.forEach((btn) => btn.onclick = null);
            rsp.idx = i; timestamp.value = e.timeStamp;
        });
    }
    await schedule(timestamp, () => {
        finish_prev();
        hide([labt_mcq]); show([labt_finish]);
    });
}
run_labt();
const labt_finish_btn = labt_finish.querySelector("button");
const nback_instr_2 = document.getElementById("nback-instr-2");
labt_finish_btn.onclick = () => {
    hide([labt]); show([nback_instr_2]);
};
const nback_instr_2_ls = [...nback_instr_2.querySelectorAll("div-cover, div-instr")];
const nback_instr_2_cover_btn = nback_instr_2_ls[0].querySelector("button");
const nback_instr_2_nav = nback_instr_2.querySelector("nav");
const nback_instr_2_nav_page = nback_instr_2_nav.querySelector("span");
const nback_instr_2_nav_back = nback_instr_2_nav.querySelectorAll("button")[0];
const nback_instr_2_nav_next = nback_instr_2_nav.querySelectorAll("button")[1];
let nback_instr_2_idx = 0;
nback_instr_2_cover_btn.onclick = () => {
    nback_instr_2_idx = 1;
    nback_instr_2_nav_page.textContent = `1/${nback_instr_2_ls.length - 1}`;
    hide([nback_instr_2_ls[0]]);
    show([nback_instr_2_ls[1], nback_instr_2_nav]);
};
nback_instr_2_nav_back.onclick = () => {
    nback_instr_2_idx = Math.max(0, nback_instr_2_idx - 1);
    nback_instr_2_nav_page.textContent = `${nback_instr_2_idx}/${nback_instr_2_ls.length - 1}`;
    if(nback_instr_2_idx === 0) hide([nback_instr_2_nav]);
    if(nback_instr_2_idx !== nback_instr_2_ls.length - 1) {
        nback_instr_2_nav_next.disabled = false;
        nback_instr_2_nav_next.textContent = "下一页";
    }
    hide([nback_instr_2_ls[nback_instr_2_idx + 1]]);
    show([nback_instr_2_ls[nback_instr_2_idx]]);
};
nback_instr_2_nav_next.onclick = () => {
    if(nback_instr_2_idx === nback_instr_2_ls.length - 1) {
        hide([nback_instr_2]); show([nback]);
        return;
    }
    nback_instr_2_idx = Math.min(nback_instr_2_ls.length - 1, nback_instr_2_idx + 1);
    nback_instr_2_nav_page.textContent = `${nback_instr_2_idx}/${nback_instr_2_ls.length - 1}`;
    if(nback_instr_2_idx === nback_instr_2_ls.length - 1) {
        nback_instr_2_nav_next.textContent = "空格键";
        nback_instr_2_nav_next.disabled = true;
    }
    hide([nback_instr_2_ls[nback_instr_2_idx - 1]]);
    show([nback_instr_2_ls[nback_instr_2_idx]]);
};
let practicing_2 = false;
const nback_prac_2 = nback_instr_2.querySelector("n-back");
const nback_prac_2_fix = nback_prac_2.querySelector("div-fix");
const nback_prac_2_ltr = nback_prac_2.querySelector("div-ltr");
const nback_prac_2_fb = nback_prac_2.querySelector("div-fb");
const nback_2 = document.getElementById("nback-2");
const nback_prac_2_controller = new AbortController();
document.addEventListener("keydown", async (e) => {
    const timestamp = { value: now() };
    if(e.code !== "Space" || e.repeat) return;
    if(
        nback_instr_2.hidden === false && 
        nback_instr_2_idx === nback_instr_2_ls.length - 1 && 
        !practicing_2
    ) {
        e.preventDefault();
        practicing_2 = true;
        const ltr_ls = ["B", "S", "B", "T", "M", "T", "K", "N", "R", "Y", "R", "T"];
        await schedule(timestamp, () => {
            hide([nback_instr_2_ls[nback_instr_2_idx], nback_instr_2_nav]);
            show([nback_prac_2]);
        });
        timestamp.value += nback_config.dur.pause;
        await schedule(timestamp, () => show([nback_prac_2_fix]));
        timestamp.value += nback_config.dur.fix;
        await schedule(timestamp, () => { 
            hide([nback_prac_2_fix]); show([nback_prac_2_ltr]);
        });
        timestamp.value += nback_config.dur.pause;
        let finish_prev = () => {};
        for(const [i, l] of ltr_ls.entries()) {
            const ans = i >= 2 && l === ltr_ls[i - 2];
            const ltr_timestamp = await schedule(timestamp, () => {
                finish_prev();
                nback_prac_2_ltr.style.color = "";
                nback_prac_2_ltr.textContent = l;
                hide([nback_prac_2_fb]);
            });
            timestamp.value = ltr_timestamp + nback_config.dur.rsp_limit;
            const limit_timestamp = timestamp.value;
            const controller = new AbortController();
            const rsp = { same: null };
            finish_prev = () => controller.abort();
            document.addEventListener("keydown", (e) => {
                const rsp_timestamp = e.timeStamp;
                if(!["KeyF", "KeyJ"].includes(e.code)) return;
                if(e.repeat) return;
                e.preventDefault();
                controller.abort();
                rsp.same = (e.code === "KeyF") ? true : false;
                const valid = rsp_timestamp < limit_timestamp;
                const rt = valid ? rsp_timestamp - ltr_timestamp : null;
                const same = valid ? rsp.same : null;
                if(valid) {
                    nback_prac_2_fb.textContent = (same === ans) ? "答对！" : "答错！";
                    nback_prac_2_fb.style.color = (same === ans) ? "darkgreen" : "firebrick";
                    nback_prac_2_ltr.style.color = "darkgray";
                    show([nback_prac_2_fb]);
                    timestamp.value = rsp_timestamp + nback_config.dur.gray;
                }
            }, { signal: controller.signal });
        }
        await schedule(timestamp, () => finish_prev());
        await schedule(timestamp, () => {
            nback_prac_2_controller.abort();
            hide([nback_instr_2]);
            show([nback_2]);
        });
    }
}, { signal: nback_prac_2_controller.signal });
const nback_2_cover = nback_2.querySelector("div-cover")
const nback_2_fix = nback_2.querySelector("div-fix");
const nback_2_ltr = nback_2.querySelector("div-ltr");
const nback_2_finish = nback_2.querySelector("div-finish");
async function run_nback_2() {
    const timestamp = { value: 0 };
    timestamp.value = await new Promise((resolve) => {
        const controller = new AbortController();
        document.addEventListener("keydown", (e) => {
            if(e.code !== "Space" || e.repeat) return;
            if(nback_2.hidden === true) return;
            e.preventDefault();
            controller.abort();
            hide([nback_2_cover]);
            resolve(e.timeStamp);
        }, { signal: controller.signal });
    });
    const ltr_ls = [
        "B", "P", "C", "P", "V", "T", "V", "R", "B", "R",
        "C", "D", "C", "Q", "X", "G", "R", "D", "P", "D",
        "Q", "G", "Q", "L", "K", "L", "X", "D", "P", "T",
        "S", "Q", "S", "T", "B", "T", "L", "K", "L", "D",
        "P", "X", "P", "G", "C", "G", "D", "B", "Q", "B"
    ];
    timestamp.value += nback_config.dur.pause;
    await schedule(timestamp, () => show([nback_2_fix]));
    timestamp.value += nback_config.dur.fix;
    await schedule(timestamp, () => { hide([nback_2_fix]); show([nback_2_ltr]); });
    timestamp.value += nback_config.dur.pause;
    let finish_prev = () => {};
    for(const [i, l] of ltr_ls.entries()) {
        const ans = i >= 2 && l === ltr_ls[i - 2];
        const ltr_timestamp = await schedule(timestamp, () => {
            finish_prev();
            nback_2_ltr.style.color = "";
            nback_2_ltr.textContent = l;
        });
        timestamp.value = ltr_timestamp + nback_config.dur.rsp_limit;
        const limit_timestamp = timestamp.value;
        const controller = new AbortController();
        const rsp = { same: null };
        finish_prev = () => controller.abort();
        document.addEventListener("keydown", (e) => {
            const rsp_timestamp = e.timeStamp;
            if(!["KeyF", "KeyJ"].includes(e.code)) return;
            if(e.repeat) return;
            e.preventDefault();
            controller.abort();
            rsp.same = (e.code === "KeyF") ? true : false;
            const valid = rsp_timestamp < limit_timestamp;
            const rt = valid ? rsp_timestamp - ltr_timestamp : null;
            const same = valid ? rsp.same : null;
            if(valid) {
                nback_2_ltr.style.color = "darkgray";
                timestamp.value = rsp_timestamp + nback_config.dur.gray;
            }
        }, { signal: controller.signal });
    }
    await schedule(timestamp, () => finish_prev());
    await schedule(timestamp, () => {
        hide([nback_2_ltr]);
        show([nback_2_finish]);
    });
}
run_nback_2();
const nback_2_finish_btn = nback_2_finish.querySelector("button");
const nback_instr_3 = document.getElementById("nback-instr-3");
nback_2_finish_btn.onclick = () => {
    hide([nback_2]); show([nback_instr_3]);
};
const nback_instr_3_ls = [...nback_instr_3.querySelectorAll("div-cover, div-instr")];
const nback_instr_3_cover_btn = nback_instr_3_ls[0].querySelector("button");
const nback_instr_3_nav = nback_instr_3.querySelector("nav");
const nback_instr_3_nav_page = nback_instr_3_nav.querySelector("span");
const nback_instr_3_nav_back = nback_instr_3_nav.querySelectorAll("button")[0];
const nback_instr_3_nav_next = nback_instr_3_nav.querySelectorAll("button")[1];
let nback_instr_3_idx = 0;
nback_instr_3_cover_btn.onclick = () => {
    nback_instr_3_idx = 1;
    nback_instr_3_nav_page.textContent = `1/${nback_instr_3_ls.length - 1}`;
    hide([nback_instr_3_ls[0]]);
    show([nback_instr_3_ls[1], nback_instr_3_nav]);
};
nback_instr_3_nav_back.onclick = () => {
    nback_instr_3_idx = Math.max(0, nback_instr_3_idx - 1);
    nback_instr_3_nav_page.textContent = `${nback_instr_3_idx}/${nback_instr_3_ls.length - 1}`;
    if(nback_instr_3_idx === 0) hide([nback_instr_3_nav]);
    if(nback_instr_3_idx !== nback_instr_3_ls.length - 1) {
        nback_instr_3_nav_next.disabled = false;
        nback_instr_3_nav_next.textContent = "下一页";
    }
    hide([nback_instr_3_ls[nback_instr_3_idx + 1]]);
    show([nback_instr_3_ls[nback_instr_3_idx]]);
};
nback_instr_3_nav_next.onclick = () => {
    if(nback_instr_3_idx === nback_instr_3_ls.length - 1) {
        hide([nback_instr_3]); show([nback]);
        return;
    }
    nback_instr_3_idx = Math.min(nback_instr_3_ls.length - 1, nback_instr_3_idx + 1);
    nback_instr_3_nav_page.textContent = `${nback_instr_3_idx}/${nback_instr_3_ls.length - 1}`;
    if(nback_instr_3_idx === nback_instr_3_ls.length - 1) {
        nback_instr_3_nav_next.textContent = "空格键";
        nback_instr_3_nav_next.disabled = true;
    }
    hide([nback_instr_3_ls[nback_instr_3_idx - 1]]);
    show([nback_instr_3_ls[nback_instr_3_idx]]);
};
let practicing_3 = false;
const nback_prac_3 = nback_instr_3.querySelector("n-back");
const nback_prac_3_fix = nback_prac_3.querySelector("div-fix");
const nback_prac_3_ltr = nback_prac_3.querySelector("div-ltr");
const nback_prac_3_fb = nback_prac_3.querySelector("div-fb");
const nback_3 = document.getElementById("nback-3");
const nback_prac_3_controller = new AbortController();
document.addEventListener("keydown", async (e) => {
    const timestamp = { value: now() };
    if(e.code !== "Space" || e.repeat) return;
    if(
        nback_instr_3.hidden === false && 
        nback_instr_3_idx === nback_instr_3_ls.length - 1 && 
        !practicing_3
    ) {
        e.preventDefault();
        practicing_3 = true;
        const ltr_ls = ["B", "S", "K", "B", "M", "T", "N", "M", "R", "Y", "K", "R"];
        await schedule(timestamp, () => {
            hide([nback_instr_3_ls[nback_instr_3_idx], nback_instr_3_nav]);
            show([nback_prac_3]);
        });
        timestamp.value += nback_config.dur.pause;
        await schedule(timestamp, () => show([nback_prac_3_fix]));
        timestamp.value += nback_config.dur.fix;
        await schedule(timestamp, () => { 
            hide([nback_prac_3_fix]); show([nback_prac_3_ltr]);
        });
        timestamp.value += nback_config.dur.pause;
        let finish_prev = () => {};
        for(const [i, l] of ltr_ls.entries()) {
            const ans = i >= 3 && l === ltr_ls[i - 3];
            const ltr_timestamp = await schedule(timestamp, () => {
                finish_prev();
                nback_prac_3_ltr.style.color = "";
                nback_prac_3_ltr.textContent = l;
                hide([nback_prac_3_fb]);
            });
            timestamp.value = ltr_timestamp + nback_config.dur.rsp_limit;
            const limit_timestamp = timestamp.value;
            const controller = new AbortController();
            const rsp = { same: null };
            finish_prev = () => controller.abort();
            document.addEventListener("keydown", (e) => {
                const rsp_timestamp = e.timeStamp;
                if(!["KeyF", "KeyJ"].includes(e.code)) return;
                if(e.repeat) return;
                e.preventDefault();
                controller.abort();
                rsp.same = (e.code === "KeyF") ? true : false;
                const valid = rsp_timestamp < limit_timestamp;
                const rt = valid ? rsp_timestamp - ltr_timestamp : null;
                const same = valid ? rsp.same : null;
                if(valid) {
                    nback_prac_3_fb.textContent = (same === ans) ? "答对！" : "答错！";
                    nback_prac_3_fb.style.color = (same === ans) ? "darkgreen" : "firebrick";
                    nback_prac_3_ltr.style.color = "darkgray";
                    show([nback_prac_3_fb]);
                    timestamp.value = rsp_timestamp + nback_config.dur.gray;
                }
            }, { signal: controller.signal });
        }
        await schedule(timestamp, () => finish_prev());
        await schedule(timestamp, () => {
            nback_prac_3_controller.abort();
            hide([nback_instr_3]);
            show([nback_3]);
        });
    }
}, { signal: nback_prac_3_controller.signal });
const nback_3_cover = nback_3.querySelector("div-cover")
const nback_3_fix = nback_3.querySelector("div-fix");
const nback_3_ltr = nback_3.querySelector("div-ltr");
const nback_3_finish = nback_3.querySelector("div-finish");
async function run_nback_3() {
    const timestamp = { value: 0 };
    timestamp.value = await new Promise((resolve) => {
        const controller = new AbortController();
        document.addEventListener("keydown", (e) => {
            if(e.code !== "Space" || e.repeat) return;
            if(nback_3.hidden === true) return;
            e.preventDefault();
            controller.abort();
            hide([nback_3_cover]);
            resolve(e.timeStamp);
        }, { signal: controller.signal });
    });
    const ltr_ls = [
        "N", "O", "X", "R", "O", "V", "T", "E", "V", "C",
        "N", "P", "R", "V", "P", "R", "M", "B", "C", "Q",
        "B", "N", "V", "B", "T", "M", "H", "T", "O", "H",
        "R", "O", "R", "V", "B", "G", "V", "B", "D", "P",
        "E", "D", "W", "M", "H", "W", "T", "F", "W", "X",
        "D", "H", "X", "P", "C", "M", "P", "O", "B", "X"
    ];
    timestamp.value += nback_config.dur.pause;
    await schedule(timestamp, () => show([nback_3_fix]));
    timestamp.value += nback_config.dur.fix;
    await schedule(timestamp, () => { hide([nback_3_fix]); show([nback_3_ltr]); });
    timestamp.value += nback_config.dur.pause;
    let finish_prev = () => {};
    for(const [i, l] of ltr_ls.entries()) {
        const ans = i >= 3 && l === ltr_ls[i - 3];
        const ltr_timestamp = await schedule(timestamp, () => {
            finish_prev();
            nback_3_ltr.style.color = "";
            nback_3_ltr.textContent = l;
        });
        timestamp.value = ltr_timestamp + nback_config.dur.rsp_limit;
        const limit_timestamp = timestamp.value;
        const controller = new AbortController();
        const rsp = { same: null };
        finish_prev = () => controller.abort();
        addEventListener("keydown", (e) => {
            const rsp_timestamp = e.timeStamp;
            if(!["KeyF", "KeyJ"].includes(e.code)) return;
            if(e.repeat) return;
            e.preventDefault();
            controller.abort();
            rsp.same = (e.code === "KeyF") ? true : false;
            const valid = rsp_timestamp < limit_timestamp;
            const rt = valid ? rsp_timestamp - ltr_timestamp : null;
            const same = valid ? rsp.same : null;
            if(valid) {
                nback_3_ltr.style.color = "darkgray";
                timestamp.value = rsp_timestamp + nback_config.dur.gray;
            }
        }, { signal: controller.signal });
    }
    await schedule(timestamp, () => finish_prev());
    await schedule(timestamp, () => {
        hide([nback_3_ltr]);
        show([nback_3_finish]);
    });
}
run_nback_3();
const nback_3_finish_btn = nback_3_finish.querySelector("button");
const main = document.querySelector("main");
const pal_instr = document.getElementById("pal-instr");
nback_3_finish_btn.onclick = () => {
    main.style.backgroundColor = "black";
    hide([nback_3]); show([pal_instr]);
};
const pal_instr_ls = [...pal_instr.querySelectorAll("div-cover, div-instr")];
const pal_instr_cover_btn = pal_instr_ls[0].querySelector("button");
const pal_instr_nav = pal_instr.querySelector("nav");
const pal_instr_nav_page = pal_instr_nav.querySelector("span");
const pal_instr_nav_back = pal_instr_nav.querySelectorAll("button")[0];
const pal_instr_nav_next = pal_instr_nav.querySelectorAll("button")[1];
const pal = document.getElementById("pal");
let pal_instr_idx = 0;
pal_instr_cover_btn.onclick = () => {
    pal_instr_idx = 1;
    pal_instr_nav_page.textContent = `1/${pal_instr_ls.length - 1}`;
    hide([pal_instr_ls[0]]);
    show([pal_instr_ls[1], pal_instr_nav]);
};
pal_instr_nav_back.onclick = () => {
    pal_instr_idx = Math.max(0, pal_instr_idx - 1);
    pal_instr_nav_page.textContent = `${pal_instr_idx}/${pal_instr_ls.length - 1}`;
    if(pal_instr_idx === 0) hide([pal_instr_nav]);
    if(pal_instr_idx !== pal_instr_ls.length - 1)
        pal_instr_nav_next.textContent = "下一页";
    hide([pal_instr_ls[pal_instr_idx + 1]]);
    show([pal_instr_ls[pal_instr_idx]]);
};
pal_instr_nav_next.onclick = () => {
    if(pal_instr_idx === pal_instr_ls.length - 1) {
        hide([pal_instr]); show([pal]);
        return;
    }
    pal_instr_idx = Math.min(pal_instr_ls.length - 1, pal_instr_idx + 1);
    pal_instr_nav_page.textContent = `${pal_instr_idx}/${pal_instr_ls.length - 1}`;
    if(pal_instr_idx === pal_instr_ls.length - 1)
        pal_instr_nav_next.textContent = "前往测验";
    hide([pal_instr_ls[pal_instr_idx - 1]]);
    show([pal_instr_ls[pal_instr_idx]]);
};
const pal_cover = pal.querySelector("div-cover");
const pal_cover_btn = pal_cover.querySelector("button");
const pal_msg = pal.querySelector("div-msg");
const pal_msg_title = pal_msg.querySelector("h1");
const pal_msg_desc = pal_msg.querySelector("p");
const pal_grid = pal.querySelector("div-grid");
const pal_btn_ls = pal_grid.querySelectorAll("button");
const pal_ctr = pal_grid.querySelector("div-center");
const pal_ctr_fix = pal_ctr.querySelector("span-fix");
const pal_ctr_img = pal_ctr.querySelector("img");
const pal_finish = pal.querySelector("div-finish");
const pos_map = {
    "top-left":    1, "top":    2, "top-right":    3,
    "left":        4,              "right":        5,
    "bottom-left": 6, "bottom": 7, "bottom-right": 8
};
const pth_ls = [
    "imgs/pal1.png", "imgs/pal2.png", "imgs/pal3.png",
    "imgs/pal4.png", "imgs/pal5.png", "imgs/pal6.png",
    "imgs/pal7.png", "imgs/pal8.png", "imgs/pal9.png",
    "imgs/pal10.png", "imgs/pal11.png", "imgs/pal12.png",
    "imgs/pal13.png", "imgs/pal14.png", "imgs/pal15.png",
    "imgs/pal16.png", "imgs/pal17.png", "imgs/pal18.png",
    "imgs/pal19.png", "imgs/pal20.png", "imgs/pal21.png",
    "imgs/pal22.png", "imgs/pal23.png", "imgs/pal24.png",
    "imgs/pal25.png", "imgs/pal26.png", "imgs/pal27.png",
    "imgs/pal28.png", "imgs/pal29.png", "imgs/pal30.png",
    "imgs/pal31.png", "imgs/pal32.png", "imgs/pal33.png",
    "imgs/pal34.png", "imgs/pal35.png", "imgs/pal36.png",
    "imgs/ctrl.png"
];
async function run_pal() {
    await Promise.all(pth_ls.map(async pth => {
        const img = new Image();
        img.src = pth;
        await img.decode();
    }));
    const timestamp = { value: 0 };
    timestamp.value = await new Promise((resolve) => 
        pal_cover_btn.onclick = e => {
            hide([pal_cover]);
            resolve(e.timeStamp);
        }
    );
    for(const trial of pal_trial_ls) {
        for(const [pos, pth] of Object.entries(trial.sti)) {
            if(pos === "ctrl") continue;
            const btn = pal_btn_ls[pos_map[pos] - 1];
            const img = btn.querySelector("img");
            img.src = pth;
        }
        timestamp.value += pal_config.dur.pause;
        await schedule(timestamp, () => {
            pal_msg_title.textContent = trial.title;
            pal_msg_desc.textContent = trial.desc;
            show([pal_msg]);
        });
        for(const [rnd_idx, rnd] of trial.rnds.entries()) {
            timestamp.value += pal_config.dur.msg;
            await schedule(timestamp, () => hide([pal_msg]));
            timestamp.value += pal_config.dur.pause;
            await schedule(timestamp, () => show([pal_grid, pal_ctr_fix]));
            let hide_prev_img = () => {};
            for(const [pos_idx, pos] of rnd.lrn_ord.entries()) {
                timestamp.value += pal_config.dur.enc;
                await schedule(timestamp, () => {
                    hide_prev_img();
                    const btn = pal_btn_ls[pos_map[pos] - 1];
                    const img = btn.querySelector("img");
                    hide_prev_img = () => hide([img]);
                    show([img]);
                });
            }
            timestamp.value += pal_config.dur.enc;
            await schedule(timestamp, () => hide_prev_img());
            for(const [pos_idx, pos] of rnd.ret_ord.entries()) {
                const pth = trial.sti[pos], ans_idx = pos_map[pos] - 1;
                const ans_btn = pal_btn_ls[ans_idx];
                timestamp.value += pal_config.dur.fix;
                const img_timestamp = await schedule(timestamp, () => {
                    pal_ctr_img.src = pth;
                    pal_btn_ls.forEach(btn => btn.disabled = false);
                    hide([pal_ctr_fix]); show([pal_ctr_img]);
                });
                timestamp.value = img_timestamp + pal_config.dur.rsp_limit;
                const limit_timestamp = timestamp.value;
                const rsp = { idx: null };
                pal_btn_ls.forEach((btn, i) => {
                    btn.onclick = e => {
                        pal_btn_ls.forEach(btn => {
                            btn.onclick = null; 
                            btn.disabled = true;
                        });
                        rsp.idx = i;
                        timestamp.value = e.timeStamp;
                    };
                });
                const fb = ans_btn.querySelector("span");
                await schedule(timestamp, () => {
                    pal_btn_ls.forEach(btn => {
                        btn.onclick = null; 
                        btn.disabled = true;
                    });
                    const rsp_timestamp = timestamp.value;
                    const valid = rsp_timestamp < limit_timestamp;
                    const rt = valid ? rsp_timestamp - img_timestamp : null;
                    const idx = valid ? rsp.idx : null;
                    show([fb]);
                });
                timestamp.value += pal_config.dur.fb;
                await schedule(timestamp, () => {
                    hide([fb, pal_ctr_img]);
                    show([pal_ctr_fix]);
                });
            }
            timestamp.value += pal_config.dur.fix;
            await schedule(timestamp, () => {
                pal_msg_title.textContent = rnd.msg;
                pal_msg_desc.textContent = 
                    (rnd_idx < 2) ? "请记住每个图形的出现位置" : "请记住图形出现的位置及顺序";
                hide([pal_grid, pal_ctr_fix]);
                show([pal_msg]);
            });
        }
        pal_ctr_img.src = trial.sti.ctrl;
        pal_btn_ls.forEach(btn => {
            const img = btn.querySelector("img");
            img.src = pal_ctr_img.src;
        });
        timestamp.value += pal_config.dur.msg;
        await schedule(timestamp, () => {
            pal_msg_title.textContent = trial.ctrl.lrn.title;
            pal_msg_desc.textContent = trial.ctrl.lrn.desc;
        });
        timestamp.value += pal_config.dur.msg;
        await schedule(timestamp, () => hide([pal_msg]));
        timestamp.value += pal_config.dur.pause;
        await schedule(timestamp, () => show([pal_grid, pal_ctr_fix]));
        let hide_prev_img = () => {};
        for(const [pos_idx, pos] of trial.ctrl.ord.entries()) {
            timestamp.value += pal_config.dur.enc;
            await schedule(timestamp, () => {
                hide_prev_img();
                const btn = pal_btn_ls[pos_map[pos] - 1];
                const img = btn.querySelector("img");
                hide_prev_img = () => hide([img]);
                show([img]);
            });
        }
        timestamp.value += pal_config.dur.enc;
        await schedule(timestamp, () => {
            pal_msg_title.textContent = trial.ctrl.ret.title;
            pal_msg_desc.textContent = trial.ctrl.ret.desc;
            hide([pal_grid, pal_ctr_fix]); hide_prev_img();
            show([pal_msg]);
        });
        timestamp.value += pal_config.dur.msg;
        await schedule(timestamp, () => hide([pal_msg]));
        timestamp.value += pal_config.dur.pause;
        await schedule(timestamp, () => show([pal_grid, pal_ctr_fix]));
        for(const [pos_idx, pos] of trial.ctrl.ord.entries()) {
            const ans_idx = pos_map[pos] - 1;
            const ans_btn = pal_btn_ls[ans_idx];
            timestamp.value += pal_config.dur.fix;
            const img_timestamp = await schedule(timestamp, () => {
                pal_btn_ls.forEach(btn => btn.disabled = false);
                hide([pal_ctr_fix]); show([pal_ctr_img]);
            });
            timestamp.value = img_timestamp + pal_config.dur.rsp_limit;
            const limit_timestamp = timestamp.value;
            const rsp = { idx: null };
            pal_btn_ls.forEach((btn, i) => {
                btn.onclick = e => {
                    pal_btn_ls.forEach(btn => {
                        btn.onclick = null;
                        btn.disabled = true;
                    });
                    rsp.idx = i;
                    timestamp.value = e.timeStamp;
                };
            });
            const fb = ans_btn.querySelector("span");
            await schedule(timestamp, () => {
                pal_btn_ls.forEach(btn => {
                    btn.onclick = null; 
                    btn.disabled = true;
                });
                const rsp_timestamp = timestamp.value;
                const valid = rsp_timestamp < limit_timestamp;
                const rt = valid ? rsp_timestamp - img_timestamp : null;
                const idx = valid ? rsp.idx : null;
                show([fb]);
            });
            timestamp.value += pal_config.dur.fb;
            await schedule(timestamp, () => {
                hide([fb, pal_ctr_img]);
                show([pal_ctr_fix]);
            });
        }
        timestamp.value += pal_config.dur.fix;
        await schedule(timestamp, () => hide([pal_grid, pal_ctr_fix]));
    }
    main.style.backgroundColor = "transparent";
    show([pal_finish]);
}
run_pal();