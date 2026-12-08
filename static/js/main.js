/* HeadLight project page: charts, tabs, rollout browser.
   All numbers are taken from the paper (Tables 1, 2, 3, 8 and Figs. 6, 8). */
(function () {
  "use strict";

  const C = {
    base: "var(--c-base)", ft: "var(--c-ft)", lora: "var(--c-lora)", hl: "var(--c-hl)",
    rand: "var(--c-rand)", nih: "var(--nih)", mot: "var(--mot)", ink: "var(--c-ref)",
  };

  /* ------------------------------------------------------------------ data */
  const TASKS = ["Place object on scale", "Stamp seal", "Move stapler to pad",
                 "Place bread in basket", "Place empty cup", "Stack blocks three"];

  // Table 1: [mean, std] per task, then average
  const SIM = {
    zero: {
      label: "Zero-WAM",
      rows: [
        { key: "base", name: "Zero-WAM", vals: [[24.67,2.05],[47.00,4.55],[69.14,2.93],[35.00,3.74],[84.87,0.18],[9.00,2.16]], avg: [44.95,0.79] },
        { key: "ft",   name: "+ Full FT", vals: [[43.33,1.25],[73.33,6.65],[85.33,0.47],[42.67,2.87],[91.33,2.05],[11.33,3.09]], avg: [57.89,0.77] },
        { key: "lora", name: "+ LoRA",    vals: [[47.33,5.79],[70.33,3.30],[83.00,2.94],[48.33,2.62],[96.00,0.82],[7.00,2.16]],  avg: [58.66,1.87] },
        { key: "hl",   name: "+ HeadLight", vals: [[54.00,5.72],[73.33,3.40],[89.00,1.41],[52.67,4.03],[97.00,1.63],[7.67,1.70]], avg: [62.28,2.30] },
      ],
    },
    lingbot: {
      label: "LingBot-VA",
      rows: [
        { key: "base", name: "LingBot-VA", vals: [[6.17,4.87],[3.67,2.49],[23.33,8.22],[17.33,6.18],[42.33,7.85],[0,0]], avg: [15.47,1.30] },
        { key: "ft",   name: "+ Full FT",  vals: [[22.33,3.77],[21.67,2.87],[61.00,4.24],[34.67,4.92],[56.00,4.32],[0,0]], avg: [32.61,3.04] },
        { key: "lora", name: "+ LoRA",     vals: [[20.67,3.09],[21.33,2.49],[64.00,2.94],[37.33,1.25],[61.33,4.50],[0,0]], avg: [34.11,1.31] },
        { key: "hl",   name: "+ HeadLight", vals: [[23.00,7.07],[25.67,2.36],[65.67,4.50],[49.33,2.62],[65.33,0.47],[0,0]], avg: [38.17,1.11] },
      ],
    },
  };
  const METHOD_LABEL = { base: "Unadapted", ft: "Full FT", lora: "LoRA", hl: "HeadLight" };

  // Fig. 6 / Table 3
  const ABLATION = [
    { name: "No ablation", v: 57.89, sd: 0.77, fill: C.ink },
    { name: "w/o 24 random heads", v: 53.89, sd: 1.65, fill: C.rand, divider: true },
    { name: "w/o 24 Next-Interaction", v: 40.61, sd: 0.28, fill: C.nih, hl: true },
    { name: "w/o 48 random heads", v: 47.39, sd: 1.29, fill: C.rand, divider: true },
    { name: "w/o 48 Motion Heads", v: 0.94, sd: 0.21, fill: C.mot, hl: true },
  ];

  // Table 2
  // Table: complementarity of the two pathways (Zero-WAM, unseen tasks); sep = rule above the row, ctl = control row
  const PATHWAYS = [
    { name: "None (Zero-WAM)", p: "–", v: 44.95, sd: 0.79 },
    { name: "All (Full FT)", p: "10.0B", v: 57.89, sd: 0.77 },
    { name: "<span class=\"c-nih\">Next-Interaction Heads</span> only", p: "37.8M", v: 56.17, sd: 0.14, sep: true },
    { name: "random-head control", p: "37.8M", v: 52.22, sd: 0.44, ctl: true },
    { name: "<span class=\"c-mot\">Motion Heads</span> only", p: "75.5M", v: 56.11, sd: 1.36 },
    { name: "random-head control", p: "75.5M", v: 54.33, sd: 1.65, ctl: true },
    { name: "Both, random-head control", p: "113.3M", v: 57.33, sd: 1.89, sep: true },
    { name: "Both (HeadLight)", p: "113.3M", v: 62.28, sd: 2.30, hl: true },
  ];

  // Fig. 8 / Table 8
  const REAL_AVG = {
    seen:   { zero: { ft: 80.00, lora: 77.50, hl: 87.50 }, lingbot: { ft: 73.75, lora: 71.25, hl: 83.75 } },
    unseen: { zero: { ft: 48.75, lora: 60.00, hl: 68.75 }, lingbot: { ft: 50.00, lora: 61.25, hl: 72.50 } },
  };
  const REAL_TASKS = [
    { id: "strawberry_plate", name: "Strawberry plate", split: "seen",
      instr: "pick up the strawberry plush and put it on the blue plate" },
    { id: "red_cube_plate", name: "Red cube on plate", split: "seen",
      instr: "put the red cube on the blue plate" },
    { id: "two_plushies", name: "Two plushies", split: "seen",
      instr: "take the lemon plush out of the bowl and put it on the table, then put the strawberry plush in the bowl" },
    { id: "cube_drawer", name: "Cube drawer", split: "seen",
      instr: "take the red cube out of the drawer, put it on the table, and close the drawer" },
    { id: "swap_plushies", name: "Swap plushies", split: "unseen",
      instr: "take the strawberry plush out of the bowl and put it on the table, then put the lemon plush in the bowl" },
    { id: "lemon_plate", name: "Lemon plate", split: "unseen",
      instr: "put the lemon plush on the blue plate" },
    { id: "lemon_drawer", name: "Lemon drawer", split: "unseen",
      instr: "take the lemon plush out of the drawer, put it on the table, and close the drawer" },
    { id: "strawberry_drawer", name: "Strawberry drawer", split: "unseen",
      instr: "take the strawberry plush out of the drawer, put it on the table, and close the drawer" },
  ];

  // Video loops (static/videos). Each set is one stage with a chip per clip.
  // `col: [file, w, h]` names a two-column cut of the same clip with larger labels, used on narrow screens.
  const vid = (dir, file, name, w, h, more) => {
    const at = (f, fw, fh) => ({ src: `static/videos/${dir}/${f}.mp4`, poster: `static/videos/${dir}/${f}.jpg`, w: fw, h: fh });
    const it = Object.assign({ name }, at(file, w, h), more);
    if (it.col) it.col = at(...it.col);
    return it;
  };
  const SIM_PAIR = "Top: Zero-WAM after Full FT. Bottom: after HeadLight. Same unseen scene, matching action steps.";
  const CLIPS = {
    "duo": [
      vid("heads", "duo_move_stapler_pad", "Move stapler to pad", 1600, 596, { col: ["duo_col_move_stapler_pad", 1040, 388],
        alt: "One episode in two panels: a Next-Interaction Head's attention sits on the stapler, then on the mat once the stapler is grasped; a Motion Head's arrows follow the moving arm." }),
      vid("heads", "duo_place_object_scale", "Place object on scale", 1600, 596, { col: ["duo_col_place_object_scale", 1040, 388],
        alt: "One episode in two panels: a Next-Interaction Head's attention sits on the object, then on the scale; a Motion Head's arrows follow the moving arm." }),
    ],
    "nih-stage": [
      vid("heads", "ni_pair_place_object_stand", "Place object on stand", 1600, 668,
        { col: ["ni_col_place_object_stand", 1040, 388], alt: "Attention of Next-Interaction Head L10h23 stays on the object until it is grasped, then moves to the stand; random head L10h12 is diffuse throughout." }),
      vid("heads", "ni_pair_place_object_scale", "Place object on scale", 1600, 668,
        { col: ["ni_col_place_object_scale", 1040, 388], alt: "Attention of Next-Interaction Head L10h23 stays on the red object, then moves to the scale after the grasp; random head L10h12 is diffuse." }),
      vid("heads", "ni_pair_place_container_plate", "Place container on plate", 1600, 668,
        { alt: "Attention of Next-Interaction Head L10h23 stays on the container, then moves to the plate after the grasp; random head L10h12 is diffuse." }),
      vid("heads", "ni_mean24_pair_move_stapler_pad", "All 24 heads, averaged", 1600, 668,
        { alt: "The mean attention of all 24 Next-Interaction Heads moves from the stapler to the mat once the stapler is grasped; random head L10h12 is diffuse." }),
    ],
    "mot-stage": [
      vid("heads", "motion_stage_stack_blocks_two", "Stack blocks two", 1600, 396,
        { col: ["motion_col_stack_blocks_two", 1040, 784], alt: "The motion field of Motion Head L7h0 follows the optical flow while the arm stacks two blocks; random head L7h20 does not." }),
      vid("heads", "motion_stage_place_bread_basket", "Place bread in basket", 1600, 396,
        { col: ["motion_col_place_bread_basket", 1040, 784], alt: "The motion field of Motion Head L7h0 follows the optical flow while both arms move; random head L7h20 does not." }),
      vid("heads", "motion_stage_stack_blocks_three", "Stack blocks three", 1600, 396,
        { alt: "The motion field of Motion Head L7h0 follows the optical flow through a three-block stacking episode; random head L7h20 does not." }),
      vid("heads", "motion_stage_place_object_scale", "Place object on scale", 1600, 396,
        { alt: "The motion field of Motion Head L7h0 follows the optical flow while the arm places an object on a scale; random head L7h20 does not." }),
      vid("heads", "motion_stage_move_stapler_pad", "Move stapler to pad", 1600, 396,
        { alt: "The motion field of Motion Head L7h0 follows the optical flow while the arm moves a stapler to a pad; random head L7h20 does not." }),
    ],
    // Head removal at inference (Zero-WAM after full FT, unseen RoboTwin tasks): executed (top) vs. predicted (bottom)
    "abl": [
      vid("ablation", "exec_vs_pred_cup_100107", "Motion Heads", 1600, 828, {
        col: ["exec_vs_pred_cup_100107_col", 1040, 808],
        note: "Top: what the robot does. Bottom: the frames the model predicts. Columns: no heads removed, the 48 <span class=\"c-mot\">Motion Heads</span> removed, 48 random heads removed. Without the Motion Heads the predicted arm and cup smear into a streak, and the real arm passes over the cup without grasping it.",
        alt: "Executed and predicted frames with no heads removed, with the 48 Motion Heads removed, and with 48 random heads removed; without the Motion Heads the prediction degrades and the rollout fails." }),
      vid("ablation", "exec_vs_pred_ni_cup_100067", "Next-Interaction Heads", 1600, 828, {
        col: ["exec_vs_pred_ni_cup_100067_col", 1040, 808],
        note: "Top: what the robot does. Bottom: the frames the model predicts. Columns: no heads removed, the 24 <span class=\"c-nih\">Next-Interaction Heads</span> removed, 24 random heads removed. Without the Next-Interaction Heads the gripper comes down on the cup's rim and tips it over, the prediction shows the cup tumbling away, and the arm goes on to the coaster empty-handed.",
        alt: "Executed and predicted frames with no heads removed, with the 24 Next-Interaction Heads removed, and with 24 random heads removed; without the Next-Interaction Heads the cup is knocked over and the rollout fails." }),
    ],
    // Same seed, Zero-WAM after Full FT vs. after HeadLight (main evaluation recordings)
    "sim-pair": [
      vid("sim", "sim_pair_move_stapler_pad", "Move stapler to pad", 1600, 828, {
        col: ["sim_pair_move_stapler_pad_col", 1040, 812],
        note: SIM_PAIR + " Full FT closes on the stapler but never lifts it, and goes to the pad empty-handed. HeadLight moves it onto the pad. Across this task's test scenes, HeadLight alone solves 33 and Full FT alone 22.",
        alt: "Full FT closes on the stapler but does not lift it and goes to the pad empty-handed; HeadLight moves the stapler onto the pad." }),
      vid("sim", "sim_pair_place_bread_basket", "Place bread in basket", 1600, 828, {
        col: ["sim_pair_place_bread_basket_col", 1040, 812],
        note: SIM_PAIR + " Full FT's first grasp closes on nothing. It later gets one of the two toasts into the basket and runs out of steps. HeadLight places both. Across this task's test scenes, HeadLight alone solves 70 and Full FT alone 40.",
        alt: "Full FT gets one of two toasts into the basket before the step limit; HeadLight places both." }),
      vid("sim", "sim_pair_place_empty_cup", "Place empty cup", 1600, 828, {
        col: ["sim_pair_place_empty_cup_col", 1040, 812],
        note: SIM_PAIR + " Full FT sets the cup down on the edge of the coaster, which does not count, then carries it off with the other arm. HeadLight sets it on the coaster. Across this task's test scenes, HeadLight alone solves 25 and Full FT alone 8.",
        alt: "Full FT puts the cup down on the edge of the coaster and then carries it away; HeadLight sets it on the coaster." }),
      vid("sim", "sim_pair_place_object_scale", "Place object on scale", 1600, 828, {
        col: ["sim_pair_place_object_scale_col", 1040, 812],
        note: SIM_PAIR + " Full FT closes on the bell but never lifts it, although its predicted frames show the bell being carried. HeadLight places it on the scale. Across this task's test scenes, HeadLight alone solves 66 and Full FT alone 34.",
        alt: "Full FT closes on the object but never lifts it; HeadLight grasps it and places it on the scale." }),
    ],
  };

  /* --------------------------------------------------------------- helpers */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = (v) => String(+v.toFixed(2));
  const f2 = (v) => v.toFixed(2);

  // Animate any [data-w]/[data-h] element once its chart scrolls into view.
  const reveal = (root) => {
    const run = () => {
      $$("[data-w]", root).forEach((el) => (el.style.width = el.dataset.w));
      $$("[data-left]", root).forEach((el) => (el.style.left = el.dataset.left));
      $$("[data-h]", root).forEach((el) => (el.style.height = el.dataset.h));
    };
    if (!("IntersectionObserver" in window)) return run();
    // Already visible once (e.g. re-render after a toggle): animate on the next frame.
    if (root.dataset.seen) return requestAnimationFrame(() => requestAnimationFrame(run));
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { root.dataset.seen = "1"; run(); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(root);
  };

  /* --------------------------------------------------- horizontal bar chart */
  function hbars(el, rows, max) {
    const ticks = [];
    const step = max <= 70 ? 10 : 20;
    for (let t = 0; t <= max; t += step) ticks.push(t);
    el.style.setProperty("--gstep", `${(step / max) * 100}%`);
    el.innerHTML = rows.map((r) => {
      const pct = (r.v / max) * 100;
      const lo = Math.max(0, r.v - (r.sd || 0)) / max * 100;
      const hi = Math.min(max, r.v + (r.sd || 0)) / max * 100;
      const tip = `<b>${r.name}</b>${r.sub ? ` · ${r.sub}` : ""}<br>${f2(r.v)}%${r.sd ? ` ± ${f2(r.sd)}` : ""} success`;
      return `
        <div class="hbar${r.hl ? " is-hl" : ""}${r.divider ? " divider" : ""}">
          <div class="hbar-label">${r.name}${r.sub ? `<small>${r.sub}</small>` : ""}</div>
          <div class="hbar-track" tabindex="0" data-tip="${tip.replace(/"/g, "&quot;")}" aria-label="${r.name}: ${f2(r.v)} percent">
            <div class="hbar-fill${r.fill === C.hl ? " lit" : ""}" style="--fill:${r.fill}" data-w="${pct}%"></div>
            ${r.sd ? `<div class="hbar-err" style="left:${lo}%;width:${hi - lo}%"></div>` : ""}
            <div class="hbar-val" style="left:0" data-left="calc(${hi}% + 8px)">${fmt(r.v)}</div>
          </div>
        </div>`;
    }).join("") + `
      <div class="axis"><div></div><div class="axis-ticks">${ticks.map((t) => `<span style="left:${(t / max) * 100}%">${t}</span>`).join("")}</div></div>`;
    reveal(el);
  }

  /* ------------------------------------------------------ results: Table 1 */
  function renderSim(key) {
    const d = SIM[key];

    // best per column (ties bolded)
    const cols = TASKS.length + 1;
    const colVals = (i) => d.rows.map((r) => (i < TASKS.length ? r.vals[i][0] : r.avg[0]));
    const best = Array.from({ length: cols }, (_, i) => Math.max(...colVals(i)));
    const cell = (m, s, i) => {
      const txt = `${f2(m)}<span class="pm">±${f2(s)}</span>`;
      return `<td>${m === best[i] && m > 0 ? `<b>${txt}</b>` : txt}</td>`;
    };
    $("#task-table").innerHTML = `
      <thead><tr><th>Method</th>${TASKS.map((t) => `<th>${t.replace(/ (\S+ \S+)$/, "<br>$1")}</th>`).join("")}<th>Average</th></tr></thead>
      <tbody>${d.rows.map((r) => `
        <tr class="${r.key === "hl" ? "is-hl" : ""}">
          <td>${r.name}</td>
          ${r.vals.map((v, i) => cell(v[0], v[1], i)).join("")}
          ${cell(r.avg[0], r.avg[1], TASKS.length)}
        </tr>`).join("")}
      </tbody>`;
  }

  $$("[data-backbone-toggle] button").forEach((b) => {
    b.addEventListener("click", () => {
      $$("[data-backbone-toggle] button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderSim(b.dataset.backbone);
    });
  });

  /* ------------------------------------------------ pathway table */
  function renderPathways() {
    const best = Math.max(...PATHWAYS.map((r) => r.v));
    $("#pathway-table").innerHTML = `
      <thead><tr><th>Adapted heads</th><th>Params</th><th>Success (%)</th></tr></thead>
      <tbody>${PATHWAYS.map((r) => {
        const txt = `${f2(r.v)}<span class="pm">±${f2(r.sd)}</span>`;
        const cls = [r.hl ? "is-hl" : "", r.sep ? "sep" : ""].filter(Boolean).join(" ");
        return `
        <tr${cls ? ` class="${cls}"` : ""}>
          <td${r.ctl ? ' class="ctl"' : ""}>${r.name}</td><td>${r.p}</td><td>${r.v === best ? `<b>${txt}</b>` : txt}</td>
        </tr>`;
      }).join("")}
      </tbody>`;
  }

  /* ------------------------------------------------ real-robot grouped bars */
  // Value axis as in the paper's figure (fig/real/make_real_setup_figure.py): 30 to 90, ticks every 20, grid every 10
  const RMIN = 30, RMAX = 90;
  const ry = (v) => ((v - RMIN) / (RMAX - RMIN)) * 100;
  function renderReal() {
    const el = $("#real-chart");
    const ticks = [30, 50, 70, 90], grid = [40, 50, 60, 70, 80, 90];
    el.innerHTML = ["seen", "unseen"].map((split) => `
      <div class="vpanel">
        <h4>${split === "seen" ? "Seen tasks" : "Unseen tasks"}</h4>
        <div class="vchart">
          <div class="vaxis">${ticks.map((g) => `<span style="bottom:${ry(g)}%">${g}</span>`).join("")}</div>
          <div class="vplot">
            ${grid.map((g) => `<div class="gl" style="bottom:${ry(g)}%"></div>`).join("")}
            ${["zero", "lingbot"].map((bb) => `
              <div class="vgroup">
                ${["ft", "lora", "hl"].map((m) => {
                  const v = REAL_AVG[split][bb][m];
                  const tip = `<b>${METHOD_LABEL[m]}</b> · ${SIM[bb].label}<br>${f2(v)}% avg. success (${split})`;
                  return `<div class="vbar${m === "hl" ? " lit" : ""}" tabindex="0" style="--fill:${C[m]}" data-h="${ry(v)}%" data-tip="${tip.replace(/"/g, "&quot;")}" aria-label="${METHOD_LABEL[m]}, ${SIM[bb].label}, ${split}: ${v} percent"><span>${fmt(v)}</span></div>`;
                }).join("")}
              </div>`).join("")}
          </div>
        </div>
        <div class="vlabels"><span></span><div><span>Zero-WAM</span><span>LingBot-VA</span></div></div>
      </div>`).join("");
    reveal(el);
  }

  /* ------------------------------------------------------- rollout browser */
  function renderBrowser() {
    const root = $("#rollout-browser");
    if (!root) return;
    ["seen", "unseen"].forEach((split) => {
      $(`.chips[data-split="${split}"]`, root).innerHTML = REAL_TASKS
        .filter((t) => t.split === split)
        .map((t) => `<button class="chip" type="button" aria-pressed="false" data-task="${t.id}">${t.name}</button>`)
        .join("");
    });

    const show = (id) => {
      const t = REAL_TASKS.find((x) => x.id === id);
      $$(".chip", root).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.task === id)));
      $("#rb-instruction").textContent = t.instr;
      const clip = $("#rb-clip");
      initClip(clip).load({ src: `static/videos/real/real_${t.id}.mp4`, poster: `static/videos/real/real_${t.id}.jpg`, w: 1280, h: 480 });
      $("video", clip).setAttribute("aria-label", `Real-robot rollout: ${t.instr}`);
    };

    root.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (chip) show(chip.dataset.task);
    });
    show(REAL_TASKS[4].id); // open on an unseen task
  }

  // One HeadLight rollout per unseen task, each its own clip in a grid: a tile plays once (data-once on the
  // video), stops on its last frame and offers Replay by itself. Stage tiles in three columns, narrow tiles in two.
  [["place_object_scale", "Place object on scale"], ["stamp_seal", "Stamp seal"],
   ["move_stapler_pad", "Move stapler to pad"], ["place_bread_basket", "Place bread in basket"],
   ["place_empty_cup", "Place empty cup"], ["stack_blocks_three", "Stack blocks three"]].forEach(([id, name]) => {
    CLIPS[`six-${id}`] = [vid("sim", `sim_six_${id}`, name, 528, 396, { col: [`sim_six_${id}_col`, 516, 388],
      alt: `Zero-WAM with HeadLight completing the unseen RoboTwin task: ${name.toLowerCase()}.` })];
  });

  /* ----------------------------------------------------------------- clips */
  // Muted loops. A clip fetches its file the first time it comes on screen and plays only while it is
  // visible. [data-clipset="<key>"] builds its chips from CLIPS[key]; a lone .clip with a
  // <video data-src> works without a set. With reduced motion, clips start paused.
  // <video data-once> plays through once, stops on its last frame, and replays only on request.
  const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const CLIP_ICONS =
    '<svg class="i-pause" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1h3.6v12H2zM8.4 1H12v12H8.4z"/></svg>' +
    '<svg class="i-play" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 1 12.5 7l-10 6z"/></svg>' +
    '<svg class="i-replay" viewBox="0 0 14 14" aria-hidden="true"><path d="M11.6 7.4A4.6 4.6 0 1 1 7 2.8h1.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M7.9.4l3.1 2.4-3.1 2.4z"/></svg>' +
    '<span>Replay</span>';

  function initClip(clip) {
    if (clip._clip) return clip._clip;
    const v = $("video", clip);
    if (!v) return null;
    const once = v.hasAttribute("data-once");
    v.muted = true; v.loop = !once; v.playsInline = true;
    const bar = document.createElement("div");
    bar.className = "clip-bar"; bar.innerHTML = "<i></i>";
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "clip-btn"; btn.innerHTML = CLIP_ICONS;
    clip.append(bar, btn);
    const fill = bar.firstChild;
    let onScreen = false, userPaused = reduced, ended = false, raf = 0;

    const paint = () => {
      if (v.duration) fill.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = v.paused ? 0 : requestAnimationFrame(paint);
    };
    const sync = () => {
      if (ended) {
        // stays on its last frame until asked to replay
      } else if (onScreen && !userPaused) {
        if (!v.getAttribute("src") && v.dataset.src) v.src = v.dataset.src;
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
      }
      clip.classList.toggle("is-paused", userPaused && !ended);
      clip.classList.toggle("is-ended", ended);
      btn.setAttribute("aria-label", ended ? "Replay video" : userPaused ? "Play video" : "Pause video");
    };
    const toggle = () => {
      if (ended) { ended = false; userPaused = false; v.currentTime = 0; }
      else userPaused = !userPaused;
      onScreen = true;                 // a click means the clip is in view, even when less than 60% of its group is
      sync();
    };
    v.addEventListener("ended", () => { ended = true; fill.style.transform = "scaleX(1)"; sync(); });
    v.addEventListener("play", () => { if (!raf) raf = requestAnimationFrame(paint); });
    btn.addEventListener("click", toggle);
    v.addEventListener("click", toggle);
    if ("IntersectionObserver" in window) {
      // a one-shot clip waits until most of it is in view, so its start is not missed
      // (60% of the clip, or 60% of the viewport when the clip is taller than the screen).
      // The clips of one [data-clip-group] are watched as one block, so they start together.
      new IntersectionObserver((es) => {
        const e = es[es.length - 1];
        onScreen = once
          ? e.intersectionRatio >= 0.6 || (!!e.rootBounds && e.intersectionRect.height >= 0.6 * e.rootBounds.height)
          : e.isIntersecting;
        sync();
      }, { threshold: once ? [0.2, 0.4, 0.6] : 0.2 }).observe(clip.closest("[data-clip-group]") || clip);
    } else {
      onScreen = true;
    }
    sync();
    clip._clip = {
      load(item) {                     // swap the file (chips)
        if (v.dataset.src === item.src) return;
        if (item.w) { v.width = item.w; v.height = item.h; }
        v.poster = item.poster || "";
        v.dataset.src = item.src;
        v.removeAttribute("src"); v.load();
        ended = false;
        fill.style.transform = "scaleX(0)";
        sync();
      },
    };
    return clip._clip;
  }

  const narrow = window.matchMedia("(max-width: 640px)");
  function initClipsets() {
    $$("[data-clipset]").forEach((root) => {
      const items = CLIPS[root.dataset.clipset];
      const clip = $(".clip", root);
      if (!items || !clip) return;
      const api = initClip(clip), v = $("video", clip);
      const chips = $(".clip-chips", root), note = $(".clip-note", root);
      let cur = 0;
      const show = (i) => {
        cur = i;
        const it = narrow.matches && items[i].col ? Object.assign({}, items[i], items[i].col) : items[i];
        api.load(it);
        v.setAttribute("aria-label", it.alt || it.name);
        if (chips) $$(".chip", chips).forEach((c, j) => c.setAttribute("aria-pressed", String(i === j)));
        if (note && it.note) note.innerHTML = it.note;
      };
      if (chips && items.length > 1) {
        chips.innerHTML = items
          .map((it, i) => `<button class="chip" type="button" aria-pressed="false" data-i="${i}">${it.name}</button>`)
          .join("");
        chips.addEventListener("click", (e) => {
          const c = e.target.closest(".chip");
          if (c) show(+c.dataset.i);
        });
      } else if (chips) {
        chips.remove();
      }
      show(0);
      if (items.some((it) => it.col)) narrow.addEventListener("change", () => show(cur));
    });
    $$(".clip").forEach(initClip);
  }

  /* ---------------------------------------------------------------- teaser */
  // The teaser has sound, so it never autoplays. Until the first click it shows its poster under a
  // play button; after that it keeps the browser's own controls. The hero's Video button scrolls to
  // it and starts it. Without this script the <video controls> in the page works as it is.
  function initTeaser() {
    const root = $(".teaser"), v = root && $("video", root);
    if (!v) return;
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "teaser-play";
    btn.setAttribute("aria-label", "Play the teaser video (1 minute 38 seconds, with sound)");
    btn.innerHTML =
      '<span class="teaser-disc"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 1 12.5 7l-10 6z"/></svg></span>' +
      '<span class="teaser-meta"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.6L8 3v10L4.6 10H2z" fill="currentColor"/>' +
      '<path d="M10.4 5.6a3.4 3.4 0 0 1 0 4.8M12.3 3.7a6 6 0 0 1 0 8.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>1:38</span>';
    v.controls = false;
    v.parentElement.append(btn);
    const start = () => {
      if (btn.isConnected) { btn.remove(); v.controls = true; }
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    btn.addEventListener("click", () => { start(); v.focus({ preventScroll: true }); });
    $$('a[href="#video"]').forEach((a) => a.addEventListener("click", start));
  }

  /* ------------------------------------------------------------------ tabs */
  $$("[data-tabs]").forEach((tabs) => {
    const btns = $$('[role="tab"]', tabs);
    const select = (b) => {
      btns.forEach((x) => {
        const on = x === b;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
    };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => select(b));
      b.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const n = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
        select(n); n.focus();
      });
    });
  });

  /* --------------------------------------------------------------- tooltip */
  const tip = $("#tooltip");
  const place = (x, y) => {
    const r = tip.getBoundingClientRect();
    let left = x + 14, top = y - r.height - 12;
    if (left + r.width > window.innerWidth - 8) left = x - r.width - 14;
    if (top < 8) top = y + 18;
    tip.style.left = left + "px"; tip.style.top = top + "px";
  };
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("[data-tip]");
    if (!t) return;
    tip.innerHTML = t.dataset.tip; tip.hidden = false;
  });
  document.addEventListener("mousemove", (e) => { if (!tip.hidden) place(e.clientX, e.clientY); });
  document.addEventListener("mouseout", (e) => {
    const t = e.target.closest("[data-tip]");
    if (t && !t.contains(e.relatedTarget)) tip.hidden = true;
  });
  document.addEventListener("focusin", (e) => {
    const t = e.target.closest("[data-tip]");
    if (!t) return;
    tip.innerHTML = t.dataset.tip; tip.hidden = false;
    const r = t.getBoundingClientRect();
    place(r.left + r.width / 2, r.top);
  });
  document.addEventListener("focusout", () => (tip.hidden = true));
  window.addEventListener("scroll", () => (tip.hidden = true), { passive: true });

  /* ------------------------------------------------------- copy BibTeX */
  $$("[data-copy]").forEach((b) => {
    b.addEventListener("click", async () => {
      const text = $(b.dataset.copy).textContent;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
      }
      b.textContent = "Copied!";
      setTimeout(() => (b.textContent = "Copy"), 1600);
    });
  });

  /* ---------------------------------------------------- active nav link */
  const links = $$(".nav-links a");
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const bar = $(".nav-links");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        if (en.target.id === "top" && bar.scrollLeft) bar.scrollTo({ left: 0, behavior: "smooth" });
        links.forEach((a) => {
          const on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("active", on);
          // On narrow screens the link row scrolls sideways: keep the current link in view.
          if (on && bar.scrollWidth > bar.clientWidth) {
            const r = a.getBoundingClientRect(), b = bar.getBoundingClientRect();
            bar.scrollTo({ left: bar.scrollLeft + r.left - b.left - (b.width - r.width) / 2, behavior: "smooth" });
          }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    // The hero is observed too: it matches no link, so scrolling back up clears the marker.
    sections.concat($("#top") || []).forEach((s) => io.observe(s));
  }

  /* ---------------------------------------------------------- scroll entry */
  // Blocks below the fold fade up once as they scroll into view. Without
  // IntersectionObserver they just show; reduced motion is handled in the CSS.
  function scrollEntry() {
    if (!("IntersectionObserver" in window)) return;
    const blocks = $$(".statement, .teaser, .stat, .figure:not(.flat), .sec-head, .abstract, .family, .tabs, .steps li, " +
      ".card, .sub-title, .lead.small, .table-wrap, .card-foot.center, .browser, .bib, .footer .container")
      .filter((el) => !el.closest(".hero") && !el.parentElement.closest(".card, .tabs, .browser, .family"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    const vh = window.innerHeight;
    let prevTop = null, col = 0;
    blocks.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) return;       // already on screen at load: leave it alone
      col = prevTop !== null && Math.abs(r.top - prevTop) < 4 ? col + 1 : 0;   // side-by-side blocks cascade
      prevTop = r.top;
      if (col) el.style.setProperty("--rv-delay", Math.min(col, 4) * 90 + "ms");
      el.classList.add("rv");
      io.observe(el);
    });
  }

  /* ---------------------------------------------------------------- init */
  renderSim("zero");
  hbars($("#ablation-chart"), ABLATION, 70);
  renderPathways();
  renderReal();
  renderBrowser();
  initClipsets();
  initTeaser();
  scrollEntry();

  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }],
      throwOnError: false,
    });
  }
})();
