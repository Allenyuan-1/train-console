/* ================= TRAIN CONSOLE · prototype logic ================= */
(function () {
'use strict';

/* ------------------------------- 图标 ------------------------------- */
const ICONS = {
  thermo: '<rect x="10.4" y="2.6" width="3.2" height="10.4" rx="1.6"/><circle cx="12" cy="16.8" r="3" fill="currentColor" stroke="none" opacity=".85"/><path d="M12 11v5.6"/><path d="M16.4 6.4h2M16.4 9.4h1.4M16.4 12.4h2"/>',
  conveyor: '<rect x="2.6" y="9" width="18.8" height="6.6" rx="3.3"/><path d="M9 9.2v6.2M15 9.2v6.2"/><rect x="4" y="4.6" width="4.2" height="2.8" rx=".7" fill="currentColor" stroke="none" opacity=".9"/><rect x="9.9" y="4.6" width="4.2" height="2.8" rx=".7" fill="currentColor" stroke="none" opacity=".9"/><rect x="15.8" y="4.6" width="4.2" height="2.8" rx=".7" fill="currentColor" stroke="none" opacity=".9"/><path d="M3.4 19.6h14"/><path d="M20 19.6l-2.6-1.5M20 19.6l-2.6 1.5"/>',
  ruler: '<rect x="2.6" y="8.2" width="18.8" height="7.6" rx="1.2"/><path d="M6.2 8.2v3M9.4 8.2v2M12.6 8.2v3M15.8 8.2v2M19 8.2v3"/><rect x="9.7" y="9.6" width="4.6" height="4.8" rx=".6" fill="currentColor" stroke="none" opacity=".75"/>',
  accum: '<rect x="2.6" y="4" width="12.4" height="3.2" rx="1"/><rect x="2.6" y="9.6" width="12.4" height="3.2" rx="1"/><rect x="2.6" y="15.2" width="12.4" height="3.2" rx="1"/><path d="M19.4 4.4v14.4"/><path d="M19.4 21l2.4-3.4M19.4 21l-2.4-3.4" />',
  loop: '<path d="M20.2 12a8.2 8.2 0 1 1-2.9-6.3"/><path d="M20.4 2.6v5h-5"/>',
  pie: '<circle cx="12" cy="12" r="9"/><path d="M12 12V3a9 9 0 0 1 7.4 3.9z" fill="currentColor" stroke="none" opacity=".8"/>',
  mem: '<rect x="3" y="7.4" width="18" height="9.2" rx="1.4"/><rect x="5.6" y="9.8" width="6.4" height="4.4" rx=".6" fill="currentColor" stroke="none" opacity=".8"/><path d="M7 4.6v2.6M11 4.6v2.6M15 4.6v2.6M7 16.8v2.6M11 16.8v2.6M15 16.8v2.6"/>',
  kl: '<path d="M2.8 6.4h18.4"/><path d="M12 6.4v3.4"/><path d="M7.8 21h8.4L12 12z" fill="currentColor" stroke="none" opacity=".8"/><circle cx="6.2" cy="4.2" r="1.8"/><circle cx="17.8" cy="4.2" r="1.8" fill="currentColor" stroke="none" opacity=".8"/>',
  gauge: '<path d="M3.4 18.4a8.8 8.8 0 0 1 17.2 0"/><path d="M12 15.2l4.4-5.2"/><circle cx="12" cy="16.4" r="1.5" fill="currentColor" stroke="none"/>',
  dice: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.2"/><circle cx="8.6" cy="8.6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.3" fill="currentColor" stroke="none"/>',
  layers: '<rect x="3" y="9.6" width="12" height="9.4" rx="1.8"/><rect x="6.6" y="6.4" width="12" height="9.4" rx="1.8" opacity=".7"/><rect x="10.2" y="3.2" width="10.6" height="8.4" rx="1.8" opacity=".45"/>',
  ramp: '<path d="M3 20.4h18"/><path d="M4 18.6l4.6-11 4.6 1.8 5 8.6"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6"/><path d="M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8"/>',
  bolt: '<path d="M13.4 2.2 4.6 13.6h6.2l-1.2 8.2 8.8-11.4h-6.2z" fill="currentColor" stroke="none"/>',
  folder: '<path d="M3 7.4A1.6 1.6 0 0 1 4.6 5.8h4.6l2 2.4h8.2A1.6 1.6 0 0 1 21 9.8v8.2a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 18z"/>',
  check: '<path d="M4.5 12.6l5 5L19.5 6.8"/>',
  clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7v5.4l3.4 2"/>',
  arrow: '<path d="M4 12h15"/><path d="M14.4 7l4.8 5-4.8 5"/>'
};
function ic(n, size) {
  const s = size ? ` style="width:${size}px;height:${size}px"` : '';
  return `<svg class="${'ic'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
    stroke-linecap="round" stroke-linejoin="round"${s}>${ICONS[n] || ''}</svg>`;
}

/* ------------------------------- 工具 ------------------------------- */
const $ = s => document.querySelector(s);
const fmtGB = v => v.toFixed(1);
const fmtInt = v => Math.round(v).toLocaleString('en-US');
const fmtK = v => v >= 1e9 ? (v / 1e9).toFixed(2) + ' B' : v >= 1e6 ? (v / 1e6).toFixed(1) + ' M' : fmtInt(v);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => 1 - Math.pow(1 - t, 3);
function toast(msg, ms) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), ms || 1800);
}
function tweenNum(el, from, to, dur, render) {
  const t0 = performance.now();
  cancelAnimationFrame(el._raf);
  const step = now => {
    const p = clamp((now - t0) / dur, 0, 1);
    const v = from + (to - from) * ease(p);
    render(v);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

/* ------------------------------- 状态 ------------------------------- */
const S = {
  connected: false,
  activeTab: 'rl',
  activeAlgo: 'GRPO',
  sel: 'sft',
  running: false,
  auto: true,
  started: false,
  elapsed: 0,
  raf: null,
  lastTs: 0,
  dsOn: 'd1',
  sliceMode: 'ratio',
  datasets: [
    { id: 'd1', name: 'dclm-baseline', files: 'parquet · 42 shards', tokens: 4.2e9, use: 1 },
    { id: 'd2', name: 'sft-mix-v3', files: 'jsonl · 128k 条', tokens: 0.42e9, use: 0.62 },
    { id: 'd3', name: 'hh-rlhf / 自有', files: 'parquet · 2 shards', tokens: 0.11e9, use: 0.35 }
  ],
  modules: [
    {
      id: 'pre', no: 'STAGE 01', title: '预训练', sub: 'Qwen3-8B · full-finetune', method: 'FSDP-2',
      data: 'dclm-baseline', slice: 100, stage: 'pre', status: 'done', progress: 1, planSec: 26, speed: 0, eta: 0,
      mode: 'full', opt8: true, extra: 0, kv: 0, loss: '2.31 → 1.87',
      params: { lr: 6.0e-4, mb: 2, seq: 4096, ckpt: 1 }
    },
    {
      id: 'sft', no: 'STAGE 02', title: 'SFT 指令微调', sub: 'Qwen3-8B-Base → LoRA r=16', method: 'LoRA',
      data: 'sft-mix-v3', slice: 62, stage: 'sft', status: 'ready', progress: 0, planSec: 22, speed: 0, eta: 0,
      mode: 'lora', opt8: false, extra: 0, kv: 0, loss: '',
      params: { lr: 2.0e-4, mb: 2, seq: 4096, rank: 16, ckpt: 1 }
    },
    {
      id: 'dpo', no: 'STAGE 03', title: '偏好对齐 DPO', sub: 'ref: sft-ckpt-12000', method: 'DPO',
      data: 'hh-rlhf / 自有', slice: 35, stage: 'rl', status: 'lock', progress: 0, planSec: 18, speed: 0, eta: 0,
      mode: 'lora', opt8: false, extra: 16, kv: 0,
      params: { beta: 0.1, mb: 2, temp: 1.0, epoch: 1, ckpt: 1 }
    },
    {
      id: 'grpo', no: 'STAGE 04', title: '强化学习 GRPO', sub: 'rollout: vLLM 0.6.3', method: 'GRPO',
      data: 'math-verify-30k', slice: 100, stage: 'rl', status: 'lock', progress: 0, planSec: 24, speed: 0, eta: 0,
      mode: 'lora', opt8: false, extra: 30, kv: 10,
      params: { group: 16, kl: 0.04, temp: 0.9, rollout: 8, mb: 4, ckpt: 1 }
    }
  ]
};

const TABS = [
  { id: 'emb', label: 'EMBEDDING', stage: 'emb' },
  { id: 'pre', label: 'PRE-TRAIN', stage: 'pre' },
  { id: 'sft', label: 'SFT', stage: 'sft' },
  { id: 'rl', label: 'RL', stage: 'rl' }
];
const ALGOS = {
  emb: ['BPE-Merge', 'Word2Vec'],
  pre: ['CLM', 'MLM', 'MoE-CLM', 'CPT'],
  sft: ['LoRA', 'Full-FT', 'QLoRA', 'KD'],
  rl: ['DPO', 'PPO', 'GRPO', 'KTO', 'ORPO']
};
const GPU_BUDGET = 80;

/* --------------------------- 参数元数据 --------------------------- */
const PMETA = {
  lr:    { label: '学习率', icon: 'ramp', min: 1e-7, max: 1e-3, log: true, unit: '', fmt: v => v.toExponential(1).replace('e-0', 'e-'), why: '峰值、warmup 与衰减画在同一条曲线上。跨数量级，滑杆用对数刻度。' },
  mb:    { label: 'Micro-batch', icon: 'conveyor', min: 1, max: 8, step: 1, unit: '', fmt: v => v, why: '显存随 micro-batch 线性增长；等效 batch = micro × accum × 卡数。' },
  seq:   { label: '序列长度', icon: 'ruler', min: 512, max: 8192, step: 512, unit: 'tok', fmt: v => v, why: '注意力显存 ∝ 长度²，不是线性。翻倍即四倍。' },
  rank:  { label: 'LoRA rank', icon: 'layers', min: 4, max: 128, step: 4, unit: '', fmt: v => v, why: '秩↑ 容量↑ 显存↑。r=16 是 8B 模型的经验起点。' },
  beta:  { label: 'β · KL 约束', icon: 'kl', min: 0.01, max: 0.5, step: 0.01, unit: '', fmt: v => v.toFixed(2), why: '越大越贴近参考模型，越保守；太小会 reward hacking。' },
  temp:  { label: '温度', icon: 'thermo', min: 0, max: 2, step: 0.05, unit: '', fmt: v => v.toFixed(2), why: '越高越发散；RL 中升高即提高探索熵，但采样质量下降。' },
  group: { label: '组大小 G', icon: 'loop', min: 2, max: 32, step: 2, unit: '', fmt: v => v, why: 'GRPO 的关键：同一 prompt 采 G 条做组内相对优势，不需要 critic。' },
  kl:    { label: 'KL 系数', icon: 'kl', min: 0, max: 0.2, step: 0.005, unit: '', fmt: v => v.toFixed(3), why: 'RLHF 的缰绳：拉住策略不要偏离参考模型太远。' },
  rollout: { label: 'Rollout n', icon: 'gauge', min: 1, max: 16, step: 1, unit: '', fmt: v => v, why: '每次更新采多少条轨迹，直接决定采样阶段的显存与耗时。' },
  epoch: { label: '轮次', icon: 'clock', min: 1, max: 5, step: 1, unit: '', fmt: v => v, why: '多轮易过拟合，以 eval 曲线为准，不要拍脑袋。' },
  ckpt:  { label: '梯度检查点', icon: 'mem', toggle: true, fmt: v => v ? '开' : '关', why: '激活降 60–70%，训练时间 +20–30%。省显存最划算的一刀。' }
};
const SHOW = { pre: ['lr', 'mb', 'seq', 'ckpt'], sft: ['lr', 'mb', 'seq', 'rank'], dpo: ['beta', 'mb', 'temp', 'epoch'], grpo: ['group', 'kl', 'temp', 'rollout'] };

/* 算法 → 参数模板：换算法就是换这一整组字段 */
const METHOD_TPL = {
  'CLM':      { keys: ['lr', 'mb', 'seq', 'ckpt'], mode: 'full', opt8: true,  extra: 0,  kv: 0,  bits: 16, sub: 'Qwen3-8B · 因果语言模型', params: { lr: 6e-4, mb: 2, seq: 4096, ckpt: 1 } },
  'MLM':      { keys: ['lr', 'mb', 'seq', 'ckpt'], mode: 'full', opt8: true,  extra: 0,  kv: 0,  bits: 16, sub: 'Qwen3-8B · 掩码语言模型', params: { lr: 3e-4, mb: 2, seq: 4096, ckpt: 1 } },
  'MoE-CLM':  { keys: ['lr', 'mb', 'seq', 'ckpt'], mode: 'full', opt8: true,  extra: 8,  kv: 0,  bits: 16, sub: 'Qwen3-8B · MoE 路由', params: { lr: 5e-4, mb: 2, seq: 4096, ckpt: 1 } },
  'CPT':      { keys: ['lr', 'mb', 'seq', 'ckpt'], mode: 'lora', opt8: false, extra: 0,  kv: 0,  bits: 16, sub: '领域自适应 · 继续预训练', params: { lr: 1e-4, mb: 2, seq: 4096, ckpt: 1 } },
  'LoRA':     { keys: ['lr', 'mb', 'seq', 'rank'], mode: 'lora', opt8: false, extra: 0,  kv: 0,  bits: 16, sub: 'Qwen3-8B-Base → LoRA r=16', params: { lr: 2e-4, mb: 2, seq: 4096, rank: 16, ckpt: 1 } },
  'Full-FT':  { keys: ['lr', 'mb', 'seq', 'ckpt'], mode: 'full', opt8: true,  extra: 0,  kv: 0,  bits: 16, sub: 'Qwen3-8B-Base → 全参微调', params: { lr: 1e-5, mb: 1, seq: 4096, ckpt: 1 } },
  'QLoRA':    { keys: ['lr', 'mb', 'seq', 'rank'], mode: 'lora', opt8: true,  extra: 0,  kv: 0,  bits: 4,  sub: 'Qwen3-8B-Base → nf4 4-bit', params: { lr: 3e-4, mb: 2, seq: 4096, rank: 8, ckpt: 1 } },
  'KD':       { keys: ['temp', 'mb', 'epoch', 'ckpt'], mode: 'lora', opt8: false, extra: 16, kv: 0, bits: 16, sub: '教师 logits 蒸馏 · KD', params: { temp: 2.0, mb: 2, epoch: 3, ckpt: 1 } },
  'DPO':      { keys: ['beta', 'mb', 'temp', 'epoch'], mode: 'lora', opt8: false, extra: 16, kv: 0, bits: 16, sub: 'ref: 上游 SFT 权重（冻结）', params: { beta: 0.1, mb: 2, temp: 1.0, epoch: 1, ckpt: 1 } },
  'KTO':      { keys: ['beta', 'mb', 'temp', 'epoch'], mode: 'lora', opt8: false, extra: 16, kv: 0, bits: 16, sub: '单字段反馈 · 无需偏好对', params: { beta: 0.1, mb: 2, temp: 1.0, epoch: 1, ckpt: 1 } },
  'ORPO':     { keys: ['beta', 'mb', 'temp', 'epoch'], mode: 'lora', opt8: false, extra: 0,  kv: 0,  bits: 16, sub: '单阶段对齐 · 省掉 ref 模型', params: { beta: 0.1, mb: 2, temp: 1.0, epoch: 1, ckpt: 1 } },
  'PPO':      { keys: ['group', 'kl', 'temp', 'rollout'], mode: 'lora', opt8: false, extra: 24, kv: 8, bits: 16, sub: 'actor + critic + ref + reward', params: { group: 8, kl: 0.02, temp: 1.0, rollout: 4, mb: 2, ckpt: 1 } },
  'GRPO':     { keys: ['group', 'kl', 'temp', 'rollout'], mode: 'lora', opt8: false, extra: 30, kv: 10, bits: 16, sub: 'rollout: vLLM 0.6.3 · 无 critic', params: { group: 16, kl: 0.04, temp: 0.9, rollout: 8, mb: 4, ckpt: 1 } }
};

/* --------------------------- 显存模型 --------------------------- */
const HW = { P: 8e9, h: 4096, L: 36 };
function calc(m) {
  const p = m.params;
  const trainable = m.mode === 'lora' ? HW.P * 0.006 : HW.P;
  const w = HW.P * ((m.bits === 4) ? 0.55 : 2) / 1e9;
  const g = trainable * 2 / 1e9;
  const o = trainable * (m.opt8 ? 2 : 8) / 1e9;
  const ck = p.ckpt ? 0.35 : 1;
  const act = 34 * (p.mb || 2) * (p.seq || 4096) * HW.h * HW.L / 1e9 * ck;
  const extra = m.extra || 0;
  const kv = m.id === 'grpo' ? (p.group || 16) * 0.62 : (m.kv || 0);
  const total = w + g + o + act + extra + kv;
  return { w, g, o, act, extra, kv, total };
}

/* ============================ 连接层 ============================ */
const PROBE = [
  ['GPU', '8 × NVIDIA A100-SXM4-80GB'],
  ['GPU 占用', '48.2 / 640 GB · 3 个进程'],
  ['拓扑', 'NVLink 全互联 (8×) · PCIe 4.0 x16'],
  ['CPU / 内存', 'AMD EPYC 7742 · 128 核 · 1.0 TB'],
  ['磁盘', '/data 4.0 TB NVMe · 1.8 TB 可用'],
  ['软件栈', 'Py3.11 · Torch 2.4.0+cu121 · fa2 2.6.3'],
  ['网络', 'IB HDR 200Gb/s · 多机可用']
];

function connectFlow() {
  const log = $('#probe-log');
  const btn = $('#btn-connect');
  btn.disabled = true;
  btn.textContent = '正在连接…';
  log.innerHTML = '';
  let i = 0;
  const total = PROBE.length;

  const tick = () => {
    if (i >= total) {
      $('#probe-count').textContent = total + ' / ' + total;
      renderDevice();
      $('#btn-connect').textContent = '重新探测';
      $('#btn-connect').disabled = false;
      $('#cc-foot').classList.remove('hidden');
      renderEnv();
      $('#fingerprint').innerHTML =
        '环境指纹　<b>env-fp 7f3a9c21</b><br>快照时间　<b>2026-12-12 01:44:08</b><br>节点　<b>gpu-node-07.lab:22</b>';
      $('#btn-enter').disabled = false;
      return;
    }
    const [k, v] = PROBE[i];
    const line = document.createElement('div');
    line.className = 'pline';
    line.innerHTML = `<span class="s-run">◐</span><span class="k">${k}</span><span class="v">${v}</span>`;
    log.appendChild(line);
    log.scrollTop = log.scrollHeight;
    $('#probe-count').textContent = (i + 1) + ' / ' + total;
    setTimeout(() => {
      line.querySelector('.s-run').outerHTML = '<span class="s-ok">✓</span>';
    }, 180);
    i++;
    setTimeout(tick, 230 + Math.random() * 120);
  };
  setTimeout(tick, 260);
}

function renderDevice() {
  const box = $('#device-box');
  const loads = [82, 84, 79, 88, 71, 90, 76, 85];
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="dev-head"><span>设备 · 8 × A100 80GB</span><b>48.2 / 640 GB</b></div>
    <div class="gpu-row">${loads.map((l, i) =>
      `<div class="gpu"><i style="height:${l}%"></i><span>${i}</span></div>`).join('')}</div>`;
}

const ENV = [
  ['CUDA_VISIBLE_DEVICES', '0,1,2,3', 'ro'],
  ['NCCL_IB_DISABLE', '0', 'ro'],
  ['HF_HOME', '/data/hf', 'rw'],
  ['OMP_NUM_THREADS', '16', 'rw'],
  ['TOKENIZERS_PARALLELISM', 'false', 'rw'],
  ['PYTORCH_CUDA_ALLOC_CONF', 'expandable_segments:True', 'rw'],
  ['HF_TOKEN', '••••••••a1b2', 'se'],
  ['WANDB_API_KEY', '••••••••9f3c', 'se']
];
function renderEnv() {
  $('#env-table').innerHTML = ENV.map(([k, v, t]) =>
    `<div class="env-row ${t}" data-k="${k}" data-t="${t}"><span class="k">${k}</span><span class="v">${v}</span></div>`
  ).join('');
  $('#env-table').querySelectorAll('.env-row').forEach(row => {
    row.onclick = () => {
      const t = row.dataset.t;
      if (t === 'se') toast('密钥只写不读：明文不会出现在前端，只能重新写入');
      else if (t === 'ro') toast('只读变量：由容器运行时注入，修改需重启会话');
      else toast('可编辑变量：在「环境变量」面板中修改，保存后热生效');
    };
  });
}

/* ============================ 工作台 ============================ */
function renderAll() {
  renderTabs();
  renderLeft();
  renderCards();
  renderRight();
  renderTimeline();
  renderHeader();
  requestAnimationFrame(drawLinks);
}

function renderHeader() {
  $('#server-chip').innerHTML =
    `<span class="dot g"></span><b>gpu-node-07</b>　8×A100 80GB　·　CUDA 12.4`;
  const m = modOf(S.sel);
  const c = calc(m);
  const pct = c.total / GPU_BUDGET;
  const col = pct > 1 ? 'var(--red)' : pct > 0.85 ? 'var(--amber)' : 'var(--txt)';
  $('#top-vram').innerHTML =
    `<div class="n"><span class="k">VRAM</span><span style="color:${col}">${fmtGB(c.total)}/80</span><span style="color:${col}">${(pct * 100).toFixed(0)}%</span></div>
     <div class="minibar"><i style="width:${clamp(pct * 100, 0, 100)}%;background:${pct > 1 ? '#F87171' : '#FBBF24'}"></i></div>`;
  const st = S.running ? '运行中' : (S.started ? '已暂停' : '未开始');
  $('#top-run').innerHTML =
    `<div class="n"><span class="k">RUN</span>
     <span class="dot ${S.running ? 'c' : 'g'}" style="margin-right:5px"></span>
     <span>${st}</span><span>${clock(S.elapsed)}</span></div><div class="minibar"><i style="width:0"></i></div>`;
  $('#btn-run').textContent = S.running ? '暂停' : (S.started ? '继续' : '开始训练');
}

function clock(s0) {
  const s = Math.max(0, s0 || 0);
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = Math.floor(s % 60);
  return [h, m, sec].map(v => String(v).padStart(2, '0')).join(':');
}

function renderTabs() {
  $('#tabs').innerHTML = TABS.map(t =>
    `<div class="tab ${S.activeTab === t.id ? 'on' : ''}" data-t="${t.id}">${t.label}</div>`).join('');
  $('#tabs').querySelectorAll('.tab').forEach(el => {
    el.onclick = () => {
      S.activeTab = el.dataset.t;
      renderTabs(); highlightStage();
    };
  });
  renderAlgos();
}
function renderAlgos() {
  const list = ALGOS[S.activeTab] || [];
  const sel = modOf(S.sel);
  const cur = (sel && sel.stage === S.activeTab) ? sel.method : S.activeAlgo;
  if (!list.includes(cur)) {
    $('#algos').innerHTML = list.map(a =>
      `<div class="algo ${S.activeAlgo === a ? 'on' : ''}" data-a="${a}">${a}</div>`).join('');
  } else {
    $('#algos').innerHTML = list.map(a =>
      `<div class="algo ${cur === a ? 'on' : ''}" data-a="${a}">${a}</div>`).join('');
  }
  $('#algos').querySelectorAll('.algo').forEach(el => {
    el.onclick = () => {
      const a = el.dataset.a;
      const m = modOf(S.sel);
      if (m && m.stage === S.activeTab) {
        if (m.method === a) return;
        setMethod(m.id, a);
      } else {
        S.activeAlgo = a; renderAlgos(); highlightStage();
        toast(`「${a}」属于${stageCN(S.activeTab)}阶段 · 先选中该阶段的模块，点它就能改`);
      }
    };
  });
}
function stageCN(id) {
  const t = TABS.find(x => x.id === id);
  return t ? ({ emb: '词嵌入', pre: '预训练', sft: 'SFT', rl: 'RL' }[t.id] || t.label) : id;
}

/* 换算法 = 换参数模板 */
function setMethod(id, method) {
  const m = modOf(id);
  const tpl = METHOD_TPL[method];
  if (!m || !tpl) { toast('这个算法还没配参数模板'); return; }
  m.method = method;
  m.keys = tpl.keys.slice();
  m.mode = tpl.mode;
  m.opt8 = !!tpl.opt8;
  m.extra = tpl.extra || 0;
  m.kv = tpl.kv || 0;
  m.bits = tpl.bits || 16;
  m.sub = tpl.sub || m.sub;
  m.params = Object.assign({}, tpl.params);
  S.activeAlgo = method;
  S.activeTab = m.stage;
  renderAll();
  toast(`${m.title} → ${method}：参数模板已换，显存重算为 ${fmtGB(calc(m).total)} GB`);
}

/* 卡片上的算法徽章 → 选择器 */
function openMethodPicker(id, anchor) {
  const m = modOf(id);
  const list = ALGOS[m.stage] || [];
  const pop = $('#popover');
  pop.classList.remove('hidden');
  pop.innerHTML = `
    <div class="pop-h"><span style="color:var(--cyan)">${ic('layers')}</span>
      <span class="n">算法</span><span class="k">${m.title}</span></div>
    <div class="m-list">
      ${list.map(a => `<div class="m-opt ${a === m.method ? 'on' : ''}" data-a="${a}">
        <span>${a}</span><b>${a === m.method ? '✓' : ''}</b></div>`).join('')}
    </div>
    <div class="pop-why">换算法 = 换参数模板：字段和默认值整组替换，显存预算立即重算。
      想改别的阶段，先切换顶栏的 Tab。</div>`;
  const r = anchor.getBoundingClientRect(), w = 262, h = pop.offsetHeight || 220;
  let x = clamp(r.left, 10, innerWidth - w - 10), y = r.bottom + 8;
  if (y + h > innerHeight - 12) y = Math.max(12, r.top - h - 8);
  pop.style.left = x + 'px'; pop.style.top = y + 'px';
  pop.querySelectorAll('.m-opt').forEach(el => {
    el.onclick = () => { setMethod(id, el.dataset.a); pop.classList.add('hidden'); };
  });
}
function highlightStage() {
  document.querySelectorAll('.card[data-id]').forEach(c => {
    const mod = modOf(c.dataset.id);
    const match = mod.stage === S.activeTab;
    c.style.filter = match || S.activeTab === 'rl' ? '' : 'saturate(.5) opacity(.72)';
  });
}

/* ---------------- 左栏 ---------------- */
function renderLeft() {
  const mod = modOf(S.sel);
  const ds = S.datasets;
  const cur = ds.find(d => d.name === mod.data) || ds.find(d => d.id === S.dsOn) || ds[0];
  const usedPct = mod.slice;
  const tokens = cur.tokens * usedPct / 100;
  const docs = Math.round(tokens / 2600);
  const ep = (usedPct / 100 * 1.3).toFixed(1);
  S.dsOn = cur.id;

  $('#left').innerHTML = `
  <div class="sec">
    <div class="sec-h"><div class="sec-t">数据资产<span class="sec-sub">DATASETS</span></div>
      <button class="btn ghost sm" id="btn-import">＋ 导入</button></div>
    ${ds.map(d => `
      <div class="ds ${d.id === S.dsOn ? 'on' : ''}" data-d="${d.id}">
        <div class="ds-ic">${ic('db')}</div>
        <div class="ds-main">
          <div class="ds-n">${d.name}</div>
          <div class="ds-s">${d.files}</div>
          <div class="ds-bar"><i style="width:${d.use * 100}%"></i></div>
        </div>
        <div class="ds-tok">${fmtK(d.tokens)}</div>
      </div>`).join('')}
  </div>

  <div class="sec">
    <div class="sec-h"><div class="sec-t">切片<span class="sec-sub">SLICE</span></div></div>
    <div class="seg" id="seg">
      ${[['ratio', '按比例'], ['file', '按文件'], ['token', '按 Token']].map(([k, v]) =>
        `<div class="${S.sliceMode === k ? 'on' : ''}" data-m="${k}">${v}</div>`).join('')}
    </div>
    <div class="slider-row"><span>采样比例</span><b id="pctv">${usedPct} %</b></div>
    <input type="range" id="slice" min="0" max="100" value="${usedPct}">
    <div class="slider-row"><span>0</span><span>100 %</span></div>
    <div class="math">
      <div class="r"><span>切片结果</span><b class="c" id="m-tok">${fmtK(tokens)} tok</b></div>
      <div class="r"><span>样本条数</span><b id="m-doc">${fmtInt(docs)}</b></div>
      <div class="r"><span>折合 epoch</span><b class="g" id="m-ep">≈ ${ep} epoch</b></div>
      <div class="r"><span>写入模块</span><b id="m-mod">${modOf(S.sel).title}</b></div>
    </div>
  </div>

  <div class="sec">
    <div class="sec-h"><div class="sec-t">数据处理</div></div>
    ${[['前缀去重', 1], ['评测集污染检查', 1], ['长度过滤 128~8192', 0]].map(([n, on], i) =>
      `<div class="tg ${on ? 'on' : ''}" data-tg="${i}"><i></i>${n}<span>${on ? '开' : '关'}</span></div>`).join('')}
  </div>

  <div class="sec">
    <div class="sec-h"><div class="sec-t">切片预览<span class="sec-sub">SAMPLE</span></div>
      <span style="font:9px var(--mono);color:var(--dim)">3 条</span></div>
    ${[['求解方程 x²−5x+6=0，并说明判别式…', '2.8k tok · 数学 · 中文'],
      ['Write a function that merges two sorted…', '1.2k tok · 代码 · 英文']].map(([a, b]) => `
      <div class="sample"><div class="t">${a}</div><div class="m">${b}</div></div>`).join('')}
  </div>`;

  $('#btn-import').onclick = openImport;
  $('#seg').querySelectorAll('div').forEach(el => {
    el.onclick = () => {
      S.sliceMode = el.dataset.m; renderLeft();
      toast(`切换为「${el.textContent}」切片：${
        S.sliceMode === 'ratio' ? '整块比例抽样' : S.sliceMode === 'file' ? '按来源勾选文件' : '按 token 区间精确截取'}`);
    };
  });
  $('#slice').oninput = e => {
    const p = +e.target.value;
    cur.use = p / 100;
    mod.slice = p;
    mod.data = cur.name;
    const tk = cur.tokens * p / 100;
    $('#pctv').textContent = p + ' %';
    $('#m-tok').textContent = fmtK(tk) + ' tok';
    $('#m-doc').textContent = fmtInt(Math.round(tk / 2600));
    $('#m-ep').textContent = '≈ ' + (p / 100 * 1.3).toFixed(1) + ' epoch';
    renderCards(); renderRight(); renderHeader();
  };
  $('#left').querySelectorAll('.ds').forEach(el => {
    el.onclick = () => {
      const d = S.datasets.find(x => x.id === el.dataset.d);
      S.dsOn = d.id;
      mod.data = d.name;
      mod.slice = Math.round(d.use * 100);
      renderLeft(); renderCards(); renderHeader();
      toast('已把 ' + d.name + ' 写入 ' + mod.title);
    };
  });
  $('#left').querySelectorAll('.tg').forEach(el => {
    el.onclick = () => { el.classList.toggle('on'); const on = el.classList.contains('on');
      el.querySelector('span').textContent = on ? '开' : '关'; };
  });
}

/* ---------------- 模块卡 ---------------- */
function modOf(id) { return S.modules.find(m => m.id === id); }
const STATUS_TEXT = { done: '已完成', run: '运行中', ready: '就绪', lock: '锁定' };
const STATUS_COLOR = { done: 'var(--green)', run: 'var(--cyan)', ready: 'var(--mut)', lock: 'var(--dim)' };

function cardHTML(m) {
  const col = STATUS_COLOR[m.status];
  const c = calc(m);
  const pct = Math.round(m.progress * 100);
  const keys = m.keys || SHOW[m.id] || SHOW.pre;
  const params = keys.map(k => paramCell(m, k)).join('');
  const foot = m.status === 'run'
    ? `${(3.10 + Math.sin(m.progress * 12) * 0.22).toFixed(2)}k tok/s · ETA ${clock(m.eta)}`
    : m.status === 'done'
      ? `耗时 ${clock(m.planSec * 1.18)} · loss ${m.loss || '—'}`
      : m.status === 'ready'
        ? '上游产物已就绪，等待你按下运行'
        : '上游未完成，产物未解锁';

  return `
  <div class="card ${m.status} ${S.sel === m.id ? 'sel' : ''}" data-id="${m.id}" style="--c:${col}">
    <button class="c-del" data-del="${m.id}" title="删除该阶段">×</button>
    <div class="c-top">
      <div class="c-no">${m.no}</div>
      <div class="pill" style="color:${col};border-color:${col}40;background:${col}12">
        <span class="dot" style="background:${col};box-shadow:none;width:5px;height:5px"></span>${STATUS_TEXT[m.status]}
      </div>
    </div>
    <div class="c-title">${m.title}</div>
    <div class="c-sub">${m.sub}</div>
    <div class="c-method" data-method="${m.id}" title="点击切换算法（会换一整套参数）">${m.method} ▾</div>

    <div class="c-data">
      <div class="row"><span style="width:10px;height:10px;color:${col}">${ic('pie')}</span>
        <span class="nm">${m.data}</span><span>${m.slice}%</span></div>
      <div class="c-slice">
        <i style="width:${m.slice}%"></i>
        ${[25, 50, 75].map(t => `<span class="tick" style="left:${t}%"></span>`).join('')}
      </div>
    </div>

    <div class="params">${params}</div>

    <div class="c-prog">
      <div class="ph">
        <div class="pct">${pct}%</div>
        <div class="st">${m.status === 'run' ? Math.round(m.progress * 12000).toLocaleString() + ' / 12,000 step'
          : m.status === 'done' ? '12,000 / 12,000 step' : '—'}</div>
      </div>
      <div class="bar ${m.status === 'run' ? 'run' : ''}"><i style="width:${pct}%"></i></div>
      <div class="c-foot">${foot}</div>
    </div>
  </div>`;
}

function paramCell(m, k) {
  const meta = PMETA[k];
  const v = m.params[k];
  const val = meta.toggle ? (v ? '开' : '关') : meta.fmt(v);
  return `<div class="pcell" data-p="${k}" data-m="${m.id}">
    <div class="ic">${ic(meta.icon)}</div>
    <div class="tx"><div class="l">${meta.label}</div><div class="v">${val}${meta.unit ? ' ' + meta.unit : ''}</div></div>
  </div>`;
}

function renderCards() {
  const grid = $('#stage-grid');
  const cards = S.modules.map(cardHTML).join('');
  const addCard = `
    <div class="card add" id="add-card">
      <div style="font:26px var(--mono);color:var(--dim)">＋</div>
      <div style="font-size:11px;color:var(--mut)">插入阶段</div>
      <div style="font-size:8.5px;color:var(--dim)">插到「${modOf(S.sel).title}」之后</div>
    </div>`;
  grid.innerHTML = cards + addCard;

  grid.querySelectorAll('.c-del').forEach(el => {
    el.onclick = e => { e.stopPropagation(); deleteModule(el.dataset.del); };
  });
  grid.querySelectorAll('.c-method').forEach(el => {
    el.onclick = e => {
      e.stopPropagation();
      const id = el.dataset.method, mm = modOf(id);
      S.sel = id; S.activeTab = mm.stage;
      if ((ALGOS[mm.stage] || []).includes(mm.method)) S.activeAlgo = mm.method;
      renderCards(); renderTabs(); highlightStage();
      openMethodPicker(id, document.querySelector('.c-method[data-method="' + id + '"]'));
    };
  });
  grid.querySelectorAll('.card[data-id]').forEach(el => {
    el.onclick = e => {
      if (e.target.closest('.pcell') || e.target.closest('.c-del') || e.target.closest('.c-method')) return;
      S.sel = el.dataset.id;
      const m = modOf(S.sel);
      S.activeTab = m.stage;
      if ((ALGOS[m.stage] || []).includes(m.method)) S.activeAlgo = m.method;
      renderAll();
    };
  });
  grid.querySelectorAll('.pcell').forEach(el => {
    el.onclick = e => { e.stopPropagation(); openParam(el.dataset.m, el.dataset.p, el); };
  });
  const add = $('#add-card');
  if (add) add.onclick = openTemplates;
}

/* ---------------- 连线 ---------------- */
function drawLinks() {
  const svg = $('#links');
  const wrap = $('.stage-wrap');
  if (!svg || !wrap) return;
  const box = wrap.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  const cards = [...document.querySelectorAll('.stage-grid .card[data-id]')];
  let out = '';
  for (let i = 0; i < cards.length - 1; i++) {
    const a = cards[i].getBoundingClientRect();
    const b = cards[i + 1].getBoundingClientRect();
    const ax = a.right - box.left, ay = a.top - box.top + a.height / 2;
    const bx = b.left - box.left, by = b.top - box.top + b.height / 2;
    const tgt = modOf(cards[i + 1].dataset.id);
    const col = tgt.status === 'done' ? '#34D399'
      : tgt.status === 'run' ? '#22D3EE'
        : tgt.status === 'ready' ? '#8C9AA8' : '#3a4655';
    if (Math.abs(ay - by) < 6) {
      out += `<path d="M${ax + 4} ${ay}H${bx - 6}" stroke="${col}" stroke-width="1.4" fill="none" opacity=".8"/>
              <path d="M${bx - 8} ${ay - 4}L${bx - 2} ${ay}L${bx - 8} ${ay + 4}" stroke="${col}" stroke-width="1.4" fill="none" opacity=".8"/>`;
    } else {
      const x1 = a.left - box.left + a.width / 2;
      const y1 = a.bottom - box.top;
      const x2 = b.left - box.left + b.width / 2;
      const y2 = b.top - box.top;
      out += `<path d="M${x1} ${y1 + 3}V${y1 + 13}H${x2}V${y2 - 3}" stroke="${col}" stroke-width="1.4"
        fill="none" opacity=".7" stroke-linejoin="round"/>`;
      out += `<path d="M${x2 - 4} ${y2 - 7}L${x2} ${y2 - 1}L${x2 + 4} ${y2 - 7}" stroke="${col}" stroke-width="1.4" fill="none" opacity=".7"/>`;
    }
  }
  svg.innerHTML = out;
}

/* ---------------- 右栏 ---------------- */
const SEGMETA = [
  ['w', '权重', '#22D3EE'], ['g', '梯度', '#60A5FA'], ['o', '优化器', '#A78BFA'],
  ['act', '激活', '#FBBF24'], ['extra', '参考/奖励', '#F472B6'], ['kv', 'KV cache', '#FB7185']
];
function renderRight() {
  const m = modOf(S.sel);
  const c = calc(m);
  const pct = c.total / GPU_BUDGET;
  const col = pct > 1 ? 'var(--red)' : pct > 0.85 ? 'var(--amber)' : 'var(--green)';
  const segs = SEGMETA.filter(([k]) => c[k] > 0.05);

  const fore = S.modules.map(x => {
    const v = calc(x).total;
    const p = v / GPU_BUDGET;
    const cc = p > 1 ? '#F87171' : p > 0.85 ? '#FBBF24' : '#34D399';
    return `<div class="fore"><div class="nm">${x.title}</div>
      <div class="track"><i style="width:${clamp(p * 100, 0, 100)}%;background:${cc}"></i></div>
      <div class="gb" style="color:${cc}">${fmtGB(v)}</div></div>`;
  }).join('');

  const over = c.total > GPU_BUDGET;
  const near = c.total > GPU_BUDGET * 0.85;

  $('#right').innerHTML = `
  <div class="sec">
    <div class="sec-h"><div class="sec-t">设备负载<span class="sec-sub">DEVICE</span></div>
      <span style="font:8.5px var(--mono);color:var(--dim)">预算 80 GB</span></div>
    <div style="font-size:9px;color:var(--dim);margin-top:2px">显存占用 · ${m.title}</div>
    <div class="big"><b id="vram-num" style="color:${col}">${fmtGB(c.total)}</b><span>/ 80 GB</span>
      <span style="margin-left:auto;font:9px var(--mono);color:${col}">${(pct * 100).toFixed(1)} %</span></div>
    <div class="stack">
      ${segs.map(([k, , cc]) => `<i data-k="${k}" style="width:${Math.min(100, c[k] / GPU_BUDGET * 100)}%;background:${cc}"></i>`).join('')}
      <div class="thr" style="left:85%" data-t="阈值 85%"></div>
    </div>
    <div class="legend">
      ${segs.map(([k, nm, cc]) => `<div class="lg-row"><span class="sw" style="background:${cc}"></span>${nm}<b>${fmtGB(c[k])}</b></div>`).join('')}
    </div>
  </div>

  <div class="sec">
    <div class="mrow"><span>GPU 利用率</span><b style="color:var(--green)">${S.running ? 94 + Math.round(Math.random() * 4) : 3} %</b></div>
    <div class="mrow"><span>温度</span><b style="color:var(--amber)">${S.running ? 71 : 43} °C</b></div>
    <div class="mrow"><span>吞吐</span><b style="color:var(--cyan)">${S.running ? '3.14k tok/s' : '0'}</b></div>
    <div class="mrow"><span>余量</span><b style="color:${col}">${fmtGB(Math.max(0, 80 - c.total))} GB</b></div>
  </div>

  <div class="sec">
    <div class="sec-h"><div class="sec-t">负载预演<span class="sec-sub">FORECAST</span></div></div>
    ${fore}
  </div>

  ${over ? `
  <div class="warn">
    <div class="wt">${ic('bolt', 14)}${m.title} 将超限 ${fmtGB(c.total - 80)} GB</div>
    <div class="wd">瓶颈：${c.kv > 0 ? 'rollout 的 KV cache + 参考/奖励模型常驻' : c.extra > 0 ? '参考模型常驻 + 激活' : '优化器状态 + 激活'}。点一下就能降下来。</div>
    <div class="wa">
      <div class="mini r" data-fix="mb">batch ÷ 2</div>
      <div class="mini g" data-fix="ckpt">开检查点</div>
      <div class="mini g" data-fix="opt">8-bit 优化器</div>
    </div>
  </div>` : near ? `
  <div class="warn" style="border-color:rgba(251,191,36,.3);background:rgba(251,191,36,.06)">
    <div class="wt" style="color:var(--amber)">${ic('bolt', 14)}已接近阈值</div>
    <div class="wd" style="color:#e6cf9a">当前 ${fmtGB(c.total)} GB，余量 ${fmtGB(80 - c.total)} GB。再调大 seq 或 batch 就会超。</div>
  </div>` : `
  <div class="warn" style="border-color:rgba(52,211,153,.25);background:rgba(52,211,153,.05)">
    <div class="wt" style="color:var(--green)">${ic('check', 14)}预算安全</div>
    <div class="wd" style="color:#a8d8c4">峰值 ${fmtGB(c.total)} GB · 余量 ${fmtGB(80 - c.total)} GB · 可放心运行。</div>
  </div>`}
  `;

  $('#right').querySelectorAll('[data-fix]').forEach(el => {
    el.onclick = () => applyFix(el.dataset.fix, m);
  });
}
function applyFix(kind, m) {
  if (kind === 'mb') { m.params.mb = Math.max(1, Math.round(m.params.mb / 2)); toast(`micro-batch → ${m.params.mb}`); }
  if (kind === 'ckpt') { m.params.ckpt = 1; toast('已开启梯度检查点：激活 ↓ 65%，耗时 +25%'); }
  if (kind === 'opt') { m.opt8 = true; toast('已切换 8-bit 优化器：优化器状态 ↓ 75%'); }
  renderCards(); renderRight(); renderHeader();
}

/* ---------------- 时间轴 ---------------- */
function renderTimeline() {
  const total = S.modules.reduce((a, m) => a + m.planSec, 0);
  let acc = 0;
  const rows = S.modules.map(m => {
    const left = acc / total * 100, w = m.planSec / total * 100;
    acc += m.planSec;
    const col = m.status === 'done' ? '#34D399' : m.status === 'run' ? '#22D3EE' : m.status === 'ready' ? '#3b4b5e' : '#1d2733';
    const fill = m.progress * w;
    return `<div class="tl-row">
      <div class="tl-nm">${m.title.replace(/\s.*/, '')}</div>
      <div class="tl-track">
        <i style="left:${left}%;width:${w}%;background:${col};opacity:${m.status === 'lock' ? .45 : .28}"></i>
        <i style="left:${left}%;width:${fill}%;background:${col}"></i>
      </div>
      <div class="tl-dur">${m.status === 'done' ? clock(m.planSec * 1.18) : m.status === 'run' ? clock(m.eta) : '—'}</div>
    </div>`;
  }).join('');
  const donePct = (S.elapsed / (total * 1.1) * 100);
  $('#timeline').innerHTML = `
    <div class="tl-head">
      <div><span class="tl-t">运行时间轴</span><span class="tl-s">已运行 ${clock(S.elapsed)} · 预计剩余 ${clock(Math.max(0, total * 1.1 - S.elapsed))}</span></div>
      <span style="font:9px var(--mono);color:var(--dim)">计划 ${clock(total * 1.1)} · 完成 ${clamp(donePct, 0, 100).toFixed(0)}%</span>
    </div>
    ${rows}`;
}

/* ---------------- 参数弹层 ---------------- */
function openParam(mid, key, anchor) {
  const m = modOf(mid), meta = PMETA[key], pop = $('#popover');
  const rect = anchor.getBoundingClientRect();
  pop.classList.remove('hidden');
  const v = m.params[key];

  const body = meta.toggle
    ? `<div class="tg ${v ? 'on' : ''}" id="pop-tg"><i></i>${v ? '开启' : '关闭'}<span></span></div>`
    : `<div class="pop-v"><span id="pop-v">${meta.fmt(v)}</span><small>${meta.unit || ''}</small></div>
       <input type="range" id="pop-s" min="0" max="1000" value="${toSlider(meta, v)}">
       <div class="slider-row"><span>${meta.log ? '1e-7' : meta.min}</span><span>${meta.log ? '1e-3' : meta.max}</span></div>`;

  pop.innerHTML = `
    <div class="pop-h"><span style="color:var(--cyan)">${ic(meta.icon)}</span>
      <span class="n">${meta.label}</span><span class="k">${m.title}</span></div>
    ${body}
    <div class="pop-why">${meta.why}</div>
    <div class="pop-f"><span class="pop-r" id="pop-reset">恢复默认</span>
      <span style="font:9px var(--mono);color:var(--dim)">改完自动重算显存</span></div>`;

  const w = 262, h = pop.offsetHeight || 190;
  let x = rect.left + rect.width / 2 - w / 2;
  let y = rect.bottom + 8;
  x = clamp(x, 10, innerWidth - w - 10);
  if (y + h > innerHeight - 12) y = Math.max(12, rect.top - h - 8);
  pop.style.left = x + 'px'; pop.style.top = y + 'px';

  const apply = () => {
    renderCards(); renderRight(); renderHeader(); renderLeft();
    const live = document.getElementById('pop-v');
    if (live) live.textContent = meta.fmt(m.params[key]);
  };

  const s = $('#pop-s');
  if (s) s.oninput = e => { m.params[key] = fromSlider(meta, +e.target.value); apply(); };
  const tg = $('#pop-tg');
  if (tg) tg.onclick = () => {
    m.params[key] = m.params[key] ? 0 : 1;
    tg.classList.toggle('on', !!m.params[key]);
    tg.innerHTML = `<i></i>${m.params[key] ? '开启' : '关闭'}<span></span>`;
    apply();
  };
  $('#pop-reset').onclick = () => {
    const d = DEFAULT_PARAMS[mid] && DEFAULT_PARAMS[mid][key];
    if (d !== undefined) { m.params[key] = d; apply(); toast('已恢复默认值'); }
  };
}
const DEFAULT_PARAMS = {
  pre: { lr: 6.0e-4, mb: 2, seq: 4096, ckpt: 1 },
  sft: { lr: 2.0e-4, mb: 2, seq: 4096, rank: 16, ckpt: 1 },
  dpo: { beta: 0.1, mb: 2, temp: 1.0, epoch: 1, ckpt: 1 },
  grpo: { group: 16, kl: 0.04, temp: 0.9, rollout: 8, ckpt: 1 }
};
function toSlider(meta, v) {
  if (meta.log) {
    const a = Math.log10(meta.min), b = Math.log10(meta.max);
    return Math.round((Math.log10(v) - a) / (b - a) * 1000);
  }
  return Math.round((v - meta.min) / (meta.max - meta.min) * 1000);
}
function fromSlider(meta, p) {
  const t = p / 1000;
  if (meta.log) {
    const a = Math.log10(meta.min), b = Math.log10(meta.max);
    return Math.pow(10, a + (b - a) * t);
  }
  const raw = meta.min + (meta.max - meta.min) * t;
  return meta.step ? Math.round(raw / meta.step) * meta.step : +raw.toFixed(2);
}
document.addEventListener('click', e => {
  const pop = $('#popover');
  if (!pop.classList.contains('hidden') && !e.target.closest('.popover') && !e.target.closest('.pcell') && !e.target.closest('.c-method')) {
    pop.classList.add('hidden');
  }
});

/* ---------------- 导入 / 模板 弹窗 ---------------- */
function openImport() {
  const modal = $('#modal');
  $('#modal-card').innerHTML = `
    <div class="mc-h">导入数据集</div>
    <div class="mc-s">上传后自动落盘到 HF_HOME，并完成分词与统计——你会立刻看到 token 数。</div>
    <div class="drop" id="drop"><b>点击选择</b> 或拖拽文件到此处<br>
      <span style="font-size:9.5px;color:var(--dim)">支持 .jsonl / .parquet / .txt · 单文件 ≤ 20 GB</span></div>
    <div class="upbar"><i id="upbar"></i></div>
    <div class="uplog" id="uplog">等待文件…</div>`;
  modal.classList.remove('hidden');
  $('#drop').onclick = () => runUpload();
}
function runUpload() {
  const bar = $('#upbar'), log = $('#uplog');
  let p = 0;
  const steps = ['读取文件 2.1 GB…', '切分 42 shards…', '分词中 1.24M tok/s…', '统计完成'];
  const t = setInterval(() => {
    p += 4 + Math.random() * 7;
    if (p > 100) p = 100;
    bar.style.width = p + '%';
    log.textContent = steps[Math.min(3, Math.floor(p / 26))];
    if (p >= 100) {
      clearInterval(t);
      setTimeout(() => {
        const id = 'd' + (S.datasets.length + 1);
        S.datasets.push({ id, name: 'math-verify-30k', files: 'jsonl · 1 shard · 新', tokens: 0.31e9, use: 1 });
        S.dsOn = id;
        $('#modal').classList.add('hidden');
        renderLeft(); toast('已导入 math-verify-30k · 0.31 B tokens');
      }, 420);
    }
  }, 90);
}
function openTemplates() {
  const modal = $('#modal');
  const pred = modOf(S.sel);
  $('#modal-card').innerHTML = `
    <div class="mc-h">插入阶段</div>
    <div class="mc-s">将插到「${pred.title}」之后 · 自动继承它的数据集切片、tokenizer 与 checkpoint。</div>
    ${[['继续预训练', 'CPT · 领域自适应', 'cpt'], ['ORPO', '偏好对齐 · 单阶段', 'orpo'], ['模型蒸馏', 'Distill · logits KD', 'kd']]
      .map(([n, d, k]) => `<div class="ds" data-tpl="${k}" style="margin-bottom:6px">
        <div class="ds-ic">${ic('layers')}</div>
        <div class="ds-main"><div class="ds-n">${n}</div><div class="ds-s">${d}</div></div>
        <div class="ds-tok">→</div></div>`).join('')}
    <div style="font-size:9px;color:var(--dim);margin-top:12px;line-height:1.7">
      规则：插入点之后的阶段一律回到「锁定」——上游产物变了，下游必须重算。
      想插到别处，先点选那张卡片。</div>`;
  modal.classList.remove('hidden');
  $('#modal-card').querySelectorAll('[data-tpl]').forEach(el => {
    el.onclick = () => { addModule(el.dataset.tpl, pred.id); $('#modal').classList.add('hidden'); };
  });
}
function renumber() {
  S.modules.forEach((m, i) => { m.no = 'STAGE ' + String(i + 1).padStart(2, '0'); });
}
function addModule(kind, afterId) {
  const tpl = {
    cpt: { title: '继续预训练', method: 'CPT', stage: 'pre', keys: ['lr', 'mb', 'seq', 'ckpt'], mode: 'lora', extra: 0, kv: 0, params: { lr: 1.0e-4, mb: 2, seq: 4096, ckpt: 1 } },
    orpo: { title: 'ORPO 对齐', method: 'ORPO', stage: 'rl', keys: ['beta', 'mb', 'temp', 'epoch'], mode: 'lora', extra: 0, kv: 0, params: { beta: 0.1, mb: 2, temp: 1.0, epoch: 1, ckpt: 1 } },
    kd: { title: '模型蒸馏', method: 'KD', stage: 'sft', keys: ['temp', 'mb', 'epoch', 'ckpt'], mode: 'lora', extra: 16, kv: 0, params: { temp: 2.0, mb: 2, epoch: 3, ckpt: 1 } }
  }[kind];
  const pred = modOf(afterId) || S.modules[S.modules.length - 1];
  const at = S.modules.indexOf(pred) + 1;
  if (S.modules.slice(at).some(x => x.status === 'run')) {
    toast('下游正在训练，先暂停再加'); return;
  }
  const mod = {
    id: 'm' + Date.now().toString().slice(-6),
    no: '', title: tpl.title, sub: '继承「' + pred.title + '」产物',
    method: tpl.method, data: pred.data, slice: pred.slice,
    stage: tpl.stage, keys: tpl.keys,
    status: pred.status === 'done' ? 'ready' : 'lock',
    progress: 0, planSec: 15, speed: 0, eta: 0,
    mode: tpl.mode, opt8: false, extra: tpl.extra, kv: tpl.kv,
    params: Object.assign({}, tpl.params)
  };
  S.modules.splice(at, 0, mod);
  for (let i = at + 1; i < S.modules.length; i++) {
    if (S.modules[i].status === 'ready') S.modules[i].status = 'lock';
  }
  renumber();
  S.sel = mod.id;
  renderAll();
  requestAnimationFrame(drawLinks);
  toast('已在「' + pred.title + '」之后插入：' + tpl.title);
}

function deleteModule(id) {
  const m = modOf(id);
  if (!m) return;
  if (S.modules.length <= 1) { toast('至少要保留一个阶段'); return; }
  if (m.status === 'run') { toast('运行中的阶段不能删除，先按暂停'); return; }
  const idx = S.modules.indexOf(m);
  if (S.modules.slice(idx + 1).some(x => x.status === 'run')) {
    toast('下游正在训练，先暂停再删'); return;
  }
  S.modules.splice(idx, 1);
  let relock = 0;
  for (let i = idx; i < S.modules.length; i++) {
    if (S.modules[i].status === 'done' || S.modules[i].status === 'ready') {
      S.modules[i].status = 'lock'; S.modules[i].progress = 0; relock++;
    }
  }
  renumber();
  if (S.sel === id) S.sel = S.modules[Math.max(0, idx - 1)].id;
  renderAll();
  requestAnimationFrame(drawLinks);
  toast(relock
    ? `已删除「${m.title}」，下游 ${relock} 个阶段回到锁定`
    : `已删除「${m.title}」`);
}

/* ---------------- 训练模拟 ---------------- */
function startRun() {
  if (S.running) { pauseRun(); return; }
  const next = S.modules.find(m => m.status === 'ready') ||
    S.modules.find(m => m.status === 'run') ||
    S.modules.find(m => m.status === 'lock');
  if (!next) { toast('所有阶段已完成'); return; }
  if (next.status === 'lock') {
    // 允许跳步：直接解锁并运行
    next.status = 'ready';
  }
  S.sel = next.id;
  next.status = 'run';
  next.eta = next.planSec * 0.85;
  S.running = true; S.started = true;
  S.lastTs = performance.now();
  renderAll();
  schedule();
  toast('开始训练：' + next.title);
}
function schedule() {
  cancelAnimationFrame(S.raf);
  S.raf = requestAnimationFrame(tickRun);
}
function pauseRun() {
  S.running = false;
  cancelAnimationFrame(S.raf);
  renderAll();
  toast('已暂停');
}
function tickRun(ts) {
  if (!S.running) return;
  const dt = clamp((ts - S.lastTs) / 1000, 0, 0.25);
  S.lastTs = ts;
  S.elapsed += dt;

  const m = S.modules.find(x => x.status === 'run');
  if (!m) {
    if (S.pending) { schedule(); return; }
    S.running = false; renderAll(); return;
  }
  const rate = (1 / (m.planSec * 1.18)) * (0.86 + Math.random() * 0.3);
  m.progress = clamp(m.progress + rate * dt, 0, 1);
  m.eta = Math.max(0, (1 - m.progress) * m.planSec * 1.18);

  if (m.progress >= 1) {
    m.status = 'done';
    m.loss = '2.31 → 1.87';
    const idx = S.modules.indexOf(m);
    const nx = S.modules[idx + 1];
    if (nx && nx.status === 'lock') nx.status = 'ready';
    renderAll();
    if (nx && S.auto) {
      S.pending = true;
      setTimeout(() => {
        S.pending = false;
        if (!S.running) return;
        S.sel = nx.id; nx.status = 'run'; nx.eta = nx.planSec * 0.85;
        S.lastTs = performance.now();
        renderAll(); toast('上游完成 → ' + nx.title + ' 解锁并开始');
      }, 800);
    } else if (!nx) {
      S.running = false; toast('全部阶段完成 🎉', 3000); renderAll(); return;
    } else {
      S.running = false; renderAll(); return;
    }
    S.lastTs = performance.now();
    schedule();
    return;
  }

  // 局部更新，避免整页重绘抖动
  const card = document.querySelector(`.card[data-id="${m.id}"]`);
  if (card) {
    const pct = Math.round(m.progress * 100);
    card.querySelector('.pct').textContent = pct + '%';
    card.querySelector('.bar i').style.width = pct + '%';
    card.querySelector('.st').textContent = Math.round(m.progress * 12000).toLocaleString() + ' / 12,000 step';
    card.querySelector('.c-foot').textContent =
      `${(3.10 + Math.sin(m.progress * 12) * 0.22).toFixed(2)}k tok/s · ETA ${clock(m.eta)}`;
  }
  const tl = document.querySelectorAll('.tl-track');
  const i = S.modules.indexOf(m);
  if (tl[i]) {
    const total = S.modules.reduce((a, x) => a + x.planSec, 0);
    let acc = 0; for (let k = 0; k < i; k++) acc += S.modules[k].planSec;
    const left = acc / total * 100, w = m.planSec / total * 100;
    tl[i].children[1].style.width = (m.progress * w) + '%';
  }
  if (document.querySelector('#top-run')) {
    var _sp=$('#top-run').querySelectorAll('.n span'); _sp[_sp.length-1].textContent = clock(S.elapsed);
  }
  const tn = $('#timeline .tl-s');
  if (tn) {
    const total = S.modules.reduce((a, x) => a + x.planSec, 0);
    tn.textContent = `已运行 ${clock(S.elapsed)} · 预计剩余 ${clock(Math.max(0, total * 1.1 - S.elapsed))}`;
  }
  schedule();
}

/* ---------------- 绑定 ---------------- */
$('#btn-connect').onclick = connectFlow;
$('#btn-enter').onclick = () => {
  S.connected = true;
  $('#connect').classList.add('hidden');
  $('#app').classList.remove('hidden');
  renderAll();
  setTimeout(() => { renderCards(); drawLinks(); }, 120);
  toast('已进入工作台 · 拖动参数或点「开始训练」试试');
};
$('#btn-run').onclick = startRun;
$('#btn-run2').onclick = startRun;
$('#btn-pause').onclick = pauseRun;
$('#btn-add').onclick = openTemplates;
$('#btn-env').onclick = () => {
  const modal = $('#modal');
  $('#modal-card').innerHTML = `
    <div class="mc-h">环境变量</div>
    <div class="mc-s">只读项由运行时注入；密钥只写不读，界面只显示末四位指纹。</div>
    ${ENV.map(([k, v, t]) => `<div class="env-row ${t}" style="margin-bottom:4px">
      <span class="k" style="width:190px">${k}</span><span class="v">${v}</span></div>`).join('')}
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
      <button class="btn ghost sm" id="env-close">关闭</button>
      <button class="btn primary sm" id="env-save">保存并生效</button></div>`;
  modal.classList.remove('hidden');
  $('#env-close').onclick = () => modal.classList.add('hidden');
  $('#env-save').onclick = () => { modal.classList.add('hidden'); toast('环境变量已保存 · 4 项热生效'); };
};
$('#modal').onclick = e => { if (e.target.id === 'modal') e.target.classList.add('hidden'); };
addEventListener('resize', () => requestAnimationFrame(drawLinks));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#modal').classList.add('hidden'); $('#popover').classList.add('hidden'); }
});

/* ---------------- 启动 ---------------- */
renderEnv();

function quickConnect() {
  $('#probe-log').innerHTML = PROBE.map(([k, v]) =>
    `<div class="pline"><span class="s-ok">✓</span><span class="k">${k}</span><span class="v">${v}</span></div>`).join('');
  $('#probe-count').textContent = PROBE.length + ' / ' + PROBE.length;
  renderDevice();
  $('#cc-foot').classList.remove('hidden');
  renderEnv();
  $('#fingerprint').innerHTML =
    '环境指纹　<b>env-fp 7f3a9c21</b><br>快照时间　<b>2026-12-12 01:44:08</b><br>节点　<b>gpu-node-07.lab:22</b>';
  $('#btn-enter').disabled = false;
}

if (location.hash.indexOf('#demo') === 0) {
  quickConnect();
  $('#btn-enter').click();
  if (location.hash === '#demo-run') setTimeout(() => $('#btn-run').click(), 700);
  if (location.hash === '#demo-pop') setTimeout(() => document.querySelector('.pcell').click(), 700);
} else if (location.hash === '#connect') {
  // 停在连接页，方便演示探测过程
}

})();







