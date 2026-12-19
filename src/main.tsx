import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Phone,
  MapPin,
  Menu,
  X,
  MoveHorizontal,
  HelpCircle,
  Utensils,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/lora/500-italic.css";
import "./style.css";
import { info as b, menu, faq } from "./data";
const Scene = lazy(() => import("./Viewer"));
const Emblem = lazy(() =>
  import("./Viewer").then((m) => ({ default: m.Sign })),
);
gsap.registerPlugin(ScrollTrigger);
function Logo() {
  return (
    <Link to="/" aria-label={b.name}>
      <svg width="106" height="64" viewBox="0 0 110 68" fill="currentColor">
        <g
          transform="rotate(-5 55 34)"
          fontFamily="Barlow Condensed"
          fontWeight="800"
          textAnchor="middle"
        >
          <text x="55" y="33" fontSize="35">
            PHỞ
          </text>
          <text x="55" y="61" fontSize="32">
            NGUYỄN
          </text>
          <path d="M5 19l17 4v3L5 24zm82 4 17-4v5l-17 2z" />
        </g>
      </svg>
    </Link>
  );
}
function Breakdown({ vi }: { vi: boolean }) {
  let p = useRef({ progress: 0 }),
    el = useRef<HTMLElement>(null);
  useEffect(() => {
    let anim = gsap.to(p.current, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: el.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (t) =>
          el.current?.style.setProperty(
            "--reveal",
            String(
              Math.min(
                1,
                Math.max(0, (t.progress - 0.28) * 9, 0),
                Math.max(0, (0.83 - t.progress) * 9),
              ),
            ),
          ),
      },
    });
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);
  return (
    <section className="scroll" ref={el}>
      <div>
        <small>TRONG MỘT TÔ PHỞ</small>
        <h2>{vi ? "Trong tô phở có gì?" : "What’s in a bowl?"}</h2>
        <Viewer progress={p.current} />
        {[
          "Rau thơm|Fresh herbs",
          "Thịt bò|Beef",
          "Bánh phở|Rice noodles",
          "Nước dùng|Broth",
        ].map((v, i) => (
          <label key={i} style={{ top: 36 + 10 * i + "%" }}>
            {v.split("|").map((x) => (
              <div key={x}>{x}</div>
            ))}
          </label>
        ))}
      </div>
    </section>
  );
}
function App() {
  let path = useLocation().pathname;
  let [vi, V] = useState(localStorage.lang === "vi"),
    [open, O] = useState(false),
    [q, Q] = useState(""),
    [cat, C] = useState(""),
    [i, I] = useState(0),
    [modal, M] = useState(false);
  let dialog = useRef<HTMLDialogElement>(null);
  let t = (a: string, c: string) => (vi ? c : a);
  useEffect(() => {
    localStorage.lang = document.documentElement.lang = vi ? "vi" : "en";
  }, [vi]);
  useEffect(() => {
    O(false);
    Q("");
    C("");
    M(false);
    window.scrollTo(0, 0);
    if (path === "/food") document.querySelector(".scroll")?.scrollIntoView();
  }, [path]);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
  }, [modal]);
  let nav = ["/", "/menu", "/food", "/visit", "/help"].map((a, j) => (
    <Link
      key={a}
      className={path === a ? "active" : ""}
      onClick={() => {
        O(false);
        if (a === path)
          a === "/food"
            ? document.querySelector(".scroll")?.scrollIntoView()
            : window.scrollTo(0, 0);
      }}
      to={a}
    >
      {
        (vi
          ? ["Trang chủ", "Thực đơn", "Món ăn", "Địa chỉ", "Trợ giúp"]
          : ["Home", "Menu", "Our Food", "Visit", "Help"])[j]
      }
    </Link>
  ));
  let lang = (
    <button onClick={() => V(!vi)}>
      <span className={!vi ? "accent" : ""}>EN</span> /{" "}
      <span className={vi ? "accent" : ""}>VI</span>
    </button>
  );
  let dir = t("Get Directions", "Chỉ đường"),
    directions = (
      <a className="btn" href={b.directions}>
        <MapPin />
        {dir}
      </a>
    ),
    phone = (
      <a className="btn outlineBtn" href={b.tel}>
        <Phone />
        {b.phone}
      </a>
    );
  let explore = (
    <Link className="btn" to="/menu">
      {t("Explore Menu", "Xem thực đơn")}
      <ArrowUpRight />
    </Link>
  );
  let search = (
    <input
      type="search"
      placeholder={
        path === "/help"
          ? t("Search questions", "Tìm câu hỏi")
          : t("Search dishes", "Tìm món")
      }
      value={q}
      onChange={(e) => Q(e.target.value)}
    />
  );
  let norm = (s: string) =>
    s
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replaceAll("đ", "d");
  let matches = (a: string[]) => norm(a.join(" ")).includes(norm(q.trim()));
  let change = (n: number) => I((v) => (v + n + menu.length) % menu.length);
  let hours =
    t("Mon & Wed–Sun", "Thứ Hai & Thứ Tư–Chủ Nhật") +
    " · " +
    b.open +
    " AM – " +
    (b.close - 12) +
    " PM · " +
    t("Tuesday closed", "Thứ Ba nghỉ");
  let [now, N] = useState(new Date());
  useEffect(() => {
    let timer = setInterval(() => N(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  let date = new Date(now.toLocaleString("en-US", { timeZone: b.zone }));
  let pricing = t("Call for pricing & takeout", "Gọi hỏi giá và đặt món");
  let empty = t(
    "No matches. Try another search.",
    "Không tìm thấy. Vui lòng thử lại.",
  );
  let rating = (
    <a href={b.map}>
      ★ {b.rating} Google · {b.count} {t("reviews", "đánh giá")}
    </a>
  );
  return (
    <>
      <header>
        <Logo />
        <nav className={open ? "show" : ""}>{nav}</nav>
        {lang}
        <a href={b.tel}>
          <Phone />
          {t("Call Us", "Gọi")}
        </a>
        {directions}
        <button className="hamb" aria-label="Menu" onClick={() => O(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <Suspense fallback={null}>
          {path === "/" || path === "/food" ? (
            <>
              <section className="hero">
                <div className="copy">
                  <small>
                    {t("Vietnamese noodle house", "Quán phở Việt Nam")} <i />{" "}
                    Milpitas, CA
                  </small>
                  <h1>
                    PHỞ
                    <br />
                    NGUYỄN
                  </h1>
                  <h3>
                    {t("Happiness in a bowl.", "Hạnh phúc trong một tô phở.")}
                  </h3>
                  <p>
                    {t(
                      "Traditional Vietnamese noodle soups, fresh spring rolls, and grilled favorites in the heart of Milpitas.",
                      "Phở truyền thống, gỏi cuốn tươi ngon và các món nướng ngay giữa lòng Milpitas.",
                    )}
                  </p>
                  <div className="actions">
                    {explore}
                    {directions}
                  </div>
                  <div className="stats">
                    {rating}{" "}
                    <span>
                      {b.price} {t("per person", "mỗi người")}
                    </span>
                  </div>
                </div>
                <div className="product">
                  <Viewer />
                  <div className="hint">
                    <MoveHorizontal />
                    {t("Drag to explore", "Kéo để xoay")}
                  </div>
                </div>
              </section>
              <Breakdown vi={vi} />
              <section
                className="dark pair"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") change(-1);
                  if (e.key === "ArrowRight") change(1);
                }}
              >
                <div>
                  <small>THỰC ĐƠN</small>
                  <h2>{t("Find your favorite.", "Chọn món bạn thích.")}</h2>
                  <article key={i}>
                    <h3>{menu[i][0]}</h3>
                    <p>{menu[i][vi ? 2 : 1]}</p>
                  </article>
                  <div className="actions">
                    <button aria-label="Previous" onClick={() => change(-1)}>
                      <ArrowLeft />
                    </button>
                    0{i + 1} / 04
                    <button aria-label="Next" onClick={() => change(1)}>
                      <ArrowRight />
                    </button>
                  </div>
                  <Link className="btn" to="/menu">
                    {t("View Full Menu", "Xem thực đơn")}
                    <ArrowUpRight />
                  </Link>
                </div>
                <Viewer id={i} swipe={change} />
              </section>
              <section className="pair">
                <Viewer id={1} />
                <div>
                  <small>XIN CHÀO</small>
                  <h2>
                    {t(
                      "Simple ingredients. Beautiful comfort.",
                      "Nguyên liệu giản dị. Hương vị thân quen.",
                    )}
                  </h2>
                  <p>
                    {t(
                      "A bowl of Vietnamese noodle soup brings together delicate rice noodles, fragrant broth, fresh herbs, and the familiar comfort of a warm meal.",
                      "Bánh phở mềm, nước dùng thơm và rau tươi hòa quyện trong một tô phở ấm lòng.",
                    )}
                  </p>
                </div>
              </section>
              <section className="reviews">
                <h2>{t("People love a good bowl.", "Thực khách nói gì?")}</h2>
                {rating}
                <h3>“Came for hot noodle soup during a cold day.”</h3>Katrina ·
                ★★★★★
                <h3>
                  “The Bun is very filling as the restaurant is very generous
                  with the toppings.”
                </h3>
                Lydia · ★★★★★
              </section>
            </>
          ) : path === "/menu" ? (
            <section>
              <small>THỰC ĐƠN</small>
              <h2>{t("Menu Highlights", "Món nổi bật")}</h2>
              <a href={b.tel}>
                {pricing} · {b.phone}
              </a>
              <div className="filters">
                {search}
                {["", ...menu.map((m) => m[3])].map((c) => (
                  <button
                    className={cat === c ? "accent" : ""}
                    key={c}
                    onClick={() => C(c)}
                  >
                    {c || t("All", "Tất cả")}
                  </button>
                ))}
              </div>
              {!menu.some((m) => matches(m) && (!cat || cat === m[3])) && empty}
              {menu.map(
                (m, j) =>
                  matches(m) &&
                  (!cat || cat === m[3]) && (
                    <button
                      key={j}
                      className="row"
                      onClick={() => {
                        I(j);
                        M(true);
                      }}
                    >
                      <img
                        src={import.meta.env.BASE_URL + j + ".webp"}
                        alt=""
                      />
                      <div>
                        <h3>{m[0]}</h3>
                        {m[vi ? 2 : 1]}
                      </div>
                      <ArrowUpRight />
                    </button>
                  ),
              )}
              {modal && (
                <dialog ref={dialog} onClose={() => M(false)}>
                  <button
                    aria-label="Close"
                    onClick={() => dialog.current?.close()}
                  >
                    <X />
                  </button>
                  <h3>{menu[i][0]}</h3>
                  {menu[i][vi ? 2 : 1]}
                  <Viewer detail id={i} />
                  <a className="btn" href={b.tel}>
                    {pricing}
                  </a>
                </dialog>
              )}
            </section>
          ) : path === "/visit" ? (
            <section className="pair">
              <div>
                <Sign kind={2} />
                <small>GHÉ THĂM CHÚNG TÔI</small>
                <h2>{t("Come hungry.", "Mời bạn ghé ăn.")}</h2>
                <h3>{b.name}</h3>
                <p>
                  {b.address}
                  <br />
                  {b.center}
                </p>
                <strong>
                  {date.getDay() !== b.closed &&
                  date.getHours() >= b.open &&
                  date.getHours() < b.close
                    ? t("Open now", "Đang mở cửa")
                    : t("Closed now", "Đang đóng cửa")}
                </strong>
                <p>
                  {hours}
                  <br />
                  {t(
                    "Dine-in · Takeout · Call to confirm delivery",
                    "Tại quán · Mang về · Gọi hỏi giao hàng",
                  )}
                </p>
                <div className="actions">
                  {directions}
                  {phone}
                </div>
                <a href={b.tel}>{pricing}</a>
              </div>
              <iframe
                title="Google Maps"
                src={
                  "https://maps.google.com/maps?q=" +
                  encodeURIComponent(b.name + " " + b.address) +
                  "&output=embed"
                }
              />
            </section>
          ) : path === "/help" ? (
            <section className="faq">
              <Sign kind={1} />
              <small>CHÚNG TÔI CÓ THỂ GIÚP GÌ?</small>
              <h2>{t("How can we help?", "Bạn cần hỗ trợ gì?")}</h2>
              {search}
              {!faq.some((a) => a.length > 2 && matches(a)) && empty}
              {faq.map((a, j) => {
                let ans = a[vi ? 3 : 2];
                return !ans
                  ? !q && <h3 key={j}>{a[+vi]}</h3>
                  : matches(a) && (
                      <details key={j}>
                        <summary>{a[+vi]}</summary>
                        <p>
                          {ans === "map"
                            ? directions
                            : ans === "hours"
                              ? hours
                              : ans === "phone"
                                ? phone
                                : ans}
                        </p>
                      </details>
                    );
              })}
              <h3>{t("Still have questions?", "Bạn còn thắc mắc?")}</h3>
              <div className="actions">
                {phone}
                {directions}
              </div>
            </section>
          ) : (
            <section>404 · {nav[0]}</section>
          )}
        </Suspense>
      </main>
      <footer className="dark">
        <Suspense>
          <div className="mini">
            <Viewer />
          </div>
          <Sign />
        </Suspense>
        <Logo />
        <h2>CẢM ƠN!</h2>
        <p>{t("See you for another bowl.", "Hẹn gặp lại bạn!")}</p>
        <div className="actions">
          {nav}
          {lang}
          <button onClick={() => scrollTo(0, 0)}>
            ↑ {t("Back to top", "Lên đầu trang")}
          </button>
        </div>
        <a href={b.map}>{b.address}</a> · <a href={b.tel}>{b.phone}</a>
        <p>
          © {now.getFullYear()} {b.name}
        </p>
      </footer>
      <div className="mobile">
        <Link to="/menu">
          <Utensils />
          {t("Menu", "Thực đơn")}
        </Link>
        <a href={b.tel}>
          <Phone />
          {t("Call", "Gọi")}
        </a>
        <a href={b.directions}>
          <MapPin />
          {dir}
        </a>
        <Link to="/help">
          <HelpCircle />
          {t("Help", "Hỗ trợ")}
        </Link>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
function Viewer(props: React.ComponentProps<typeof Scene>) {
  return (
    <Suspense
      fallback={
        <div className="viewer">
          <img
            alt=""
            src={import.meta.env.BASE_URL + (props.id ?? 0) + ".webp"}
          />
        </div>
      }
    >
      <Scene {...props} />
    </Suspense>
  );
}
function Sign(props: React.ComponentProps<typeof Emblem>) {
  return (
    <Suspense fallback={<div className={props.kind ? "badge" : "sign"} />}>
      <Emblem {...props} />
    </Suspense>
  );
}
