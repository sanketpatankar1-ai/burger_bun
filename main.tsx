import {
  memo,
  useCallback,
  useState as state,
  useRef,
  useEffect,
  ReactNode,
  PointerEvent,
} from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./style.css";
gsap.registerPlugin(ScrollTrigger);
import swatches from "./swatches.json";
import bounds from "./layers.json";
type Dish = [string, number, number, string];
type Add = (item: Dish) => void;
const names = [
  "Uniq Tower",
  "Uniq Double",
  "Uniq Smoke",
  "Uniq Crunch",
  "Uniq Rye",
  "Uniq Garden",
  "Cone to Go",
  "Smoky Cheese",
  "Garlic Herb",
  "Sweet Potato",
  "Fat Wedges",
  "Boat of Fries",
  "Two’s Company",
  "The Double",
  "The Lot",
  "The Wheel",
  "The Crunch",
  "Just Me",
];
const dishes: Dish[] = names.map((n, i) => [
  n,
  [
    379, 349, 319, 279, 339, 199, 189, 219, 279, 169, 159, 129, 849, 499, 1499,
    699, 899, 479,
  ][i],
  [
    468, 486, 352, 338, 398, 264, 230, 320, 290, 200, 260, 180, 1840, 1036,
    2326, 1540, 1560, 1060,
  ][i],
  "product" + i,
]);
const combos = [13, 15, 16, 14].map((i) => dishes[i]);
const food: Dish[] = [
  dishes[1],
  ["Slice", 99, 130, ""],
  dishes[11],
  ["Chicken Bucket", 399, 610, ""],
  ["Wings", 259, 320, ""],
  ["Nuggets", 229, 240, ""],
  ["Uniq Cola", 69, 330, ""],
  ["Dips", 79, 60, ""],
  ["Choc Donuts", 149, 180, ""],
];
const icons = [
  "single",
  "f1",
  "chips",
  "bucket",
  "f4",
  "f5",
  "can",
  "f7",
  "f8",
];
food.forEach((d, i) => (d[3] = icons[i]));
dishes[0][3] = "tower";
dishes[6][3] = "cone";
dishes[9][3] = "sweet";
dishes[10][3] = "wedges";
combos.forEach((d, i) => (d[3] = ["double", "pep", "crunch", "lot"][i]));
const pizza: Dish[] = [
  ["Hot Wheel", 599, 780, "pep"],
  ["White Out", 549, 740, "white"],
  ["Burnt Edge", 629, 800, "burn"],
];
const caption = [
  "Two patties, a boat of fries and a cold can.",
  "A whole pepperoni pizza, two cans and two dips.",
  "A chicken bucket, wings, nuggets and real fries.",
  "Can’t choose? Pizza, burger, wings, the lot.",
];
const tabs = [
  "Combos",
  "Burger",
  "Menu",
  "Range",
  "Build a tray",
  "Pizza",
  "Offers",
  "Bites",
  "Order",
  "Uniq",
];
const colors = ["#c32810", "#097344", "#eca510", "#177499", "#f7baa6"];
const fmt = (n: number) => n.toLocaleString("en-US");
const url = (s: string) =>
  (window as any).offline?.["./a/" + s + ".webp"] ?? "./a/" + s + ".webp";
const pic = (s: string, cls = "") => (
  <img
    className={cls}
    loading={
      ["logo", "double", "pep", "can", "crunch", "lot"].includes(s)
        ? "eager"
        : "lazy"
    }
    src={url(s)}
    alt=""
    draggable={false}
  />
);
const motion = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null),
    data = useRef({ n: value });
  useEffect(() => {
    const target = ref.current!;
    const anim = gsap.to(data.current, {
      n: value,
      duration: motion() ? 0.42 : 0,
      ease: "power2.out",
      onUpdate: () => {
        target.textContent = fmt(Math.round(data.current.n));
      },
    });
    return () => {
      anim.kill();
    };
  }, [value]);
  return <span ref={ref}>{fmt(data.current.n)}</span>;
}
const jump = (i: number) =>
  document
    .getElementById("s" + i)
    ?.scrollIntoView({ behavior: motion() ? "smooth" : "auto" });
function useSwipe(change: (n: number) => void) {
  const x = useRef(0);
  return {
    onPointerDown: (e: PointerEvent) => {
      x.current = e.clientX;
    },
    onPointerUp: (e: PointerEvent) => {
      if (Math.abs(e.clientX - x.current) > 40)
        change(e.clientX < x.current ? 1 : -1);
    },
  };
}
function Buy({
  item,
  add,
  label = "Add to order",
}: {
  item: Dish;
  add: Add;
  label?: string;
}) {
  return (
    <div className="buy">
      <strong>₹{fmt(item[1])}</strong>
      <button onClick={() => add(item)}>{label}</button>
    </div>
  );
}
function Hero({ add }: { add: Add }) {
  const [i, set] = state(0),
    d = combos[i],
    name = d[0].slice(4),
    move = (n: number) => set((i + n + 4) % 4);
  const previous = useRef(i);
  const manual = useRef(false);
  useEffect(() => {
    if (!motion()) return;
    const id = setInterval(() => {
      if (!manual.current && !document.hidden && scrollY < innerHeight * 0.15)
        set((v) => (v + 1) % 4);
    }, 4800);
    return () => clearInterval(id);
  }, []);
  const old = previous.current;
  useEffect(() => {
    previous.current = i;
  }, [i]);
  const visual = (index: number) =>
    index === 1 ? (
      <div className="wheel">
        {pic("pep")}
        {pic("can")}
        {pic("can")}
      </div>
    ) : (
      pic(combos[index][0].slice(4).toLowerCase(), "meal")
    );

  return (
    <div
      className={"hero room " + (i === 2 ? "yellow" : "")}
      style={{ backgroundColor: colors[i], color: i === 2 ? "#801d08" : "" }}
      onPointerDownCapture={() => (manual.current = true)}
      onKeyDown={() => (manual.current = true)}
      {...useSwipe(move)}
    >
      {old !== i && (
        <div key={"exit" + i} className="display leaving">
          {visual(old)}
        </div>
      )}
      <div key={i} className="display">
        <h1>
          <svg viewBox="0 0 700 160" preserveAspectRatio="none">
            <text
              x="20"
              y="150"
              fontSize="182"
              textLength="660"
              lengthAdjust="spacingAndGlyphs"
            >
              {name.toUpperCase()}
            </text>
          </svg>
        </h1>
        {visual(i)}
      </div>
      <div className="description">
        <strong>{fmt(d[2])} g</strong>
        <b>{d[0]}.</b> {caption[i]}
      </div>
      <div className="choices">
        <button onClick={() => move(-1)}>←</button>
        {combos.map(([n], j) => (
          <button
            className={i === j ? "on" : ""}
            key={n}
            onClick={() => set(j)}
          >
            {n.slice(4)}
          </button>
        ))}
        <button onClick={() => move(1)}>→</button>
      </div>
      <Buy item={d} add={add} />
    </div>
  );
}
const layers = [
  "Toasted heel",
  "Flame-grilled lamb",
  "Melted cheddar",
  "More lamb",
  "More cheddar",
  "Pickles",
  "White onion",
  "Tomato",
  "Ketchup",
  "Lettuce and mayo",
  "Sesame crown",
];
const grams = [52, 112, 20, 112, 20, 14, 18, 46, 14, 24, 54];
function Story({ p, add }: { p: number; add: Add }) {
  const [removed, toggle] = state<number[]>([]);
  const prices = [25, 95, 20, 95, 20, 10, 8, 12, 7, 17, 40];
  const sum = (a: number[], n: number) =>
    a.slice(0, n).reduce((v, x, i) => v + (removed.includes(i) ? 0 : x), 0);
  const progress = Math.min(11, 1 + p * 10.7),
    count = Math.round(progress);
  return (
    <div className="story room">
      <h1>{sum(grams, count)} g</h1>
      <div className="model" aria-label="Burger assembly">
        <div className="assembly">
          {bounds.map(([x, y, w, h], i) => {
            const t = Math.max(0, Math.min(1, progress - i)),
              drop = (1 - t) ** 2;
            const shift = removed
              .filter((j) => j < i)
              .reduce(
                (v, j) => v + [0, 29, 6, 30, 8, 10, 12, 11, 8, 33, 0][j],
                0,
              );
            return (
              <img
                key={i}
                alt=""
                src={url("layer" + i)}
                style={{
                  width: (w / 355) * 100 + "%",
                  height: ((h + 1) / 275) * 100 + "%",
                  left: ((x - 208) / 355) * 100 + "%",
                  top: ((y - 75) / 275) * 100 + "%",
                  opacity: removed.includes(i) || !t ? 0 : 1,
                  transform:
                    "translate3d(" +
                    Math.sin(i) * drop * 14 +
                    "%," +
                    ((shift - 345 * drop) * 100) / (h + 1) +
                    "%,0) rotate(" +
                    drop * 12 +
                    "deg)",
                }}
              />
            );
          })}
        </div>
      </div>
      <h2>
        Eleven
        <br />
        layers.
        <br />
        One of
        <br />a kind.
      </h2>
      <p>
        <b>{layers[count - 1]}.</b>{" "}
        {
          [
            "The foundation.",
            "Straight off the flame.",
            "Melts on contact.",
            "Twice the bite.",
            "Make it a double.",
            "That cold, sour snap.",
            "A little bite.",
            "Red and ripe.",
            "One last squeeze.",
            "Cool and crisp.",
            "Soft, shiny, just seeded enough.",
          ][count - 1]
        }
      </p>
      <ol>
        {layers
          .map((l, i) => (
            <li key={l} className={i === count - 1 ? "current" : ""}>
              <button
                aria-pressed={!removed.includes(i)}
                disabled={i === 0}
                onClick={() =>
                  toggle((a) =>
                    a.includes(i) ? a.filter((j) => j !== i) : [...a, i],
                  )
                }
              >
                {l}
                <span>
                  {removed.includes(i) ? "+ ₹" + prices[i] : grams[i] + " g"}
                </span>
              </button>
            </li>
          ))
          .reverse()}
      </ol>
      {count === 11 && (
        <Buy
          item={
            removed.length
              ? [
                  "Uniq Double without " +
                    removed.map((i) => layers[i]).join(", "),
                  sum(prices, 11),
                  sum(grams, 11),
                  "single",
                ]
              : dishes[1]
          }
          add={add}
          label="Add the Uniq Double"
        />
      )}
    </div>
  );
}
function Book({ p, add }: { p: number; add: Add }) {
  const [stamp, set] = state(""),
    titles = ["Combos", "Burgers", "Pizzas", "Chicken & fries", "Cold & sweet"];
  const pages = [
    combos,
    dishes.slice(0, 4),
    pizza,
    food.slice(2, 6),
    food.slice(6),
  ];
  const t = p * 4.95,
    i = Math.min(4, Math.floor(t)),
    turn = Math.min(1, t - i);
  return (
    <div className="book">
      <div
        className="spread"
        style={{
          transform:
            "translateX(" + -25 * Math.max(0, 1 - t * 2) + "%) rotate(-.7deg)",
        }}
      >
        <div
          className="cover"
          style={{
            opacity: Math.max(0, 1 - t * 3),
            visibility: t > 0.34 ? "hidden" : "visible",
          }}
        >
          {pic("logo")}Menu
        </div>
        <div
          key={i}
          className="paper illustrated"
          style={{
            opacity: Math.min(1, t * 3),
            backgroundColor: colors[[0, 4, 1, 2, 3][i]],
          }}
        >
          <h2>{titles[i]}</h2>
          {pic(["double", "single", "pep", "bucket", "can"][i])}
        </div>
        <div className="paper">
          Tap a dish to add it!<b>{i + 1}</b>
          {pages[i].map((d) => (
            <button
              key={d[0]}
              onClick={() => {
                add(d);
                set(d[0]);
              }}
            >
              {pic(d[3])}
              <span>
                {d[0]}
                <small>{d[2]} g</small>
              </span>
              {stamp === d[0] ? "✓ Added" : "₹" + d[1]}
            </button>
          ))}
        </div>
        <div
          className="leaf"
          style={{
            transform: "rotateY(" + -180 * Math.min(1, turn * 1.5) + "deg)",
          }}
        >
          {i === 0 ? pic("logo") : titles[i - 1]}
        </div>
      </div>
      <div className="choices">
        {titles.map((n, j) => (
          <button
            key={n}
            onClick={() => {
              let s = document.getElementById("s2")!;
              scrollTo({
                top:
                  s.offsetTop +
                  ((s.offsetHeight - innerHeight) * (j + 0.8)) / 4.95,
                behavior: motion() ? "smooth" : "auto",
              });
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
function Range({ add }: { add: Add }) {
  const [i, set] = state(0);
  return (
    <div
      className="range room"
      style={{ backgroundColor: colors[[0, 2, 1][i]] }}
    >
      <div className="categories">
        {["Burgers", "French fries", "Combos"].map((n, j) => (
          <button
            key={n}
            style={{ opacity: i === j ? 1 : 0.52 }}
            onClick={() => set(j)}
          >
            {n}
          </button>
        ))}
        <p>Six of each. Tap one and it goes on your order.</p>
      </div>
      <div key={i} className={"grid g" + i}>
        {dishes.slice(i * 6, i * 6 + 6).map((d, j) => (
          <button
            aria-label={"Add " + d[0]}
            key={d[0]}
            className={
              [1, 12, 13].includes(i * 6 + j)
                ? "wide"
                : [0, 6, 9].includes(i * 6 + j)
                  ? "tall"
                  : ""
            }
            style={{
              animationDelay: j * 0.055 + "s",
              backgroundColor: swatches[i * 6 + j],
              color: [5, 6, 8, 13, 15].includes(i * 6 + j)
                ? "#fff1d1"
                : "#421321",
            }}
            onClick={(e) => {
              add(d);
              gsap.fromTo(e.currentTarget, { y: -20 }, { y: 0 });
            }}
          >
            {pic("product" + (i * 6 + j))}
            <b>{d[0]}</b>
            <small>
              ₹{d[1]} <span>{d[2]} g</span>
            </small>
            <i>+</i>
          </button>
        ))}
      </div>
    </div>
  );
}
function Scale({ add }: { add: Add }) {
  const [pile, set] = state<number[]>([]);
  const total = pile.reduce((a, i) => a + food[i][1], 0),
    g = pile.reduce((a, i) => a + food[i][2], 0);
  const combo = Math.min(
      ...[2, 3, 4, 5, 6].map((n) => pile.filter((j) => j === n).length),
    ),
    cost = total - combo * 186;
  return (
    <div className="scale room">
      <h2>Pile it up.</h2>
      <p>Tap a thing. It drops. The scale does the talking.</p>
      <div className="foods">
        {food.map(([n, v], i) => (
          <button key={n} onClick={() => set([...pile, i])}>
            {pic(icons[i])}
            {n} ₹{v}
          </button>
        ))}
      </div>
      <div className="balance">
        {pic("scaleClean")}
        <div className="dial">
          {pic("dial")}
          <em />
          <i style={{ transform: "rotate(" + g * 0.12 + "deg)" }} />
        </div>
        {pile.slice(-12).map((n, i) => (
          <div
            key={pile.length > 12 ? pile.length - 12 + i : i}
            className="drop"
            style={{
              left: 34 + Math.sin(i * 2.5) * 27 + "%",
              bottom: 92 + i * 5 + "%",
            }}
          >
            <button
              aria-label={"Remove " + food[n][0]}
              onClick={() =>
                set(
                  pile.filter(
                    (_, j) => j !== Math.max(0, pile.length - 12) + i,
                  ),
                )
              }
            >
              {pic(icons[n])}
            </button>
          </div>
        ))}
      </div>
      <div className="weight">
        <strong>
          <Counter value={g} /> g
        </strong>
        {combo
          ? "That is The Crunch. You just saved ₹" + combo * 186 + "."
          : ""}
      </div>
      <div className="buy">
        <button onClick={() => set([])}>Clear</button>
        <strong>
          ₹<Counter value={cost} />
        </strong>
        <button
          disabled={!pile.length}
          onClick={() => {
            add([combo ? "The Crunch" : "My tray", cost, g, "crunch"]);
            set([]);
          }}
        >
          Add all of it
        </button>
      </div>
    </div>
  );
}
function Pizza({ p, add }: { p: number; add: Add }) {
  const [i, set] = state(0),
    [angle, spin] = state(0),
    start = useRef(0),
    d = pizza[i],
    stretch = Math.min(1, p * 1.25);
  function direction(e: PointerEvent) {
    const r = e.currentTarget.getBoundingClientRect();
    return (
      (Math.atan2(
        e.clientY - r.top - r.height / 2,
        e.clientX - r.left - r.width / 2,
      ) *
        180) /
      Math.PI
    );
  }
  return (
    <div className="pizza room">
      <h2>{d[0]}</h2>
      <p>
        {
          [
            "Chicken pepperoni edge to edge, mozzarella, basil.",
            "Mushrooms, roasted garlic, green olives.",
            "Roast tomatoes, mozzarella, chilli.",
          ][i]
        }{" "}
        Grab it and spin it.
      </p>
      <div
        className="plate"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = direction(e) - angle;
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            spin(direction(e) - start.current);
        }}
      >
        <div
          key={i}
          className="disc"
          style={{ transform: "rotate(" + angle + "deg)" }}
        >
          {pic(d[3], "pie")}
          {Array.from({ length: 13 }, (_, j) => (
            <i
              key={j}
              style={{
                left: 38 + j * 2 + "%",
                top: 85 - Math.abs(j - 6) * 2 + "%",
                height: stretch * 19 + "%",
                transform: "rotate(" + (-10 + j * 1.4) + "deg)",
              }}
            />
          ))}
          <div
            className="slice"
            style={{
              transform:
                "translate(" + stretch * 3 + "%," + stretch * 18 + "%)",
            }}
          >
            {pic(d[3])}
          </div>
        </div>
      </div>
      <div className="meter" style={{ top: 17 + stretch * 40 + "%" }}>
        <strong>{Math.round(stretch * 34)}</strong> cm
        <br />
        of cheese, and counting
      </div>
      <div className="toppings">
        {pizza.map(([n, , , s], j) => (
          <button
            className={j === i ? "active" : ""}
            key={n}
            onClick={() => set(j)}
          >
            {pic(s)}
            {n}
          </button>
        ))}
      </div>
      <Buy item={d} add={add} label="Add this pizza" />
    </div>
  );
}
const deals: Dish[] = [
  ["Double Date", 799, 1700, "deal"],
  ["Wheel Deal", 599, 1500, "pep"],
  ["Fryday", 349, 700, "sweet"],
  ["Bucket List", 549, 1300, "f3"],
  ["Sky High", 449, 950, "tower"],
];
function Offers({ add }: { add: Add }) {
  const [i, set] = state(0),
    [old, prev] = state(-1);
  function change(n: number) {
    if (n !== i) {
      prev(i);
      set(n);
    }
  }
  const swipe = useSwipe((n) => change((i + n + 5) % 5));
  useEffect(() => {
    if (!motion()) return;
    let id = setInterval(() => {
      if (
        document.querySelector("#s6")!.getBoundingClientRect().top ** 2 <
        innerHeight ** 2 / 4
      )
        change((i + 1) % 5);
    }, 4800);
    return () => clearInterval(id);
  }, [i]);
  function poster(j: number) {
    return (
      <div
        className={"poster poster" + j}
        style={{ backgroundColor: colors[j] }}
      >
        {j === 0 ? (
          <>
            {pic("date", "date")}
            {pic("deal", "deal")}
          </>
        ) : (
          <>
            <h2>
              {
                [
                  "",
                  "Wheel Deal",
                  "Fryday Every Day",
                  "Bucket List",
                  "Sky High",
                ][j]
              }
            </h2>
            {pic(j === 3 ? "bucket" : deals[j][3], "special")}
            {j === 2 && (
              <>
                {pic("cone", "sideA")}
                {pic("wedges", "sideB")}
              </>
            )}
            {j !== 2 && (
              <>
                {pic("can", "sideA")}
                {pic(j === 4 ? "sweet" : "can", "sideB")}
              </>
            )}
          </>
        )}
        <strong>₹{deals[j][1]}</strong>
      </div>
    );
  }
  return (
    <div className="offers" {...swipe}>
      {poster(i)}
      {old >= 0 && (
        <div key={i} className="tear">
          <div>{poster(old)}</div>
          <div>{poster(old)}</div>
        </div>
      )}
      <div className="description">
        <strong>{deals[i][0]}</strong>
        {
          [
            "A Tower, a Smoke, loaded fries and two colas. You save ₹256.",
            "The Hot Wheel, two cans and two dips.",
            "Three kinds of fries.",
            "Chicken bucket, nuggets, a cola and a lime.",
            "Uniq Tower, fries and a cola.",
          ][i]
        }
      </div>
      <button className="rip" onClick={() => change((i + 1) % 5)}>
        Tear it off
      </button>
      <div className="choices">
        {colors.map((c, j) => (
          <button
            key={j}
            style={{
              background: c,
              transform: j === i ? "translateY(-20%)" : "",
            }}
            onClick={() => change(j)}
          >
            {j + 1}
          </button>
        ))}
      </div>
      <Buy item={deals[i]} add={add} label="Add this offer" />
    </div>
  );
}
function Bites({ add }: { add: Add }) {
  const [i, set] = state(3),
    [origin, from] = state(0),
    d = [food[1], dishes[1], dishes[3], pizza[1], food[2], food[8]][i];
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        for (const j of [0, 1, 2, 4, 5]) {
          const img = new Image();
          img.src = url("story" + j);
        }
      },
      { rootMargin: "100% 0px" },
    );
    obs.observe(document.getElementById("s7")!);
    return () => obs.disconnect();
  }, []);
  const image = i === 3 ? "face" : "story" + i;
  return (
    <div className="bites room" {...useSwipe((n) => set((i + n + 6) % 6))}>
      <h2>
        {
          [
            "Do not disturb.",
            "Both hands.",
            "Both hands.",
            "Fine, one bite.",
            "Just one more.",
            "No regrets.",
          ][i]
        }
      </h2>
      <p>
        {d[0]}.{" "}
        {
          [
            "Folded, always.",
            "Napkins ready.",
            "It all comes down to this.",
            "Eight slices, somebody has to ask.",
            "Nobody has ever meant it.",
            "Save room for dessert.",
          ][i]
        }
      </p>
      <div className="blocks" key={i}>
        {Array.from({ length: 30 }, (_, j) => (
          <button
            aria-label="Turn photo"
            key={j}
            onClick={() => {
              from(j);
              set((i + 1) % 6);
            }}
            style={{
              backgroundImage: "url(" + url(image) + ")",
              backgroundPosition:
                (j % 6) * 20 + "% " + Math.floor(j / 6) * 25 + "%",
              animationDelay:
                Math.hypot(
                  (j % 6) - (origin % 6),
                  Math.floor(j / 6) - Math.floor(origin / 6),
                ) *
                  0.06 +
                "s",
            }}
          />
        ))}
      </div>
      <div className="thumbs">
        {Array.from({ length: 6 }, (_, j) => (
          <button
            key={j}
            aria-label={"Photo " + (j + 1)}
            onClick={() => set(j)}
          >
            {pic("portrait" + j)}
          </button>
        ))}
        <p>Tap a block and the whole wall turns. Swipe it, too.</p>
      </div>
      <Buy item={d} add={add} />
    </div>
  );
}
function Order({
  cart,
  update,
}: {
  cart: Dish[];
  update: (a: Dish[]) => void;
}) {
  const [packed, set] = state(-1),
    [pickup, pick] = state(false),
    [number, numberSet] = state(0);
  const price = cart.reduce((a, d) => a + d[1], 0),
    done = packed === cart.length,
    hasPizza = cart.some((d) => pizza.includes(d) || d[0].includes("Wheel"));
  useEffect(() => {
    if (packed >= 0 && !done) {
      let id = setTimeout(() => set(packed + 1), 500);
      return () => clearTimeout(id);
    }
  }, [packed, done]);
  useEffect(() => {
    set(-1);
  }, [cart]);
  return (
    <div className={"order room " + (packed >= 0 ? "packing" : "")}>
      <div className="packingArt">
        {hasPizza && packed >= 0 && pic("box", "box")}
        {pic(done ? "sealed" : "bag", "bag")}
        {packed >= 0 && !done && (
          <div key={packed} className="fall">
            {pic(cart[packed][3])}
          </div>
        )}
        {done && <b>#{number}</b>}
      </div>
      <div className="slip">
        <div>
          {pic("logo")}
          {packed < 0 ? "Your order" : "Order " + number}
        </div>
        {packed >= 0 && <h3>{done ? "All packed." : "Packing it now."}</h3>}
        {!cart.length && <button onClick={() => jump(2)}>Open menu</button>}
        {[...new Set(cart)].map((d) => (
          <div key={JSON.stringify(d)}>
            {packed < 0 ? pic(d[3]) : packed > cart.lastIndexOf(d) ? "☑" : "☐"}
            <span>{d[0]}</span>
            {packed < 0 && (
              <button
                onClick={() =>
                  update(cart.filter((_, i) => i !== cart.lastIndexOf(d)))
                }
              >
                −
              </button>
            )}
            {cart.filter((x) => x === d).length}
            {packed < 0 && (
              <button onClick={() => update([...cart, d])}>+</button>
            )}
            ₹{d[1] * cart.filter((x) => x === d).length}
          </div>
        ))}
        <div>
          {fmt(cart.reduce((a, d) => a + d[2], 0))} g of food{" "}
          <strong>₹{fmt(price)}</strong>
        </div>
        {done && (
          <>
            This is a demo. No kitchen is connected yet, so nothing was sent or
            charged.
            <button
              onClick={() => {
                set(-1);
                update([]);
                jump(0);
              }}
            >
              New order
            </button>
          </>
        )}
      </div>
      {packed < 0 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            numberSet(Math.floor(100 + Math.random() * 900));
            set(0);
          }}
        >
          <h2>
            Where <br />
            does <br />
            it land?
          </h2>
          {["Bring it to me", "I’ll pick it up"].map((t, i) => (
            <button
              key={t}
              className={pickup === !!i ? "selected" : ""}
              type="button"
              onClick={() => pick(!!i)}
            >
              {t}
            </button>
          ))}
          {["Name", "Phone", "Address"].slice(0, pickup ? 2 : 3).map((n) => (
            <label key={n}>
              {n}
              <input
                required
                type={n === "Phone" ? "tel" : "text"}
                pattern={n === "Phone" ? "[+0-9 ]{7,18}" : undefined}
              />
            </label>
          ))}
          <button disabled={!cart.length}>Place order, ₹{fmt(price)}</button>
        </form>
      )}
    </div>
  );
}
function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!,
      pieces = Array.from(el.querySelectorAll("img")).map((node, i) => ({
        node,
        x: i * 13 + 1,
        y: -i * 17,
        v: 0,
        u: 0,
      }));
    if (!motion()) {
      pieces.forEach(({ node, x }) => {
        node.style.left = x + "%";
        node.style.top = "60%";
      });
      return;
    }
    let id = 0,
      time = 0;
    function frame(now: number) {
      const dt = Math.min(2, (now - time) / 16.7);
      time = now;
      pieces.forEach((b, i) => {
        b.v += 0.21 * dt;
        b.y += b.v * dt;
        b.x += b.u * dt;
        if (b.y > 60 + (i % 3) * 2) {
          b.y = 60 + (i % 3) * 2;
          b.v *= -0.48;
          b.u *= 0.94;
        }
        if (b.x < 0 || b.x > 87) {
          b.u *= -1;
          b.x = Math.min(87, Math.max(0, b.x));
        }
        b.node.style.transform =
          "translate(" +
          (b.x * el.clientWidth) / 100 +
          "px," +
          (b.y * el.clientHeight) / 100 +
          "px) rotate(" +
          b.u * 40 +
          "deg)";
      });
      id = requestAnimationFrame(frame);
    }
    const obs = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) id = requestAnimationFrame(frame);
    });
    obs.observe(el);
    pieces.forEach(
      (b) =>
        (b.node.onpointerenter = () => {
          b.v = -4;
          b.u = Math.random() * 3 - 1.5;
        }),
    );
    return () => {
      obs.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <div className="footer room" ref={ref}>
      <h1>UNiQ</h1>
      {["crunch", "double", "f8", "f6", "f4", "lot", "f1"].map((n) => (
        <span key={n}>{pic(n)}</span>
      ))}
      <footer>
        <b>
          Go on, knock it about.
          <br />
          Then order some.
        </b>
        <div>
          {tabs.slice(0, 8).map((n, i) => (
            <button key={n} onClick={() => jump(i)}>
              {n}
            </button>
          ))}
        </div>
        Open every day
        <br />
        11 in the morning to 2 at night
        <button onClick={() => jump(8)}>Order now</button>
      </footer>
    </div>
  );
}
const StableHero = memo(Hero),
  StableRange = memo(Range),
  StableBook = memo(Book),
  StableStory = memo(Story),
  StableScale = memo(Scale),
  StablePizza = memo(Pizza),
  StableOffers = memo(Offers),
  StableBites = memo(Bites),
  StableOrder = memo(Order),
  StableFooter = memo(Footer);
function App() {
  const [cart, update] = state<Dish[]>([]),
    [active, set] = state(0),
    [menu, toggle] = state(false),
    [sound, mute] = state(false);
  const [progress, scrub] = state([0, 0, 0, 0, 0, 0]),
    [load, ready] = state(false);
  const audio = useRef<AudioContext>();
  const add = useCallback(
    (d: Dish) => {
      update((a) => [
        ...a,
        a.find((x) => x.every((value, index) => value === d[index])) ?? d,
      ]);
      gsap.fromTo(
        ".orderLink",
        { scale: 1.26 },
        { scale: 1, duration: 0.6, ease: "elastic.out" },
      );
      if (sound) {
        let a = (audio.current ??= new AudioContext()),
          o = a.createOscillator(),
          g = a.createGain();
        o.connect(g);
        g.connect(a.destination);
        o.frequency.exponentialRampToValueAtTime(120, a.currentTime + 0.15);
        g.gain.setValueAtTime(0.08, a.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.17);
        o.start();
        o.stop(a.currentTime + 0.18);
      }
    },
    [sound],
  );
  useEffect(() => {
    const ctx = gsap.context(() => {
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      const reveals = gsap.matchMedia();
      reveals.add("(prefers-reduced-motion: no-preference)", () => {
        for (const selector of [
          ".grid",
          ".balance",
          ".blocks",
          ".packingArt",
          ".footer h1",
        ]) {
          const target = document.querySelector(selector)!;
          gsap.from(target, {
            yPercent: 22,
            opacity: 0.1,
            scrollTrigger: {
              trigger: target.closest("section"),
              start: "top 90%",
              end: "top 8%",
              scrub: 0.24,
            },
          });
        }
      });
      if (motion())
        gsap.to(".burst i", {
          scale: 1.5,
          opacity: 0,
          duration: 0.45,
          delay: 0.82,
        });

      document.querySelectorAll("section").forEach((s, i) => {
        ScrollTrigger.create({
          trigger: s,
          start: "top center",
          end: "bottom center",
          onToggle: (t) => {
            if (t.isActive) set(i);
          },
        });
        if ([1, 2, 5].includes(i)) {
          const playhead = { value: 0 };
          gsap.to(playhead, {
            value: 1,
            ease: "none",
            scrollTrigger: {
              scrub: motion() ? 0.16 : true,
              trigger: s,
              start: "top top",
              end: "bottom bottom",
            },
            onUpdate: () =>
              scrub((a) => {
                const b = [...a];
                b[i] = playhead.value;
                return b;
              }),
          });
        }
      });
      if (!motion()) {
        ready(true);
        return () => reveals.revert();
      }
      gsap.to(".intro img", {
        y: 0,
        duration: 0.55,
        stagger: 0.14,
        ease: "bounce.out",
      });
      gsap.to(".intro", {
        backgroundColor: "transparent",
        delay: 1.3,
        duration: 0.5,
      });
      gsap.to(".intro .mark", {
        left: "6.4%",
        top: "7%",
        width: matchMedia("(max-aspect-ratio:6/5)").matches ? "14vw" : "6vw",
        delay: 1.3,
        duration: 0.65,
        ease: "power3.inOut",
        onComplete: () => ready(true),
      });
      return () => reveals.revert();
    });
    return () => ctx.revert();
  }, []);
  const pages: ReactNode[] = [
    <StableHero add={add} />,
    <StableStory p={progress[1]} add={add} />,
    <StableBook p={progress[2]} add={add} />,
    <StableRange add={add} />,
    <StableScale add={add} />,
    <StablePizza add={add} p={progress[5]} />,
    <StableOffers add={add} />,
    <StableBites add={add} />,
    <StableOrder cart={cart} update={update} />,
    <StableFooter />,
  ];
  return (
    <>
      <header className={[1, 4, 9].includes(active) ? "dark" : ""}>
        <button className="logo" aria-label="Home" onClick={() => jump(0)}>
          {pic("logo")}
        </button>
        <button className="mobile" onClick={() => toggle(!menu)}>
          Menu ≡
        </button>
        <nav className={menu ? "open" : ""}>
          {tabs.slice(1, 8).map((n, i) => (
            <button
              key={n}
              className={active === i + 1 ? "selected" : ""}
              onClick={() => {
                jump(i + 1);
                toggle(false);
              }}
            >
              {n}
            </button>
          ))}
        </nav>
        <button
          className="sound"
          aria-label="Toggle sounds"
          onClick={() => mute(!sound)}
        >
          {sound ? "◖))" : "◖×"}
        </button>
        <button className="orderLink" onClick={() => jump(8)}>
          ◷{" "}
          {cart.length
            ? fmt(cart.reduce((a, d) => a + d[2], 0)) + " g"
            : "Order"}
        </button>
      </header>
      {pages.map((page, i) => (
        <section
          id={"s" + i}
          key={i}
          style={{
            height:
              (({ 1: 410, 2: 420, 5: 200 } as Record<number, number>)[i] ??
                100) + "svh",
          }}
        >
          <main>{page}</main>
        </section>
      ))}
      {!load && (
        <div className="intro">
          <div className="mark">
            <div className="burst">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} style={{ rotate: i * 40 + "deg" }} />
              ))}
            </div>
            {[2, 1, 0].map((j) => (
              <img
                key={j}
                src={url("logo")}
                style={{
                  clipPath: "inset(" + j * 33 + "% 0 " + (2 - j) * 33 + "% 0)",
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
