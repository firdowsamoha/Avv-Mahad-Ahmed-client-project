const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const moves = !matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Light and dark mode: follows the device until the visitor chooses */
{
  const root = document.documentElement, btn = $(".theme-btn"), device = matchMedia("(prefers-color-scheme: dark)");
  const set = (theme) => {
    root.dataset.theme = theme;
    btn.setAttribute("aria-pressed", theme === "dark");
  };
  const saved = () => { try { return localStorage.getItem("theme"); } catch { return null; } };
  set(root.dataset.theme);
  let chosen = !!saved();
  btn.addEventListener("click", () => {
    chosen = true;
    set(root.dataset.theme === "dark" ? "light" : "dark");
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  });
  device.addEventListener("change", (e) => chosen || set(e.matches ? "dark" : "light"));
}

/* Mobile menu */
{
  const btn = $(".menu-btn"), nav = $("#nav");
  const set = (open) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Close" : "Menu";
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && set(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); }
  });
}

/* Mark the current section in the navigation */
{
  const links = $$("#nav a:not(.btn)"), sections = links.map((a) => $(a.getAttribute("href")));
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.35;
    let now = sections.findLastIndex((s) => s.getBoundingClientRect().top <= line);
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = links.length - 1;
    links.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
}

/* The line that links the main points and draws itself while scrolling */
{
  const route = $(".route"), svg = $(".journey"), line = $(".j-line"), head = $(".j-head");
  const points = $$(".point");
  let samples = [], stops = [], total = 0, now = 0, running = false;

  const build = () => {
    const R = route.getBoundingClientRect(), wide = innerWidth >= 1024, lane = 9;
    const at = (el) => el.getBoundingClientRect();
    const p = points.map((el) => {
      const b = at(el), sec = el.closest("section");
      return { x: b.left + b.width / 2 - R.left, left: b.left - R.left, y: b.top + b.height / 2 - R.top, top: b.top - R.top, end: at(sec).bottom - R.top - parseFloat(getComputedStyle(sec).paddingBottom) + 12 };
    });
    const y0 = at($(".jumps")).bottom - R.top + 16;
    const curve = (x0, a, x1, b) => `C${x0} ${(a + b) / 2} ${x1} ${(a + b) / 2} ${x1} ${b}`;
    let d = `M${R.width / 2} ${y0}`, x = R.width / 2, y = y0;
    p.forEach((n, i) => {
      if (wide) {
        d += curve(x, y, n.x, n.top) + `L${n.x} ${n.y}`;
        x = n.x;
        y = n.end;
        if (i < p.length - 1) d += `L${x} ${y}`;
      } else {
        // small screens: the line runs in the page margin, beside the text
        if (!i) d += curve(x, y, lane, n.top);
        d += `L${lane} ${n.y - 22}Q${lane} ${n.y} ${n.left + 6} ${n.y}`;
        if (i < p.length - 1) d += `M${n.left + 6} ${n.y}Q${lane} ${n.y} ${lane} ${n.y + 22}`;
      }
    });
    svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    line.setAttribute("d", d);
    total = line.getTotalLength();
    samples = Array.from({ length: 601 }, (_, i) => { const l = (total * i) / 600; return [l, line.getPointAtLength(l).y]; });
    stops = p.map((n) => n.top + 8);
    line.style.strokeDasharray = `${total} ${total}`;
    move();
  };
  const lengthAt = (y) => {
    const i = samples.findIndex((q) => q[1] >= y);
    if (i < 0) return total;
    if (!i) return 0;
    const [l0, a] = samples[i - 1], [l1, b] = samples[i];
    return l0 + ((l1 - l0) * (y - a)) / (b - a || 1);
  };
  const goal = () => {
    if (!moves || innerHeight + scrollY >= document.documentElement.scrollHeight - 4) return total;
    return lengthAt(innerHeight * 0.62 - route.getBoundingClientRect().top);
  };
  const draw = () => {
    line.style.strokeDashoffset = total - now;
    const pt = line.getPointAtLength(now);
    head.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    points.forEach((el, i) => el.classList.toggle("on", pt.y >= stops[i]));
  };
  const step = () => {
    const g = goal();
    now += (g - now) * 0.16;
    if (Math.abs(g - now) < 0.5) now = g;
    draw();
    if (now !== g) requestAnimationFrame(step); else running = false;
  };
  const move = () => {
    if (!moves) { now = total; return draw(); }
    if (!running) { running = true; requestAnimationFrame(step); }
  };
  addEventListener("scroll", move, { passive: true });
  const watch = new ResizeObserver(build);
  watch.observe(route);
  document.fonts?.ready.then(build);
}

/* "Certificates of appreciation" shape: opens a list with every certificate */
{
  const btn = $("#awards-btn"), box = $("#awards");
  const set = (open) => { box.hidden = !open; btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", () => {
    set(box.hidden);
    if (!box.hidden) box.scrollIntoView({ block: "nearest", behavior: moves ? "smooth" : "auto" });
  });
  const close = () => { set(false); btn.focus(); };
  $(".aw-close").addEventListener("click", close);
  box.closest(".body").addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) close(); });
  set(false);
}

/* Shown only until a CV file is set in content.js */
$("#cv-missing")?.addEventListener("click", () => { $("#cv-note").hidden = false; });

/* Contact form */
{
  const form = $("#form"), done = $(".done"), wait = $(".form-wait"), send = $("button", form);
  const messages = {
    "f-name": "Enter your name.",
    "f-email": "Enter your email address.",
    "f-service": "Choose the service you need.",
    "f-message": "Write a short message about what you need.",
  };
  form.noValidate = true;
  const check = (id) => {
    const el = $("#" + id);
    const bad = !el.value.trim() ? messages[id]
      : id === "f-email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()) ? "Enter a complete email address, such as name@example.com." : "";
    $("#" + id + "-err").textContent = bad;
    el.setAttribute("aria-invalid", !!bad);
    return !bad;
  };
  form.addEventListener("input", (e) => e.target.getAttribute("aria-invalid") === "true" && check(e.target.id));

  // "Request this service" links choose that service in the form
  $$("[data-service]").forEach((a) => a.addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    $("#f-service").value = a.dataset.service;
    if ($("#f-service").getAttribute("aria-invalid")) check("f-service");
  }));

  const finish = (title, text, sent) => {
    $("h3", done).textContent = title;
    $(".done-text", done).textContent = text;
    $(".actions", done).hidden = $("[data-edit]", done).hidden = sent;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  };
  $("[data-edit]").addEventListener("click", () => { done.hidden = true; form.hidden = false; $("#f-message").focus(); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bad = Object.keys(messages).filter((id) => !check(id));
    if (bad.length) return $("#" + bad[0]).focus();

    const data = Object.fromEntries([...new FormData(form)].map(([key, v]) => [key, v.trim()]));
    const endpoint = form.getAttribute("action");

    const subject = `Consultation request: ${data.service}`;
    // Used when no form service is connected or it did not accept the message:
    // hands the message to the visitor's own email or WhatsApp.
    const handOver = (title, text) => {
      const body = `${data.message}\n\nName: ${data.name}\nEmail: ${data.email}\n${data.organization ? `Organization: ${data.organization}\n` : ""}Service needed: ${data.service}`;
      $("[data-by=email]").href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      $("[data-by=wa]").href = `${form.dataset.wa}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`;
      finish(title, text, false);
    };
    if (!endpoint) return handOver("Your message is ready, but not sent yet", "Choose how to send it. Your email app or WhatsApp will open with the message filled in, and you press send there.");

    const label = send.textContent;
    send.disabled = true;
    send.textContent = "Sending";
    // The form service can take most of a minute to answer
    const slow = setTimeout(() => { wait.textContent = "Still sending. This can take up to a minute, so please keep this page open."; }, 3000);
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, signal: AbortSignal.timeout(100000), body: JSON.stringify({ ...data, _subject: subject, _template: "table" }) });
      const reply = await res.json().catch(() => ({}));
      // Some services answer 200 with success "false", for example before the form is activated
      if (!res.ok || String(reply.success) === "false") throw new Error(res.status);
      form.reset();
      finish("Your message was sent", "Thank you. I will reply to the email address you gave.", true);
    } catch (err) {
      if (err.name === "TimeoutError") handOver("We could not confirm your message", "The form service did not answer, so your message may not have arrived. To be sure, send it by email or WhatsApp: it is already filled in, and you press send there.");
      else handOver("Your message was not sent", "The form could not deliver it. Send the same message by email or WhatsApp instead: it is already filled in, and you press send there.");
    } finally {
      clearTimeout(slow);
      wait.textContent = "";
      send.disabled = false;
      send.textContent = label;
    }
  });
}

/* Motion: all of it is skipped when the visitor prefers reduced motion */
if (moves) {
  // Blocks fade in when first reached
  const blocks = $$(".jumps, .about-text, .facts, .skill, .service, .project, .degrees, .feature, .sheet");
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      target.style.setProperty("--d", `${Math.min(i, 6) * 60}ms`);
      target.classList.add("in");
      seen.unobserve(target);
    });
  }, { rootMargin: "100000px 0px -8% 0px" });
  blocks.forEach((el) => { el.classList.add("rv"); seen.observe(el); });
}
