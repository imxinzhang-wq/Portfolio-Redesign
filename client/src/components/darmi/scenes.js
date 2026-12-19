/* Darmi PR #28 (b007581) + PR #26 · d31bd4ca1406938e4b21750da6ea718abc213d82 · scene timing and artwork, adapted mount */
export function createScenes(reel, signal) {
  const labels = {
    symptoms: [
      "Bloating",
      "Gas",
      "Nausea",
      "Cramping",
      "Constipation",
      "Diarrhea",
    ],
    foods: [
      "Onion",
      "Sandwich",
      "Egg",
      "Toast",
      "Orange juice",
      "Oatmeal",
      "Banana",
    ],
    finding:
      "On all 13 days with bloating, you ate onion before symptoms began.",
    ai: "AI analysis",
    rank: "Top Symptoms",
    all: "See All",
    ranges: ["7 days", "14 days", "30 days", "90 days"],
    day: "{{count}} day",
    days: "{{count}} days",
    tolerated: "Foods you often tolerate",
    range: "Based on last 30 days",
    potato: "Potato",
    stats: "{{total}} meals · {{safe}} no symptoms ({{percentage}}%)",
    summary: "9 bloating days",
    delta: "5 more days than the previous 14 days",
    average: "Average severity",
    point: "2 times · Severe",
    before: "Foods often seen before bloating",
    frequency:
      "{{total}} meals · {{before}} followed by bloating ({{percentage}}%)",
    description:
      "Curious about patterns in your diary? Choose a time range, then share your entries with an AI app or copy and paste them into an AI chat.",
    share: "Share {{count}} entries",
    copy: "Copy entries and prompt",
    copied: "Copied. Paste into your AI chat.",
    lastDays: "Last {{count}} days",
    severity: "Severity",
    pain: "Abdominal pain",
  };
  const t = {
    today: "Today",
    tabs: ["Calendar", "Insights", "Settings"],
    meal: "Breakfast",
    edit: "Edit Lunch",
    save: "Save",
    items: "Items",
    input: "Add food item...",
    quick: "Quick picks",
    photos: "Photos",
    time: "Time",
    stool: "Stool",
    lunch: "Lunch",
    foods: ["Mango", "Greek yogurt"],
    picks: [
      "Rice",
      "Noodles",
      "Salad",
      "Chicken",
      "Broccoli",
      "Soup",
      "Fish",
      "Pasta",
    ],
    amount: "Type 4 · Medium",
    pause: "Pause demo",
    play: "Play demo",
    add: "Add Lunch",
  };
  const paths = {
    sparkle:
      "m10 3 2.2 6.8L19 12l-6.8 2.2L10 21l-2.2-6.8L1 12l6.8-2.2zM19 2v6m-3-3h6M5 18v4m-2-2h4",
    alert: "M10 4 2 18q-1.5 3 2 3h16q3.5 0 2-3L14 4q-2-3-4 0M12 9v4m0 4h.01",
    check: "m5 12 4 4L19 6",
    help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01",
    calendar:
      "M5 5h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 2v6m10-6v6M3 11h18",
    chart: "M3 3v17h18M8 15v-4m5 4V5m5 10V8",
    settings:
      "M10 2h4l1 3 3 1 3 0 2 4-3 2v2l2 2-2 4-3-1-2 1-1 2h-4l-1-2-2-1-3 1-2-4 2-2v-3L2 9l2-4 3 1 2-1z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
    trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
    plus: "M5 12h14M12 5v14",
    close: "M6 6l12 12M6 18 18 6",
    left: "M15 6l-6 6 6 6",
    right: "M9 6l6 6-6 6",
    pause: "M8 5v14M16 5v14",
    play: "M7 4v16l13-8z",
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const mealTouches = [
    [".dm-empty", 1450],
    [".dm-rice", 3850],
    [".dm-chicken", 5550],
    [".dm-save", 7550],
  ];

  const tabs = (active) =>
    `<div class="dm-tabs">${["calendar", "chart", "settings"]
      .map(
        (name, i) =>
          `<span class="${i === active ? "active" : ""}">${icon(name)}${t.tabs[i]}</span>`,
      )
      .join("")}</div>`;
  function monthGrid(month, selected, dots, variant) {
    const first = new Date(2026, month, 1).getDay();
    const last = new Date(2026, month + 1, 0).getDate();
    const cells = Math.ceil((first + last) / 7) * 7;
    const weekdays = Array.from(
      { length: 7 },
      (_, i) =>
        `<span>${new Date(2026, month, 1 - first + i).toLocaleDateString(locale, { weekday: "short" })}</span>`,
    );
    const days = Array.from({ length: cells }, (_, i) => {
      const day = i + 1 - first;
      const outside = day < 1 || day > last;
      const dot = dots[day];
      return `<div data-day="${day}" class="${outside ? "outside" : day === selected ? "selected" : ""}">
        ${new Date(2026, month, day).getDate()}${dot ? `<i class="${dot}"></i>` : ""}
      </div>`;
    });
    return `<div class="dm-grid ${variant}">${weekdays.join("")}${days.join("")}</div>`;
  }

  function calendar() {
    const month = 5;
    const today = new Date(2026, month, 16);
    const dots = [
      "green",
      "green",
      "red",
      "green",
      "orange",
      "red",
      "orange",
      "yellow",
      "yellow",
      "green",
      "red",
      "yellow",
      "red",
      "orange",
      "yellow",
      "yellow",
      "green",
    ];
    const current = monthGrid(month, today.getDate(), dots, "dm-this-month");
    const separator = /^(zh|ja)/.test(locale) ? "、" : ", ";
    const card = (emoji, name, time, detail, variant = "") =>
      `<div class="dm-card ${variant}">
        <span>${emoji}</span><div><time>${time}</time><b>${name}</b><div>${detail}</div></div>
      </div>`;
    return `<div class="dm-month"><span class="dm-prev">${icon("left")}</span>
        <div class="dm-month-names">
          <span class="dm-this-title">${today.toLocaleDateString(locale, { month: "long", year: "numeric" })}</span>
        </div>
        ${icon("right")}</div>
      <div class="dm-calendar-window"><div class="dm-calendar-body">
      <div class="dm-grids">${current}</div>
      <div class="dm-records"><div class="dm-current"><div class="dm-day"><span>${t.today}</span><b>${today.toLocaleDateString(locale, { weekday: "long" })}</b>${today.toLocaleDateString(locale, { dateStyle: "long" })}</div>
      ${card("🌅", t.meal, t.breakfastTime, t.foods.join(separator))}
      ${card("💩", t.stool, t.stoolTime, t.amount)}
      <div class="dm-slot">
        <div class="dm-card dm-empty">${icon("plus")}<b>${t.add}</b></div>
        ${card("☀️", t.lunch, t.lunchTime, [t.picks[0], t.picks[3]].join(separator), "dm-result")}
      </div>
      </div></div>
      </div></div>
      <div class="dm-fab">${icon("plus")}</div>
      ${tabs(0)}`;
  }

  function editor(t) {
    const emojis = ["🍚", "🍜", "🥗", "🍗", "🥦", "🍲", "🐟", "🍝"];
    const chips = (count) =>
      t.picks
        .map((name, i) => {
          if ((count >= 1 && i === 0) || (count === 2 && i === 3)) return "";
          const target =
            count === 0 && i === 0
              ? "dm-rice"
              : count === 1 && i === 3
                ? "dm-chicken"
                : "";
          return `<span class="${target}">${emojis[i]} ${name}</span>`;
        })
        .join("");
    return `<div class="dm-shade"></div>
      <div class="dm-editor">
        <div class="dm-title">${icon("close")}${t.edit}<span class="dm-save">${t.save}</span></div>
        <b>${t.items}</b><div class="dm-input">${t.input}<span>${icon("plus")}</span></div>
        ${[0, 3].map((i) => `<div class="dm-food dm-item-${i}"><span>${emojis[i]}</span>${t.picks[i]}${icon("trash")}</div>`).join("")}
        <div class="dm-lower">
          <b>${t.quick}</b>
          <div class="dm-picks">${[0, 1, 2].map((n) => `<div class="dm-stage-${n}">${chips(n)}</div>`).join("")}</div>
          <b>${t.photos}</b><div class="dm-photo">${icon("plus")}</div>
          <b>${t.time}</b><div class="dm-time">${t.lunchTime}</div>
        </div>
      </div>`;
  }

  function screen(content, touches) {
    return `<div class="dm-screen" aria-hidden="true">
      <div class="dm-status">12:04<svg width="78" height="16" viewBox="0 0 78 16" fill="currentColor">
        <path d="M0 14v-4h3v4zm5 0V7h3v7zm5 0V4h3v10zm5 0V1h3v13zM23 5q10-9 20 0l-2 2q-8-7-16 0zm4 4q6-6 12 0l-2 2q-4-4-8 0zm3 3q3-3 6 0l-3 3z"/>
        <rect x="49" y="2" width="25" height="12" rx="4" fill="none" stroke="currentColor" opacity=".45"/>
        <rect x="51" y="4" width="21" height="8" rx="2"/><path d="M76 6v4q4-2 0-4"/>
      </svg></div>
      ${content}
      ${touches.map((_, i) => `<i class="dm-touch dm-tap-${i}"></i>`).join("")}
    </div>`;
  }

  // One clock for the scene. Each track holds its last value between cues.
  function animate(root, duration, touches, timeline) {
    const tracks = [];
    const slide = "cubic-bezier(.32,.72,0,1)";
    const y = (distance) => "translateY(" + distance + ")";
    function track(selector, property, cues) {
      const frames = cues.map(([ms, value, easing = "ease-out"]) => ({
        offset: ms / duration,
        [property]: value,
        easing,
      }));
      root.querySelectorAll(selector).forEach((element) => {
        const animation = element.animate(frames, {
          duration,
          iterations: Infinity,
        });
        animation.pause();
        tracks.push(animation);
      });
    }
    touches.forEach(([selector, start], i) => {
      const circle = ".dm-tap-" + i;
      // Lead the action, then clear the indicator before the target moves.
      track(circle, "opacity", [
        [0, 0],
        [start - 660, 0],
        [start - 410, 1],
        [start, 1],
        [start + 170, 0],
        [duration, 0],
      ]);
      track(circle, "transform", [
        [0, "scale(.8)"],
        [start - 660, "scale(.85)"],
        [start - 360, "scale(1)"],
        [start, "scale(1)"],
        [start + 170, "scale(1.12)"],
        [duration, "scale(1.12)"],
      ]);
    });
    timeline({ track, duration, y, slide });
    return tracks;
  }

  function mealTimeline({ track, duration, y, slide }) {
    mealTouches.forEach(([selector, start]) => {
      const [rest, pressed] =
        selector === ".dm-save"
          ? ["#d98a68", "#bc6c48"]
          : [selector === ".dm-empty" ? "white" : "#f7f5f3", "#eae5e0"];
      track(selector, "backgroundColor", [
        [0, rest],
        [start - 300, rest],
        [start - 80, pressed],
        [start + 90, pressed],
        [start + 370, rest],
        [duration, rest],
      ]);
    });

    track(".dm-shade", "opacity", [
      [0, 0],
      [1700, 0, slide],
      [2200, 0.8],
      [7800, 0.8, slide],
      [8300, 0],
      [duration, 0],
    ]);
    // Let the visible chip rows determine the space above Photos.
    const heights = [0, 1, 2].map((i) => "var(--picks-" + i + ", 0px)");
    track(".dm-picks", "height", [
      [0, heights[0]],
      [4090, heights[0], slide],
      [4420, heights[1]],
      [5790, heights[1], slide],
      [6120, heights[2]],
      [8400, heights[2]],
      [8500, heights[0]],
      [duration, heights[0]],
    ]);
    // Each food adds 56px plus an 8px gap.
    const closed = y("101%"),
      open = y("0px");
    track(".dm-editor", "transform", [
      [0, closed],
      [1700, closed, slide],
      [2200, y("128px")],
      [4090, y("128px"), slide],
      [4420, y("64px")],
      [5790, y("64px"), slide],
      [6120, open],
      [7800, open, slide],
      [8300, closed],
      [duration, closed],
    ]);
    track(".dm-lower", "transform", [
      [0, y("-128px")],
      [4090, y("-128px"), slide],
      [4420, y("-64px")],
      [5790, y("-64px"), slide],
      [6120, open],
      [8400, open],
      [8500, y("-128px")],
      [duration, y("-128px")],
    ]);
    track(".dm-save", "opacity", [
      [0, 0.48],
      [4090, 0.48],
      [4350, 1],
      [8400, 1],
      [8500, 0.48],
      [duration, 0.48],
    ]);
    for (const [id, start] of [
      [0, 4090],
      [3, 5790],
    ]) {
      track(".dm-item-" + id, "opacity", [
        [0, 0],
        [start + 90, 0],
        [start + 300, 1],
        [8400, 1],
        [8500, 0],
        [duration, 0],
      ]);
      track(".dm-item-" + id, "transform", [
        [0, y("-6px")],
        [start + 90, y("-6px")],
        [start + 300, open],
        [8400, open],
        [8500, y("-6px")],
        [duration, y("-6px")],
      ]);
    }
    track(".dm-stage-0", "opacity", [
      [0, 1],
      [4090, 1],
      [4210, 0],
      [8400, 0],
      [8500, 1],
      [duration, 1],
    ]);
    track(".dm-stage-1", "opacity", [
      [0, 0],
      [4210, 0],
      [4380, 1],
      [5790, 1],
      [5910, 0],
      [duration, 0],
    ]);
    track(".dm-stage-2", "opacity", [
      [0, 0],
      [5910, 0],
      [6080, 1],
      [8400, 1],
      [8500, 0],
      [duration, 0],
    ]);
    track(".dm-empty", "opacity", [
      [0, 1],
      [7740, 1],
      [7890, 0],
      [11000, 0],
      [11300, 1],
      [duration, 1],
    ]);
    track(".dm-result", "opacity", [
      [0, 0],
      [7890, 0],
      [7990, 1],
      [10700, 1],
      [11000, 0],
      [duration, 0],
    ]);
  }

  function mount(name, content, duration, touches, timeline) {
    const host = reel.querySelector('[data-demo="' + name + '"]');
    if (!host) return;
    const markup = screen(content, touches);
    host.classList.add("dm-live");
    host.insertAdjacentHTML("beforeend", markup);
    const scene = host.lastElementChild;
    const tracks = animate(scene, duration, touches, timeline);
    host.tracks = tracks;
    // Only settle an interrupted page change. Other frames resume exactly in place.
    if (name === "insights") {
      host.settle = () => {
        const clock = tracks[0].currentTime;
        if (clock == null) return;
        const ms = clock % duration;
        for (const [from, to] of [
          [4720, 5160],
          [11900, 12300],
        ]) {
          if (ms <= from || ms >= to) continue;
          const end = ms - from < (to - from) * 0.2 ? from : to;
          for (const track of tracks) track.currentTime = clock - ms + end;
        }
      };
    }
    const picks = scene.querySelector(".dm-picks");
    const stages = Array.from(picks?.children || []);
    function size() {
      scene.style.transform = "scale(" + host.clientWidth / 390 + ")";
      stages.forEach((stage, i) =>
        picks.style.setProperty("--picks-" + i, stage.offsetHeight + "px"),
      );
      touches.forEach(([selector, , scrollY = 0], i) => {
        let target = scene.querySelector(selector);
        const circle = scene.querySelector(".dm-tap-" + i);
        let x = target.offsetWidth / 2,
          y = target.offsetHeight / 2;
        if (picks && target.closest(".dm-editor")) {
          const stage = target.closest(".dm-picks > div") || stages[2];
          y += picks.offsetHeight - stage.offsetHeight;
        }
        while (target && target !== scene) {
          x += target.offsetLeft;
          y += target.offsetTop;
          target = target.offsetParent;
        }
        circle.style.left = x + "px";
        circle.style.top = y - scrollY + "px";
      });
    }
    const observer = new ResizeObserver(size);
    observer.observe(host);
    stages.forEach((stage) => observer.observe(stage));
    signal.addEventListener(
      "abort",
      () => {
        observer.disconnect();
        tracks.forEach((track) => track.cancel());
      },
      { once: true },
    );
    document.fonts?.ready.then(() => {
      if (!signal.aborted) size();
    });
    size();
  }
  const locale = "en";

  const clock = (hour, minute) =>
    new Date(2026, 5, 16, hour, minute).toLocaleTimeString(locale, {
      hour: "numeric",
      minute: "2-digit",
    });
  t.breakfastTime = clock(9, 4);
  t.stoolTime = clock(9, 18);
  t.lunchTime = clock(12, 0);
  mount("meal", calendar() + editor(t), 11600, mealTouches, mealTimeline);
  const { symptoms, foods, finding } = labels;
  const bloat = symptoms[0];
  const days = (count) =>
    (count === 1 ? labels.day : labels.days).replace("{{count}}", count);
  const date = (day) =>
    new Date(2026, 5, day).toLocaleDateString(locale, {
      month: "short",
      day: "numeric",
    });
  const decimal = (number) => number.toLocaleString(locale);
  const periods = [7, 14, 30, 90];
  // June 4–17: each array holds the severity of individual episodes that day.
  // Height shows episode count. The ranking counts days, including four in the prior period.
  const episodes = [
    [],
    [1, 6],
    [3],
    [4],
    [3],
    [4],
    [7, 8],
    [],
    [4],
    [5],
    [],
    [],
    [3],
    [],
  ];
  const activeDays = episodes.filter((day) => day.length).length;
  const maxCount = Math.max(...episodes.map((day) => day.length));
  const selectedDay = 6;
  const trendDate = (index) => date(4 + index);
  const ranking = {
    30: [
      [0, activeDays + 4],
      [1, 5],
      [2, 3],
      [3, 2],
      [5, 2],
    ],
    14: [
      [0, activeDays],
      [1, 3],
      [2, 2],
      [3, 1],
      [4, 1],
    ],
  };

  function filters(period) {
    return `<div class="dm-filters">${periods
      .map(
        (n, i) =>
          `<span class="dm-range-${n} ${period === n ? "active" : ""}">${labels.ranges[i]}</span>`,
      )
      .join("")}</div>`;
  }

  function toleranceCard() {
    // Food tolerance uses a separate 30-day window, even when the symptom filter changes.
    const items = [
      ["🥔", labels.potato, 15, 15],
      ["🧃", foods[4], 11, 8],
      ["🥣", foods[5], 10, 7],
    ];
    const rows = items.map(([emoji, name, total, safe]) => {
      const stats = labels.stats
        .replace("{{total}}", total)
        .replace("{{safe}}", safe)
        .replace("{{percentage}}", Math.round((100 * safe) / total));
      return `<div class="dm-food-stat"><span>${emoji}</span>
        <div>${name}<i class="${safe === total ? "high" : "good"}"></i><small>${stats}</small></div>
      </div>`;
    });
    return `<div class="dm-tolerance">
      <div class="dm-tolerance-head">
        <div><b>${labels.tolerated}</b><small>${labels.range}</small></div>
        ${icon("help")}
      </div>
      ${rows.join("")}
    </div>`;
  }

  function insights(period) {
    const rows = ranking[period]
      .map(([id, count], i) => {
        const [nextId, nextCount] = ranking[14][i];
        return `<div class="dm-stat dm-row-${i}">
        <div class="dm-stat-label"><span>${symptoms[id]}</span><small>${days(count)}</small></div>
        <div class="dm-stat-label dm-next"><span>${symptoms[nextId]}</span><small>${days(nextCount)}</small></div>
        <div class="dm-rail"><i style="width:${(100 * count) / period}%"></i></div>
      </div>`;
      })
      .join("");
    return `<div class="dm-insights">
      <div class="dm-heading">${t.tabs[1]}<span class="dm-ai">${icon("sparkle")} ${labels.ai}</span></div>
      <div class="dm-finding"><span>${icon("alert")}</span>${finding}</div>
      <div class="dm-rank">
        <b>${labels.rank}</b>${filters(period)}${rows}
        <div class="dm-all">${labels.all}</div>
      </div>
      ${toleranceCard()}
    </div>${tabs(1)}`;
  }

  function detail() {
    const stats = [
      [activeDays, activeDays],
      [3, 3],
      [2, 4],
      [4, 9],
      [2, 6],
      [1, 4],
      [1, 4],
    ];
    return `<div class="dm-detail">
      <div class="dm-detail-nav"><span>${icon("left")}</span>${icon("help")}</div>
      ${filters(14)}
      <div class="dm-readout">
        <div class="dm-total"><b>${labels.summary}</b>
          <div><em>↗</em> ${labels.delta}</div>
          <div><em>↘</em> ${labels.average} ${decimal(5.3)} → ${decimal(4.4)}</div>
        </div>
      </div>
      <div class="dm-plot">${episodes
        .map((day, i) => {
          const peak = Math.max(0, ...day);
          const height = day.length
            ? Math.max(24, (88 * day.length) / maxCount)
            : 3;
          const opacity = !peak ? 0.12 : peak < 4 ? 0.75 : peak < 7 ? 0.9 : 1;
          return `<div class="dm-bar-${i}">${
            i === selectedDay
              ? `
          <span class="dm-guide"></span>
          <div class="dm-point">${labels.point}<small>${trendDate(i)}</small></div>`
              : ""
          }
          <i style="height:${height}px;opacity:${opacity}"></i></div>`;
        })
        .join("")}
      </div>
      <div class="dm-axis"><span>${trendDate(0)}</span><span>${trendDate(episodes.length - 1)}</span></div>
      <b>${labels.before}</b>
      ${stats
        .map(
          ([n, total], i) =>
            `<div class="dm-food-stat"><span>${["🧅", "🥪", "🥚", "🍞", "🧃", "🥣", "🍌"][i]}</span>
          <div>${foods[i]}<small>${labels.frequency
            .replace("{{total}}", total)
            .replace("{{before}}", n)
            .replace(
              "{{percentage}}",
              Math.round((100 * n) / total),
            )}</small></div>
        </div>`,
        )
        .join("")}
    </div>`;
  }

  function shareSheet() {
    const share = (count) => labels.share.replace("{{count}}", count);
    return `<div class="dm-shade"></div>
      <div class="dm-share">
        <div class="dm-title">${icon("close")}${labels.ai}</div>
        <div class="dm-description">${labels.description}</div>
        ${periods.map((n) => `<div class="dm-option dm-period-${n}"><span>${labels.lastDays.replace("{{count}}", n)}</span>${icon("check")}</div>`).join("")}
        <div class="dm-share-count"><span>${share(101)}</span><span>${share(28)}</span></div>
        <div class="dm-copy">${labels.copy}</div>
      </div>
      <div class="dm-toast">${icon("check")}${labels.copied}</div>`;
  }

  // Cues use the same clock as the touch indicators. No real clipboard or sharing actions.
  function symptomTimeline({ track, slide, duration }) {
    function change(selector, property, before, after) {
      track(selector, property, [
        [0, before],
        [2210, before],
        [2560, after],
        [7300, after],
        [7600, before],
        [duration, before],
      ]);
    }
    const white = "#fff",
      ink = "#251e18",
      brand = "#d98a68",
      paper = "#f7f5f3";
    change(".dm-rank .dm-range-30", "backgroundColor", brand, paper);
    change(".dm-rank .dm-range-30", "color", white, ink);
    change(".dm-rank .dm-range-14", "backgroundColor", paper, brand);
    change(".dm-rank .dm-range-14", "color", ink, white);
    // Alternate labels occupy the same line. Fade out before the next one enters.
    track(".dm-stat-label:first-child", "opacity", [
      [0, 1],
      [2210, 1],
      [2380, 0],
      [7450, 0],
      [7600, 1],
      [duration, 1],
    ]);
    track(".dm-next", "opacity", [
      [0, 0],
      [2380, 0],
      [2560, 1],
      [7300, 1],
      [7450, 0],
      [duration, 0],
    ]);
    ranking[30].forEach(([, count], i) => {
      change(
        ".dm-row-" + i + " i",
        "width",
        (100 * count) / 30 + "%",
        (100 * ranking[14][i][1]) / 14 + "%",
      );
    });
    track(".dm-row-0", "backgroundColor", [
      [0, white],
      [4420, white],
      [4610, paper],
      [5000, white],
      [duration, white],
    ]);
    track(".dm-status", "backgroundColor", [
      [0, paper],
      [4720, paper],
      [5080, white],
      [11900, white],
      [12300, paper],
      [duration, paper],
    ]);
    // Slide an opaque page over the list. A paused frame must not blend the two.
    track(".dm-detail", "transform", [
      [0, "translateX(101%)"],
      [4720, "translateX(101%)", slide],
      [5160, "translateX(0)"],
      [11900, "translateX(0)", slide],
      [12300, "translateX(101%)"],
      [duration, "translateX(101%)"],
    ]);
    episodes.forEach((day, i) => {
      if (!day.length) return;
      const start = 5050 + i * 40;
      track(".dm-bar-" + i + " i", "transform", [
        [0, "scaleY(0)"],
        [start, "scaleY(0)", slide],
        [start + 520, "scaleY(1)"],
        [duration, "scaleY(1)"],
      ]);
    });
    track(".dm-guide, .dm-point", "opacity", [
      [0, 0],
      [8300, 0],
      [8520, 1],
      [duration, 1],
    ]);
    track(".dm-total", "opacity", [
      [0, 1],
      [8140, 1],
      [8300, 0],
      [duration, 0],
    ]);
  }

  function shareTimeline({ track, slide, duration, y }) {
    track(".dm-shade", "opacity", [
      [0, 0],
      [2000, 0, slide],
      [2500, 0.8],
      [7550, 0.8, slide],
      [8050, 0],
      [duration, 0],
    ]);
    track(".dm-share", "transform", [
      [0, y("101%")],
      [2000, y("101%"), slide],
      [2500, y(0)],
      [7550, y(0), slide],
      [8050, y("101%")],
      [duration, y("101%")],
    ]);
    function switchPeriod(selector, prop, from, to) {
      track(selector, prop, [
        [0, from],
        [4530, from],
        [4750, to],
        [duration, to],
      ]);
    }
    switchPeriod(".dm-period-90", "color", "#d98a68", "#94867b");
    switchPeriod(".dm-period-7", "color", "#94867b", "#d98a68");
    switchPeriod(".dm-period-90 svg", "opacity", 1, 0);
    switchPeriod(".dm-period-7 svg", "opacity", 0, 1);
    track(".dm-share-count span:first-child", "opacity", [
      [0, 1],
      [4530, 1],
      [4640, 0],
      [duration, 0],
    ]);
    track(".dm-share-count span:last-child", "opacity", [
      [0, 0],
      [4640, 0],
      [4750, 1],
      [duration, 1],
    ]);
    track(".dm-copy", "backgroundColor", [
      [0, "transparent"],
      [6970, "transparent"],
      [7240, "rgba(241,239,237,.7)"],
      [7700, "transparent"],
      [duration, "transparent"],
    ]);
    track(".dm-toast", "opacity", [
      [0, 0],
      [7960, 0],
      [8270, 1],
      [10400, 1],
      [10800, 0],
      [duration, 0],
    ]);
    track(".dm-toast", "transform", [
      [0, y("-18px")],
      [7960, y("-18px"), slide],
      [8330, y(0)],
      [duration, y(0)],
    ]);
  }

  mount(
    "insights",
    insights(30) + detail(),
    13000,
    [
      [".dm-rank .dm-range-14", 2040],
      [".dm-row-0 .dm-next span", 4480],
      [`.dm-bar-${selectedDay}`, 8140],
      [".dm-detail-nav span", 11660],
    ],
    symptomTimeline,
  );
  mount(
    "share",
    insights(14) + shareSheet(),
    11500,
    [
      [".dm-ai", 1760],
      [".dm-period-7 span", 4340],
      [".dm-copy", 7310],
    ],
    shareTimeline,
  );
}
