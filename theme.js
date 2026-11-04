/* Colour themes: a switcher on the left edge. The choice is remembered in this browser. */
(function () {
  const THEMES = [
    { id: "navy", name: "Navy & Solar Amber (professional)", a: "#f2a516", b: "#07142a" },
    { id: "loops", name: "Design Loops (coral + violet)", a: "#e03a78", b: "#07060a" },
    { id: "gold", name: "Gold & Forest", a: "#c99a4b", b: "#1a2118" },
    { id: "blue", name: "Solar Blue", a: "#2f80ed", b: "#0b1424" },
    { id: "emerald", name: "Emerald", a: "#1fa971", b: "#0a1612" },
    { id: "sunset", name: "Sunset Orange", a: "#f2711c", b: "#1a0f0a" },
    { id: "purple", name: "Royal Purple", a: "#8b5cf6", b: "#110c1f" },
    { id: "crimson", name: "Crimson", a: "#e11d48", b: "#140a0d" }
  ];
  const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
  let saved = "navy"; try { saved = localStorage.getItem("theme3") || "navy"; } catch (e) {}
  if (!THEMES.some(t => t.id === saved)) saved = "navy";

  const box = document.createElement("aside");
  box.className = "themer"; box.setAttribute("aria-label", "Theme colour");
  box.innerHTML = '<button class="tbtn" type="button" aria-expanded="false" aria-label="Change colour theme" title="Change colour theme"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/></svg></button>' +
    '<div class="tpanel"><p>Theme colour</p>' + THEMES.map(t => '<button class="sw" type="button" data-id="' + t.id + '" title="' + t.name + '" aria-label="' + t.name + '"><i style="background:linear-gradient(135deg,' + t.a + ' 50%,' + t.b + ' 50%)"></i><span>' + t.name + '</span></button>').join("") + '</div>';
  document.body.appendChild(box);
  const sw = document.createElement("button"); sw.type = "button"; sw.className = "anim-switch";
  const setAnim = on => { document.documentElement.classList.toggle("noanim", !on); sw.textContent = on ? "Animation: ON" : "Animation: OFF"; try { localStorage.setItem("anim", on ? "1" : "0"); } catch (e) {} };
  let a0 = "1"; try { a0 = localStorage.getItem("anim") || "1"; } catch (e) {}
  setAnim(a0 !== "0"); sw.addEventListener("click", () => setAnim(document.documentElement.classList.contains("noanim")));
  box.querySelector(".tpanel").appendChild(sw);

  const btn = box.querySelector(".tbtn");
  btn.addEventListener("click", () => { const o = box.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!box.contains(e.target)) { box.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });

  function apply(id, store) {
    if (id === "gold") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", id);
    box.querySelectorAll(".sw").forEach(s => s.classList.toggle("on", s.dataset.id === id));
    const d = getComputedStyle(root).getPropertyValue("--deep").trim(); if (meta && d) meta.setAttribute("content", d);
    if (store) { try { localStorage.setItem("theme3", id); } catch (e) {} }
    dispatchEvent(new Event("themechange"));
  }
  box.querySelectorAll(".sw").forEach(s => s.addEventListener("click", () => apply(s.dataset.id, true)));
  apply(saved, false);
})();
