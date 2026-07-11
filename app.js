// 밝은세상안과 · 렌즈 이해 도우미
// Standalone reimplementation of 렌즈이해도우미.dc.html (no design-tool runtime dependency).

const QUESTIONS = [
  { id: "drive", title: "평소 운전을 얼마나 하시나요?", help: "야간 운전 여부는 렌즈 선택에서 특히 중요합니다.",
    options: [
      { key: "none", label: "거의 하지 않는다" },
      { key: "day", label: "가끔, 주로 낮에만 한다" },
      { key: "often", label: "자주 운전한다 (주간 위주)" },
      { key: "night", label: "야간 운전도 자주 한다", desc: "퇴근길·장거리 등" },
    ]},
  { id: "glare", title: "밤에 불빛이 번져 보이는 것에 민감한 편이신가요?", help: "가로등·헤드라이트가 퍼져 보이는 느낌을 말합니다.",
    options: [
      { key: "low", label: "별로 신경 쓰지 않는다" },
      { key: "mid", label: "보통이다" },
      { key: "high", label: "매우 민감하고 불편하다" },
    ]},
  { id: "near", title: "스마트폰·책 등 가까운 곳을 보는 시간은 어느 정도인가요?", help: null,
    options: [
      { key: "short", label: "짧은 편이다" },
      { key: "mid", label: "보통이다" },
      { key: "long", label: "긴 편이다" },
      { key: "allday", label: "하루 종일 가까운 것을 본다" },
    ]},
  { id: "mid", title: "컴퓨터·태블릿 등 중간 거리 작업은 얼마나 하시나요?", help: "모니터를 보는 사무·취미 활동 등입니다.",
    options: [
      { key: "rare", label: "거의 없다" },
      { key: "some", label: "보통이다" },
      { key: "much", label: "많은 편이다" },
    ]},
  { id: "outdoor", title: "골프·등산·산책 등 야외활동은 얼마나 하시나요?", help: null,
    options: [
      { key: "rare", label: "거의 하지 않는다" },
      { key: "some", label: "가끔 한다" },
      { key: "often", label: "자주 즐긴다" },
    ]},
  { id: "glasses", title: "현재 안경(돋보기 포함)을 어떻게 쓰고 계신가요?", help: null,
    options: [
      { key: "none", label: "거의 쓰지 않는다" },
      { key: "reading", label: "돋보기(근거리)만 쓴다" },
      { key: "distance", label: "멀리 볼 때만 쓴다" },
      { key: "always", label: "항상 쓴다 (다초점·원근 겸용 등)" },
    ]},
  { id: "freedom", title: "수술 후 안경을 최대한 벗고 생활하고 싶으신가요?", help: null,
    options: [
      { key: "low", label: "꼭 벗지 않아도 괜찮다" },
      { key: "mid", label: "가능하면 줄이고 싶다" },
      { key: "high", label: "최대한 벗고 싶다" },
    ]},
  { id: "work", title: "직업이나 취미상 정밀한 근거리 작업을 하시나요?", help: "바느질, 세밀한 손작업, 작은 글씨 읽기 등입니다.",
    options: [
      { key: "no", label: "아니다" },
      { key: "some", label: "가끔 한다" },
      { key: "often", label: "자주 한다" },
    ]},
  { id: "adapt", title: "새로운 것에 적응하는 데 시간이 걸리는 편이신가요?", help: null,
    options: [
      { key: "fast", label: "금방 적응하는 편이다" },
      { key: "mid", label: "보통이다" },
      { key: "slow", label: "오래 걸리는 편이다" },
    ]},
  { id: "expect", title: "수술 후 가장 기대하는 점은 무엇인가요?", help: "하나만 골라 주세요.",
    options: [
      { key: "drive", label: "운전이 편했으면 좋겠다" },
      { key: "near", label: "스마트폰·책이 편했으면 좋겠다" },
      { key: "free", label: "안경을 최대한 벗었으면 좋겠다" },
      { key: "clear", label: "전반적으로 선명했으면 좋겠다" },
    ]},
];

const LENSES = [
  { id: "mono", name: "단초점 렌즈", badge: "기본 유형", term: "한 가지 거리에 초점을 맞추는 렌즈 (주로 원거리)",
    accent: "var(--label-neutral)", tint: "rgba(112,115,124,.08)",
    bars: [{ label: "원거리", pct: "95%" }, { label: "중간", pct: "32%" }, { label: "근거리", pct: "16%" }],
    attrs: [
      { k: "선명한 거리", v: "한 거리 (주로 원거리)" },
      { k: "안경 의존도", v: "특정 거리 안경 필요" },
      { k: "야간 빛번짐", v: "적은 편" },
      { k: "적응 난이도", v: "쉬운 편" },
    ],
    forWhom: "한 가지 거리(예: 운전)만 선명하면 충분하고, 안경 착용에 거부감이 적으신 분" },
  { id: "edof", name: "연속초점 렌즈", badge: "EDOF (연속초점)", term: "원거리에서 중간 거리까지 초점을 이어 주는 렌즈",
    accent: "var(--primary-normal)", tint: "rgba(51,102,255,.08)",
    bars: [{ label: "원거리", pct: "92%" }, { label: "중간", pct: "80%" }, { label: "근거리", pct: "55%" }],
    attrs: [
      { k: "선명한 거리", v: "원거리 ~ 중간 연속" },
      { k: "안경 의존도", v: "근거리는 일부 필요" },
      { k: "야간 빛번짐", v: "적은 ~ 중간" },
      { k: "적응 난이도", v: "보통" },
    ],
    forWhom: "야간 운전이 잦아 빛번짐이 걱정되지만, 안경 의존도는 줄이고 싶으신 분" },
  { id: "trifocal", name: "다초점 렌즈", badge: "3초점 (다초점)", term: "원·중간·근거리 모두에 초점을 맞추는 렌즈",
    accent: "var(--primary-strong)", tint: "rgba(51,102,255,.1)",
    bars: [{ label: "원거리", pct: "90%" }, { label: "중간", pct: "86%" }, { label: "근거리", pct: "88%" }],
    attrs: [
      { k: "선명한 거리", v: "원·중간·근거리" },
      { k: "안경 의존도", v: "대부분 불필요 지향" },
      { k: "야간 빛번짐", v: "상대적으로 있을 수 있음" },
      { k: "적응 난이도", v: "개인차 있음" },
    ],
    forWhom: "안경에서 최대한 벗어나 근거리까지 편하게 보고 싶고, 빛번짐 적응 가능성을 감안하시는 분" },
];

const COSTS = [
  { name: "단초점 렌즈", desc: "백내장 수술 급여 항목과 함께 진행되는 기본 유형입니다.", tag: "건강보험 급여 구간", tagColor: "var(--green-40)", tagBg: "var(--green-95)" },
  { name: "연속초점(EDOF) 렌즈", desc: "프리미엄 렌즈로 비급여이며, 상담 시 정확히 안내됩니다.", tag: "비급여 · 상담 시 안내", tagColor: "var(--primary-normal)", tagBg: "rgba(51,102,255,.08)" },
  { name: "다초점(3초점) 렌즈", desc: "프리미엄 렌즈로 비급여이며, 유형·검사 결과에 따라 차이가 있습니다.", tag: "비급여 · 상담 시 안내", tagColor: "var(--primary-normal)", tagBg: "rgba(51,102,255,.08)" },
];

const LENS_NAME = { mono: "단초점 렌즈", edof: "연속초점(EDOF) 렌즈", trifocal: "다초점(3초점) 렌즈" };
const LENS_ICON = { mono: "circle", edof: "circle-dot", trifocal: "circle-point" };
const FZ = [1, 1.18, 1.38];
const STAGE_ORDER = { summary: 0, compare: 1, cost: 2, book: 3 };
const STAGE_LABELS = ["생활 문진", "렌즈 비교", "비용 안내", "상담 예약"];

class App {
  constructor(root) {
    this.root = root;
    this.state = {
      screen: "intro", qIndex: 0, answers: {}, fzLevel: 0,
      interest: null, saved: false, booked: false,
      bName: "", bPhone: "", bTime: "",
    };
    root.addEventListener("click", (e) => this.onClick(e));
    root.addEventListener("input", (e) => this.onInput(e));
    this.render();
  }

  setState(patch) {
    Object.assign(this.state, patch);
    this.render();
  }

  scrollTop() { try { window.scrollTo(0, 0); } catch (e) {} }

  onClick(e) {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    const action = t.getAttribute("data-action");
    const arg = t.getAttribute("data-arg");
    if (typeof this[action] === "function") this[action](arg);
  }

  onInput(e) {
    const t = e.target.closest("[data-field]");
    if (!t) return;
    const field = t.getAttribute("data-field");
    this.state[field] = t.value;
    // avoid full re-render (loses focus) — only sync state
  }

  // ---- navigation ----
  goHome() { this.setState({ screen: "intro" }); this.scrollTop(); }
  go(screen) { this.setState({ screen }); this.scrollTop(); }
  startQuiz() { this.setState({ screen: "quiz", qIndex: 0 }); this.scrollTop(); }
  select(key) {
    const q = QUESTIONS[this.state.qIndex];
    this.state.answers = { ...this.state.answers, [q.id]: key };
    this.render();
    setTimeout(() => this.next(), 240);
  }
  next() {
    if (this.state.qIndex < QUESTIONS.length - 1) this.state.qIndex += 1;
    else this.state.screen = "summary";
    this.render();
    this.scrollTop();
  }
  prev() {
    if (this.state.qIndex > 0) { this.state.qIndex -= 1; this.render(); }
    else this.setState({ screen: "intro" });
    this.scrollTop();
  }
  restart() {
    this.setState({ screen: "intro", qIndex: 0, answers: {}, interest: null, booked: false, saved: false, bName: "", bPhone: "", bTime: "" });
    this.scrollTop();
  }
  setInterest(id) { this.setState({ interest: id }); }
  saveResult() { this.setState({ saved: true }); }
  shareKakao() { this.setState({ saved: true }); }
  submitBooking() {
    if (this.state.bName.trim() && this.state.bPhone.trim()) { this.state.booked = true; this.render(); this.scrollTop(); }
  }
  setFz(l) { this.setState({ fzLevel: Number(l) }); }

  // ---- derived data ----
  deriveProfile() {
    const a = this.state.answers;
    const tags = [];
    let drive = "정보 없음";
    if (a.drive === "night") drive = "야간 운전 잦음";
    else if (a.drive === "often") drive = "주간 운전 많음";
    else if (a.drive === "day") drive = "가끔 주간 운전";
    else if (a.drive === "none") drive = "운전 거의 안 함";
    tags.push({ label: "운전 습관", value: drive, icon: "circle-info" });

    let near = "보통";
    if (a.near === "allday" || a.near === "long" || a.work === "often") near = "근거리 작업 많음";
    else if (a.near === "short" && a.work === "no") near = "근거리 적은 편";
    tags.push({ label: "가까운 곳 사용", value: near, icon: "book" });

    let out = "보통";
    if (a.outdoor === "often") out = "야외활동 활발";
    else if (a.outdoor === "rare") out = "야외활동 적음";
    tags.push({ label: "야외활동", value: out, icon: "compass" });

    let free = "보통";
    if (a.freedom === "high") free = "탈안경 희망 높음";
    else if (a.freedom === "low") free = "탈안경 희망 낮음";
    tags.push({ label: "안경 벗기 희망", value: free, icon: "eye" });

    const q = [];
    q.push("제 눈 상태(백내장 정도, 난시 등)에서 무리 없는 방식은 무엇인가요?");
    if (a.drive === "night" || a.glare === "high") q.push("야간 운전이 잦은 편인데, 렌즈에 따라 빛번짐이 제 생활에 얼마나 영향을 줄 수 있나요?");
    if (a.near === "allday" || a.near === "long" || a.work === "often") q.push("가까운 곳을 보는 시간이 많은데, 어떤 유형이 근거리에서 편할까요?");
    if (a.freedom === "high") q.push("안경을 최대한 벗고 싶은데, 현실적으로 어느 정도까지 기대할 수 있나요?");
    if (a.adapt === "slow") q.push("새로운 렌즈에 적응하는 데 저는 시간이 걸리는 편인데 괜찮을까요?");
    return { tags, consult: q.slice(0, 4) };
  }

  // ---- render ----
  render() {
    const s = this.state;
    this.root.style.setProperty("--fz", FZ[s.fzLevel]);
    this.root.innerHTML =
      this.renderHeader() +
      `<main style="max-width:${this.mainMax()}">${this.renderBody()}</main>` +
      this.renderFooter();
    this.restoreBookingInputs();
  }

  restoreBookingInputs() {
    const s = this.state;
    const map = { bName: "성함", bPhone: "연락처", bTime: "희망 상담 시간대" };
    ["bName", "bPhone", "bTime"].forEach((f) => {
      const el = this.root.querySelector(`[data-field="${f}"]`);
      if (el) el.value = s[f];
    });
  }

  mainMax() {
    const screen = this.state.screen;
    if (screen === "compare") return "1120px";
    if (screen === "cost" || screen === "book" || screen === "summary") return "860px";
    return "760px";
  }

  renderHeader() {
    return `
    <header class="app-header">
      <button class="brand" data-action="goHome">
        <span class="brand-mark">${icon("telescope", 22)}</span>
        <span class="brand-text">
          <span class="brand-title" style="display:block">밝은세상안과 · 렌즈 이해 도우미</span>
          <span class="brand-sub" style="display:block">내원 전, 상담을 준비하는 교육 도구</span>
        </span>
      </button>
      <div class="fz-control" title="글자 크기 조절">
        <span class="fz-label">글자 크기</span>
        ${[0, 1, 2].map((l) => `<button class="fz-btn${this.state.fzLevel === l ? " active" : ""}" style="font-size:${14 + l * 2}px" data-action="setFz" data-arg="${l}">${"가" + (l > 0 ? "+".repeat(l) : "")}</button>`).join("")}
      </div>
      <a href="tel:02-3443-0880" class="call-btn">${icon("phone-fill", 20)}<span>전화 상담 02-3443-0880</span></a>
    </header>`;
  }

  renderFooter() {
    return `
    <footer class="app-footer">
      <p>본 정보는 의학적 진단·처방을 대체하지 않는 <b>교육용 참고 자료</b>입니다. 백내장 유무·수술 적합성·렌즈 선택 등 최종 판단은 반드시 전문의 상담을 통해 이루어집니다.</p>
    </footer>`;
  }

  renderStages() {
    const cur = STAGE_ORDER[this.state.screen];
    if (cur === undefined) return "";
    return `<div class="stages">${STAGE_LABELS.map((label, i) => {
      const done = i < cur, active = i === cur;
      const cls = active ? "stage active" : done ? "stage done" : "stage";
      return `<div class="${cls}"><span class="stage-dot">${done ? "✓" : i + 1}</span><span>${label}</span></div>`;
    }).join("")}</div>`;
  }

  alert(status, title, text) {
    const iconName = status === "cautionary" ? "warning" : status === "positive" ? "circle-check-fill" : "circle-info";
    return `<div class="alert ${status}">
      <span class="alert-icon">${icon(iconName, 20)}</span>
      <div class="alert-body">${title ? `<div class="alert-title">${title}</div>` : ""}<div class="alert-text">${text}</div></div>
    </div>`;
  }

  renderBody() {
    const s = this.state;
    switch (s.screen) {
      case "intro": return this.renderIntro();
      case "quiz": return this.renderStages() + this.renderQuiz();
      case "summary": return this.renderStages() + this.renderSummary();
      case "compare": return this.renderStages() + this.renderCompare();
      case "cost": return this.renderStages() + this.renderCost();
      case "book": return this.renderStages() + this.renderBook();
      default: return "";
    }
  }

  renderIntro() {
    return `
    <div class="screen-intro">
      <div class="intro-card">
        <div class="intro-badge">${icon("clock", 16)}<span>3분 소요 · 회원가입 없이 진행</span></div>
        <h1 class="intro-h1">백내장·노안 수술 상담,<br>준비된 질문으로 시작하세요</h1>
        <p class="intro-p">인공수정체(눈 속에 넣는 인공렌즈) 종류가 많아 막막하셨죠. 몇 가지 생활 질문에 답하면, 진료실에서 <b>무엇을 물어봐야 할지</b> 정리해 드립니다.</p>
        <div class="intro-steps">
          <div class="intro-step"><div class="intro-step-label">STEP 1</div><div class="intro-step-title">생활습관 문진</div><div class="intro-step-desc">운전·독서 등 내 생활 정리</div></div>
          <div class="intro-step"><div class="intro-step-label">STEP 2</div><div class="intro-step-title">렌즈 유형 비교</div><div class="intro-step-desc">유형별 차이를 쉽게 이해</div></div>
          <div class="intro-step"><div class="intro-step-label">STEP 3</div><div class="intro-step-title">상담 예약·문의</div><div class="intro-step-desc">결과지 들고 준비된 상담</div></div>
        </div>
        <button class="intro-cta" data-action="startQuiz">문진 시작하기 ${icon("arrow-right", 22)}</button>
      </div>
      <div style="margin-top:16px">
        ${this.alert("info", "이 도구가 하는 일과 하지 않는 일", "이 앱은 <b>특정 렌즈를 추천하거나 처방하지 않습니다.</b> 진단·의학적 판단을 대체하지 않는 <b>교육용 참고 정보</b>이며, 최종 결정은 반드시 전문의 상담을 통해 이루어집니다.")}
      </div>
    </div>`;
  }

  renderQuiz() {
    const s = this.state;
    const qi = s.qIndex;
    const q = QUESTIONS[qi];
    const selected = s.answers[q.id];
    return `
    <div class="screen-quiz">
      <div class="quiz-top">
        <span class="quiz-progress-label">${qi + 1} / ${QUESTIONS.length}단계</span>
        <button class="quiz-prev" data-action="prev">${icon("chevron-left", 18)}이전</button>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${((qi + 1) / QUESTIONS.length) * 100}%"></div></div>
      <div class="quiz-q">
        <h2 class="quiz-title">${q.title}</h2>
        ${q.help ? `<p class="quiz-help">${q.help}</p>` : ""}
      </div>
      <div class="quiz-options">
        ${q.options.map((o) => {
          const checked = selected === o.key;
          return `<button class="quiz-opt${checked ? " checked" : ""}" data-action="select" data-arg="${o.key}">
            <span class="radio${checked ? " checked" : ""}"></span>
            <span class="quiz-opt-text">
              <span class="quiz-opt-label">${o.label}</span>
              ${o.desc ? `<span class="quiz-opt-desc">${o.desc}</span>` : ""}
            </span>
          </button>`;
        }).join("")}
      </div>
      <p class="quiz-footer">선택하면 다음 질문으로 넘어갑니다. 정답은 없습니다 — 편하게 답해 주세요.</p>
    </div>`;
  }

  renderSummary() {
    const prof = this.deriveProfile();
    return `
    <div class="screen-summary">
      <h2 class="summary-h2">생활 프로파일 요약</h2>
      <p class="summary-p">답변을 바탕으로 <b>생활 우선순위</b>를 정리했어요. 아래는 점수나 추천이 아니라, 상담 때 참고할 <b>내 생활의 특징</b>입니다.</p>
      <div class="card card-pad">
        <div class="card-title">내 생활의 특징</div>
        <div class="tag-grid">
          ${prof.tags.map((t) => `<div class="tag-card"><span class="tag-icon">${icon(t.icon, 22)}</span><span><span class="tag-label">${t.label}</span><span class="tag-value">${t.value}</span></span></div>`).join("")}
        </div>
      </div>
      <div class="card card2">
        <div class="card2-head">${icon("bubble", 22)}<div class="card2-title">상담 때 이렇게 여쭤보세요</div></div>
        <p class="card2-desc">아래 질문을 그대로 의사 선생님께 물어보시면 상담이 훨씬 수월합니다.</p>
        <div class="consult-list">
          ${prof.consult.map((text, i) => `<div class="consult-item"><span class="consult-n">${i + 1}</span><span class="consult-text">${text}</span></div>`).join("")}
        </div>
      </div>
      <div class="alert-wrap">${this.alert("neutral", "", "이 요약은 특정 렌즈로 이어지는 결론이 아닙니다. 눈 상태(백내장 정도, 난시 등)에 따라 적합한 방식은 달라지며, <b>최종 판단은 전문의 상담을 통해</b> 이루어집니다.")}</div>
      <div class="btn-row">
        <button class="btn-ghost" data-action="startQuiz">문진 다시하기</button>
        <button class="btn-primary" data-action="go" data-arg="compare">렌즈 유형 비교 보기 ${icon("arrow-right", 20)}</button>
      </div>
    </div>`;
  }

  renderCompare() {
    const s = this.state;
    return `
    <div>
      <h2 class="summary-h2">렌즈 유형 비교</h2>
      <p class="compare-p">제품(브랜드) 이름이 아니라 <b>작동 원리에 따른 유형</b>으로 비교합니다. 장점뿐 아니라 <b>주의점도 함께</b> 보여드려요.</p>
      <div class="lens-grid">
        ${LENSES.map((L) => {
          const picked = s.interest === L.id;
          return `
          <div class="lens-card${picked ? " picked" : ""}">
            <div class="lens-top">
              <div class="lens-badge" style="color:${L.accent};background:${L.tint}">${L.badge}</div>
              <h3 class="lens-name">${L.name}</h3>
              <div class="lens-term">${L.term}</div>
            </div>
            <div class="lens-bars">
              <div class="lens-bars-label">거리별 선명도</div>
              ${L.bars.map((b) => `<div class="bar-row"><span class="bar-label">${b.label}</span><span class="bar-track"><span class="bar-fill" style="width:${b.pct};background:${L.accent}"></span></span></div>`).join("")}
            </div>
            <div class="lens-attrs">
              ${L.attrs.map((a) => `<div class="lens-attr"><div class="lens-attr-k">${a.k}</div><div class="lens-attr-v">${a.v}</div></div>`).join("")}
            </div>
            <div class="lens-bottom">
              <div class="lens-forwhom" style="background:${L.tint}">
                <div class="lens-forwhom-label" style="color:${L.accent}">이런 분께 상담을 권합니다</div>
                <div class="lens-forwhom-text">${L.forWhom}</div>
              </div>
              <button class="lens-pick${picked ? " picked" : ""}" data-action="setInterest" data-arg="${L.id}">${picked ? "관심 유형으로 표시됨 ✓" : "이 유형이 궁금해요"}</button>
            </div>
          </div>`;
        }).join("")}
      </div>
      <div style="margin-top:18px">${this.alert("cautionary", "꼭 확인하세요", "위 정보는 일반적인 특성이며, <b>개인의 눈 상태에 따라 결과는 다를 수 있습니다.</b> 예를 들어 다초점(3초점) 렌즈는 야간 빛번짐이 상대적으로 있을 수 있어, 야간 운전이 잦다면 이 점을 반드시 상담에서 확인하세요. 반드시 전문의와 상담하시기 바랍니다.")}</div>
      <div class="btn-row narrow">
        <button class="btn-ghost" data-action="go" data-arg="summary">이전</button>
        <button class="btn-primary" data-action="go" data-arg="cost">예상 비용·보험 안내 ${icon("arrow-right", 20)}</button>
      </div>
    </div>`;
  }

  renderCost() {
    return `
    <div class="screen-cost">
      <h2 class="summary-h2">예상 비용·보험 안내</h2>
      <p class="cost-p">정확한 금액은 눈 상태와 수술 방식에 따라 달라져 <b>상담 시 안내</b>해 드립니다. 여기서는 비용이 어떤 <b>구조</b>로 나뉘는지 이해를 돕습니다.</p>
      <div class="cost-list">
        ${COSTS.map((c) => `<div class="cost-card"><div class="cost-left"><div class="cost-name">${c.name}</div><div class="cost-desc">${c.desc}</div></div><div class="cost-right"><div class="cost-tag" style="color:${c.tagColor};background:${c.tagBg}">${c.tag}</div></div></div>`).join("")}
      </div>
      <div class="cost-alerts">
        ${this.alert("info", "국민건강보험 (급여/비급여)", "백내장 수술 자체는 건강보험 <b>급여</b> 적용을 받는 부분이 있습니다. 다만 연속초점·다초점 등 <b>프리미엄 렌즈 비용은 비급여</b>로, 유형에 따라 차이가 있습니다. 정확한 본인부담금은 검사 후 상담에서 안내됩니다.")}
        ${this.alert("cautionary", "실손의료보험은 꼭 직접 확인하세요", "다초점렌즈의 실손보험 보장 여부·조건은 <b>가입 시기와 약관에 따라 크게 다르고 자주 바뀝니다.</b> 이 앱은 보장 여부를 단정하지 않습니다. <b>가입하신 보험사에 직접 확인</b>하시는 것이 가장 정확합니다.")}
      </div>
      <div class="cost-note">${icon("circle-info", 18)}<span class="cost-note-text">비용 정보는 병원 관리자가 최신 기준으로 수정하는 영역입니다. 할인·이벤트성 표현은 사용하지 않으며, 구체적 금액은 상담을 통해 투명하게 안내드립니다.</span></div>
      <div class="btn-row narrow">
        <button class="btn-ghost" data-action="go" data-arg="compare">이전</button>
        <button class="btn-primary" data-action="go" data-arg="book">상담 예약·문의하기 ${icon("arrow-right", 20)}</button>
      </div>
    </div>`;
  }

  renderBook() {
    const s = this.state;
    if (s.booked) {
      return `
      <div class="screen-book">
        <div class="book-success">
          <div class="book-success-icon">${icon("circle-check-fill", 44)}</div>
          <h2 class="book-success-h2">상담 요청이 접수되었습니다</h2>
          <p class="book-success-p">담당자가 확인 후 남겨주신 연락처로 예약을 도와드립니다. 상담 때 <b>이번 결과지</b>를 보여주시면 훨씬 빠르게 진행됩니다.</p>
          <div class="book-success-actions">
            <button class="btn-ghost" data-action="restart">처음으로</button>
            <a href="tel:02-3443-0880" class="btn-primary link">${icon("phone-fill", 20)}전화로 바로 예약</a>
          </div>
        </div>
      </div>`;
    }
    const prof = this.deriveProfile();
    const interestLabel = s.interest ? LENS_NAME[s.interest] : "아직 선택하지 않음 (상담에서 함께 정하기)";
    const interestIcon = s.interest ? LENS_ICON[s.interest] : "circle-question";
    return `
    <div class="screen-book">
      <h2 class="book-h2">상담 예약·문의</h2>
      <p class="book-p">준비된 내용을 정리했어요. 결과지를 저장하거나, 전화·온라인으로 상담을 예약하세요.</p>
      <div class="card result-card">
        <div class="result-head">
          <div class="result-head-left">${icon("document-text", 24)}<div class="result-head-title">내 상담 준비 결과지</div></div>
          <div class="result-actions">
            <button class="btn-chip" data-action="saveResult">${icon("download", 17)}이미지 저장</button>
            <button class="btn-chip" data-action="shareKakao">${icon("share", 17)}카톡 공유</button>
          </div>
        </div>
        <div class="result-body">
          <div class="result-label">생활 프로파일</div>
          <div class="result-tags">${prof.tags.map((t) => `<span class="result-tag">${t.label} · ${t.value}</span>`).join("")}</div>
          <div class="result-label">관심 있는 렌즈 유형</div>
          <div class="result-interest">${icon(interestIcon, 20)}${interestLabel}</div>
          <div class="result-label">상담 때 여쭤볼 질문</div>
          <div class="consult-list" style="gap:6px">${prof.consult.map((text, i) => `<div class="result-consult-item"><span class="result-consult-n">${i + 1}.</span><span>${text}</span></div>`).join("")}</div>
        </div>
      </div>
      ${s.saved ? `<div style="margin-top:14px">${this.alert("positive", "", "결과지가 준비되었습니다. 상담 때 화면을 보여주거나 저장한 이미지를 지참하세요. (데모)")}</div>` : ""}
      <a href="tel:02-3443-0880" class="book-tel-big">${icon("phone-fill", 24)}전화로 예약하기 · 02-3443-0880</a>
      <div class="divider-row"><span class="divider-line"></span><span class="divider-text">또는 홈페이지에서 신청</span><span class="divider-line"></span></div>
      <a href="https://www.iloveeye.com/index.do?popReservation=true" target="_blank" rel="noopener noreferrer" class="book-submit link">${icon("document-text", 20)}홈페이지 상담신청</a>
      <div class="btn-row narrow">
        <button class="btn-ghost" data-action="go" data-arg="cost">이전</button>
        <button class="btn-ghost wide" data-action="restart">처음부터 다시</button>
      </div>
    </div>`;
  }
}

window.addEventListener("DOMContentLoaded", () => {
  new App(document.getElementById("app"));
});
