# 🚀 The Complete MERN Stack Developer Roadmap

**From absolute beginner to job-ready Full Stack Developer (Junior → Mid-Level)**

> Written as a senior MERN engineer, interviewer, and mentor would teach it: fundamentals first, real code always, interview answers included, and nothing important skipped.

---

## How to use this roadmap

| Rule | Why it matters |
| --- | --- |
| **Type every example by hand** | Reading code creates familiarity. Typing it creates memory. |
| **Do the exercise before opening the solution** | Struggle is where learning happens. The solution is a check, not a tutorial. |
| **Build in public** | Push every project to GitHub. Recruiters read commit history. |
| **One project at a time** | Finish > start. A finished small app beats three half-built big ones. |
| **Explain it out loud** | If you can't explain closures to a rubber duck, you don't know closures. |
| **Revise with spaced repetition** | Day 1 → Day 3 → Day 7 → Day 21 → Day 60. |

**Legend:** ✅ = must master · 🧠 = interview favourite · 🛠 = hands-on exercise · ⚠️ = common mistake

---

## Table of Contents

1. [Setup & Tooling](#1-setup--tooling)
2. [JavaScript Fundamentals (Basic → Advanced)](#2-javascript-fundamentals-basic--advanced)
3. [50 JavaScript Coding Challenges](#3-50-javascript-coding-challenges)
4. [HTML & CSS](#4-html--css)
5. [React.js (Basic → Advanced)](#5-reactjs-basic--advanced)
6. [60 React Practical Challenges](#6-60-react-practical-challenges)
7. [Node.js (Basic → Advanced)](#7-nodejs-basic--advanced)
8. [Express.js](#8-expressjs)
9. [MongoDB & Mongoose](#9-mongodb--mongoose)
10. [Authentication & Authorization](#10-authentication--authorization)
11. [TypeScript for MERN](#11-typescript-for-mern)
12. [Git & GitHub](#12-git--github)
13. [Redis & Advanced Backend Concepts](#13-redis--advanced-backend-concepts)
14. [Testing](#14-testing)
15. [Deployment & DevOps](#15-deployment--devops)
16. [10 Real-World MERN Projects](#16-10-real-world-mern-projects)
17. [Data Structures & Algorithms (100 Problems)](#17-data-structures--algorithms-100-problems)
18. [MERN Interview Preparation](#18-mern-interview-preparation)
19. [Machine Coding Interview Challenges](#19-machine-coding-interview-challenges)
20. [90-Day & 120-Day Study Plans + Trackers](#20-90-day--120-day-study-plans--trackers)
21. [Resources & Official Documentation](#21-resources--official-documentation)
22. [Master Progress Checklist](#22-master-progress-checklist)

---

## 1. Setup & Tooling

### 1.1 Install the essentials

```bash
# Check versions (Node 20 LTS or newer is recommended)
node -v        # v20.x or v22.x
npm -v
git --version

# Install pnpm (faster, disk-efficient package manager)
npm install -g pnpm

# Install MongoDB locally (Ubuntu) — or use MongoDB Atlas free tier
# https://www.mongodb.com/docs/manual/administration/install-on-linux/

# Useful global tools
npm install -g nodemon tsx
```

### 1.2 VS Code extensions

- **ESLint** + **Prettier** (format on save)
- **MongoDB for VS Code** (browse collections without leaving the editor)
- **Thunder Client** or **REST Client** (test APIs)
- **Error Lens** (inline errors)
- **GitLens** (blame, history)
- **Tailwind CSS IntelliSense**

### 1.3 Project bootstrap commands

```bash
# Frontend (Vite + React + TypeScript)
pnpm create vite client --template react-ts
cd client && pnpm install

# Backend
mkdir server && cd server && pnpm init
pnpm add express mongoose dotenv cors bcryptjs jsonwebtoken cookie-parser helmet express-rate-limit zod
pnpm add -D nodemon typescript tsx @types/express @types/node @types/cors @types/bcryptjs @types/jsonwebtoken @types/cookie-parser
```

### 1.4 Recommended folder layout for a MERN monorepo

```
mern-app/
├── client/                 # React + Vite + TS
│   ├── src/
│   │   ├── components/     # reusable UI
│   │   ├── features/       # feature folders (auth, posts, cart)
│   │   ├── hooks/
│   │   ├── lib/            # axios instance, utils
│   │   ├── pages/
│   │   ├── routes/
│   │   └── main.tsx
│   └── package.json
├── server/                 # Express + Mongoose + TS
│   ├── src/
│   │   ├── config/         # db.ts, env.ts
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   └── package.json
├── .gitignore
└── README.md
```

### 1.5 `.gitignore` (root)

```gitignore
node_modules/
dist/
build/
.env
.env.*
!.env.example
coverage/
*.log
.DS_Store
.vscode/*
!.vscode/extensions.json
```

### 1.6 `.env.example` (server)

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_app
JWT_ACCESS_SECRET=change_me_access
JWT_REFRESH_SECRET=change_me_refresh
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d
CLIENT_URL=http://localhost:5173
```

> ⚠️ **Never commit `.env`.** Generate secrets with `openssl rand -base64 32`.

---

## 2. JavaScript Fundamentals (Basic → Advanced)

JavaScript is the single most important skill in the MERN stack. React, Node, Express, and Mongoose are all JavaScript. Master this section before anything else.

### 2.1 Variables: `var`, `let`, `const` ✅

```js
var a = 1;   // function-scoped, hoisted, can be redeclared — avoid in modern code
let b = 2;   // block-scoped, reassignable
const c = 3; // block-scoped, cannot be reassigned (but objects/arrays are mutable)

// const does NOT make objects immutable
const user = { name: "Ali" };
user.name = "Sara"; // ✅ allowed
// user = {};       // ❌ TypeError: Assignment to constant variable
```

| Keyword | Scope | Hoisted | Redeclare | Reassign |
| --- | --- | --- | --- | --- |
| `var` | function | yes (initialized `undefined`) | yes | yes |
| `let` | block | yes (TDZ) | no | yes |
| `const` | block | yes (TDZ) | no | no |

**Rule of thumb:** `const` by default, `let` only when reassignment is needed, never `var`.

### 2.2 Data types & type conversion ✅

```js
// 7 primitives + 1 object type
typeof "hi";        // "string"
typeof 42;          // "number"
typeof 10n;         // "bigint"
typeof true;        // "boolean"
typeof undefined;   // "undefined"
typeof Symbol();    // "symbol"
typeof null;        // "object"  ⚠️ famous JS quirk
typeof {};          // "object"
typeof [];          // "object"  (use Array.isArray([]))
typeof (() => {});  // "function"

// Explicit conversion
Number("42");       // 42
Number("42px");     // NaN
parseInt("42px", 10); // 42
String(42);         // "42"
Boolean(0);         // false  (falsy: 0, "", null, undefined, NaN, false, 0n)
Boolean("0");       // true   ⚠️ non-empty string is truthy

// Implicit coercion (know it, avoid relying on it)
"5" + 2;   // "52"  (string concatenation)
"5" - 2;   // 3     (numeric subtraction)
[] + {};   // "[object Object]"
```

### 2.3 Operators & expressions ✅

```js
// Arithmetic, comparison, logical
5 / 2;          // 2.5
5 % 2;          // 1
2 ** 10;        // 1024

// == vs ===  🧠
"5" == 5;       // true  (type coercion)
"5" === 5;      // false (strict — always use this)
null == undefined;  // true
null === undefined; // false
NaN === NaN;    // false (use Number.isNaN(x))

// Logical operators return values, not booleans
const name = "" || "Guest";        // "Guest"
const port = 0 ?? 3000;            // 0  (?? only falls back on null/undefined)
const user = { profile: { age: 0 } };
user?.profile?.age ?? "unknown";   // 0

// Ternary
const label = age >= 18 ? "Adult" : "Minor";
```

### 2.4 Conditional statements ✅

```js
if (score >= 90) grade = "A";
else if (score >= 80) grade = "B";
else grade = "C";

switch (role) {
  case "admin":
    canDelete = true;
    break; // ⚠️ forgetting break falls through
  case "editor":
    canEdit = true;
    break;
  default:
    canEdit = false;
}
```

### 2.5 Loops ✅

```js
for (let i = 0; i < 3; i++) console.log(i);

const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) console.log(fruit);        // values (arrays, strings, Map, Set)
for (const key in { a: 1, b: 2 }) console.log(key);    // keys (objects)

let n = 0;
while (n < 3) n++;
do { n--; } while (n > 0);

// break / continue / labeled loops
outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) continue outer;
    console.log(i, j);
  }
}
```

### 2.6 Functions & arrow functions ✅

```js
// Function declaration — hoisted
function add(a, b = 0) { return a + b; }

// Function expression — not hoisted
const sub = function (a, b) { return a - b; };

// Arrow function — no own `this`, no `arguments`, can't be a constructor
const mul = (a, b) => a * b;
const getUser = (id) => ({ id, name: "Ali" }); // wrap object literal in ()

// Rest parameters
function sum(...nums) { return nums.reduce((t, n) => t + n, 0); }
sum(1, 2, 3); // 6

// Higher-order functions: functions that take/return functions
const withLogging = (fn) => (...args) => {
  console.log("calling with", args);
  return fn(...args);
};
```

### 2.7 Scope & hoisting 🧠

```js
console.log(x); // undefined (var is hoisted and initialized)
var x = 5;

// console.log(y); // ❌ ReferenceError (TDZ — let/const hoisted but not initialized)
let y = 5;

function outer() {
  const secret = "inner";
  function inner() { return secret; } // lexical scope: inner sees outer's variables
  return inner;
}
```

- **Global scope** → **Function scope** → **Block scope**.
- **Hoisting:** declarations move to the top of their scope at compile time. `function` declarations are fully hoisted; `var` is hoisted as `undefined`; `let`/`const`/`class` are hoisted but in the *Temporal Dead Zone*.

### 2.8 Closures 🧠✅

A closure is a function that **remembers the variables from the scope where it was created**, even after that scope has finished executing.

```js
function createCounter() {
  let count = 0;                 // private state
  return {
    increment: () => ++count,
    decrement: () => --count,
    get: () => count,
  };
}
const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.get();       // 2
// `count` is unreachable from outside — true encapsulation
```

**Real-world uses:** private state, memoization, debounce/throttle, React hooks (every hook relies on closures), event handlers, module pattern.

```js
// Classic interview trap
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 3 3 3
for (let i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 0 1 2
```

### 2.9 Arrays & objects ✅

```js
const arr = [1, 2, 3];
arr.push(4);          // add to end
arr.pop();            // remove from end
arr.unshift(0);       // add to start
arr.shift();          // remove from start
arr.splice(1, 1);     // remove 1 item at index 1 (mutates)
arr.slice(0, 2);      // copy portion (does not mutate)
arr.includes(2);      // true
arr.indexOf(3);       // 2
arr.join("-");        // "1-2-3"
Array.isArray(arr);   // true
[...arr].reverse();   // non-mutating reverse
[...arr].sort((a, b) => a - b); // numeric sort (default sort is lexicographic!)

const user = { id: 1, name: "Ali", role: "admin" };
Object.keys(user);    // ["id", "name", "role"]
Object.values(user);  // [1, "Ali", "admin"]
Object.entries(user); // [["id",1],["name","Ali"],["role","admin"]]
Object.assign({}, user, { role: "user" }); // shallow merge
{ ...user, role: "user" };                 // spread merge (preferred)
delete user.role;                          // remove a key
"name" in user;                            // true
```

### 2.10 Array methods: `map`, `filter`, `reduce`, `find`, `some`, `every` ✅

```js
const products = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Mouse", price: 25, inStock: true },
  { id: 3, name: "Keyboard", price: 80, inStock: false },
];

products.map((p) => p.name);                 // ["Laptop","Mouse","Keyboard"]
products.filter((p) => p.inStock);           // [Laptop, Mouse]
products.find((p) => p.id === 2);            // Mouse object
products.findIndex((p) => p.id === 3);       // 2
products.some((p) => p.price > 1000);        // true
products.every((p) => p.price > 10);         // true
products.reduce((total, p) => total + p.price, 0); // 1305

// reduce can build anything: objects, groups, maps
const byStock = products.reduce((acc, p) => {
  const key = p.inStock ? "available" : "out";
  (acc[key] ??= []).push(p.name);
  return acc;
}, {});
// { available: ["Laptop","Mouse"], out: ["Keyboard"] }

// Chaining
const totalInStock = products
  .filter((p) => p.inStock)
  .map((p) => p.price)
  .reduce((a, b) => a + b, 0); // 1225
```

> ⚠️ `map`, `filter`, `slice`, `concat`, `flat` return **new** arrays. `sort`, `reverse`, `splice`, `push`, `pop` **mutate**. In React state, never mutate.

### 2.11 Destructuring ✅

```js
const [first, , third = 0, ...rest] = [10, 20, 30, 40, 50];
// first=10, third=30, rest=[40,50]

const { name, price: cost = 0, ...others } = products[0];
// name="Laptop", cost=1200, others={id, inStock}

// Function parameter destructuring
function render({ title, items = [] }) { /* ... */ }

// Nested + rename
const { data: { user: { email } } } = response;
```

### 2.12 Spread & rest operators ✅

```js
// Spread: expand iterable/object into individual elements
const merged = [...[1, 2], ...[3, 4]];        // [1,2,3,4]
const clone = { ...user, name: "Sara" };      // shallow copy + override
Math.max(...[3, 9, 4]);                       // 9

// Rest: collect remaining items
const [head, ...tail] = [1, 2, 3];            // head=1, tail=[2,3]
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
```

> ⚠️ Spread is **shallow**. Nested objects are still shared references. Use `structuredClone(obj)` for deep copies.

### 2.13 Template literals, optional chaining, nullish coalescing ✅

```js
const msg = `Hello ${user.name}, you have ${items.length} item(s).`;

// Optional chaining — stops and returns undefined instead of throwing
const city = order?.customer?.address?.city;
const first = arr?.[0];
const result = obj.method?.();

// Nullish coalescing — fallback only for null/undefined
const limit = query.limit ?? 10;   // 0 stays 0, "" stays ""
const limit2 = query.limit || 10;  // ⚠️ 0 and "" incorrectly become 10

// Logical assignment
settings.theme ??= "dark";
```

### 2.14 ES6+ features you will use daily ✅

```js
// Shorthand properties & computed keys
const id = 1, role = "admin";
const obj = { id, role, [`${role}_count`]: 3 };

// Default parameters
function connect(host = "localhost", port = 27017) {}

// for...of with entries
for (const [index, value] of ["a", "b"].entries()) console.log(index, value);

// Object.hasOwn (safer than hasOwnProperty)
Object.hasOwn(obj, "id");

// Array helpers added in ES2023
[1, 2, 3].at(-1);            // 3
[1, 2, 3].findLast((n) => n < 3); // 2
[1, 2, 3].toSorted();        // non-mutating sort
[1, 2, 3].toReversed();      // non-mutating reverse

// Map & Set
const seen = new Set([1, 2, 2, 3]); // {1,2,3}
const cache = new Map();
cache.set("key", "value");
cache.get("key"); // "value"

// Symbol — unique property keys
const ID = Symbol("id");
const item = { [ID]: 123 };

// Generators
function* range(start, end) {
  for (let i = start; i < end; i++) yield i;
}
[...range(1, 4)]; // [1,2,3]
```

### 2.15 Callbacks → Promises → Async/Await ✅

```js
// 1) Callback (old style — leads to "callback hell")
fs.readFile("a.txt", "utf8", (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

// 2) Promise — a value that will exist in the future
const fetchUser = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: "Ali" });
      else reject(new Error("Invalid id"));
    }, 300);
  });

fetchUser(1)
  .then((user) => console.log(user))
  .catch((err) => console.error(err))
  .finally(() => console.log("done"));

// 3) Async/await — promises with synchronous-looking syntax
async function main() {
  try {
    const user = await fetchUser(1);
    const [a, b] = await Promise.all([fetchUser(2), fetchUser(3)]);
    console.log(user, a, b);
  } catch (err) {
    console.error(err.message);
  }
}

// Promise combinators
await Promise.all([p1, p2]);        // fails fast if any rejects
await Promise.allSettled([p1, p2]); // never rejects; returns status per promise
await Promise.race([p1, p2]);       // first to settle (resolve OR reject)
await Promise.any([p1, p2]);        // first to fulfill
```

### 2.16 Event loop, execution context, call stack, microtasks vs macrotasks 🧠✅

**Execution context:** the environment where code runs. Each function call creates a new context with its own variable environment, scope chain, and `this`. Contexts are managed on the **call stack**.

**Event loop:** JavaScript is single-threaded. The event loop continuously checks: *is the call stack empty?* If yes, it takes the next task from the queues.

1. **Call stack** — synchronous code runs here.
2. **Microtask queue** — promise callbacks (`.then`, `await` continuations), `queueMicrotask`, `MutationObserver`. **Drained completely after each task.**
3. **Macrotask queue** — `setTimeout`, `setInterval`, I/O, UI events. **One per loop tick.**

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
queueMicrotask(() => console.log("4"));
console.log("5");
// Output: 1, 5, 3, 4, 2
```

**Why:** sync code first → microtasks (3, 4) → macrotasks (2).

```js
// Classic interview question
async function foo() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}
console.log("start");
foo();
console.log("end");
// start, A, end, B
```

### 2.17 `this` keyword 🧠✅

`this` depends on **how a function is called**, not where it is defined (except arrow functions).

```js
const obj = {
  name: "Ali",
  regular() { return this.name; },        // "Ali" — called as obj.regular()
  arrow: () => this?.name,                // undefined — inherits outer (module) this
};

const fn = obj.regular;
fn(); // undefined (or global in sloppy mode) — lost binding

const bound = obj.regular.bind(obj);
bound(); // "Ali"

// Rules in priority order:
// 1. new binding        → this = newly created object
// 2. explicit binding   → call/apply/bind
// 3. implicit binding   → obj.method()
// 4. default binding    → undefined (strict) / globalThis (sloppy)
// Arrow functions ignore all of the above and use lexical this.
```

### 2.18 Prototypes & inheritance 🧠

```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return `${this.name} makes a sound`; };

const dog = new Animal("Rex");
dog.speak();                          // "Rex makes a sound"
Object.getPrototypeOf(dog) === Animal.prototype; // true
dog.hasOwnProperty("name");           // true
dog.hasOwnProperty("speak");          // false (inherited)

// Prototype chain: dog → Animal.prototype → Object.prototype → null
```

### 2.19 Classes ✅

```js
class User {
  #password;                       // private field
  static count = 0;                // static property

  constructor(name, password) {
    this.name = name;
    this.#password = password;
    User.count++;
  }

  get displayName() { return this.name.toUpperCase(); }   // getter
  set displayName(v) { this.name = v.trim(); }            // setter

  checkPassword(pw) { return pw === this.#password; }     // method
  static createGuest() { return new User("Guest", "123"); }
}

class Admin extends User {
  constructor(name, password, level) {
    super(name, password);         // must call super before using `this`
    this.level = level;
  }
  checkPassword(pw) { return super.checkPassword(pw) || pw === "master"; }
}

const admin = new Admin("Sara", "secret", 2);
admin instanceof User; // true
```

### 2.20 Modules: CommonJS vs ES Modules ✅

```js
// CommonJS (Node.js legacy default) — .cjs or "type": "commonjs"
const fs = require("fs");
module.exports = { add };
const { add } = require("./math");

// ES Modules (modern standard) — .mjs or "type": "module"
import fs from "node:fs";
export function add(a, b) { return a + b; }
export default add;
import add, { add as addFn } from "./math.js";
```

| Feature | CommonJS | ES Modules |
| --- | --- | --- |
| Loading | synchronous, runtime | asynchronous, static analysis |
| Tree-shaking | ❌ | ✅ |
| Top-level `await` | ❌ | ✅ |
| Browser support | ❌ | ✅ |
| `__dirname` | ✅ | use `import.meta.dirname` |

### 2.21 Error handling ✅

```js
try {
  JSON.parse("{bad json");
} catch (err) {
  if (err instanceof SyntaxError) console.error("Invalid JSON:", err.message);
  else throw err; // re-throw what you can't handle
} finally {
  console.log("always runs");
}

// Custom errors
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
throw new AppError("User not found", 404);

// Async errors must be caught
async function load() {
  try { await fetch("/api"); } catch (e) { /* handle */ }
}
```

### 2.22 DOM manipulation ✅

```js
const btn = document.querySelector("#save");
const list = document.querySelector(".list");

btn.addEventListener("click", (e) => {
  e.preventDefault();
  const li = document.createElement("li");
  li.textContent = "New item";
  li.classList.add("item", "item--new");
  li.dataset.id = "42";
  list.append(li);
});

list.innerHTML = "";                 // fast clear (⚠️ never inject untrusted HTML — XSS)
list.replaceChildren();              // safer clear
el.textContent = userInput;          // safe text insertion
el.style.setProperty("--color", "red");
```

### 2.23 Event bubbling, capturing & delegation 🧠✅

```js
// Capturing (top → target) → target → bubbling (target → top)
parent.addEventListener("click", handler, true);  // capture phase
parent.addEventListener("click", handler);        // bubble phase (default)

// Event delegation: one listener on the parent handles all children
document.querySelector("#todo-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) return;
  btn.closest("li").remove();
});

e.stopPropagation(); // stop bubbling
e.preventDefault();  // stop default browser behavior (form submit, link navigation)
```

### 2.24 Fetch API ✅

```js
async function getUsers() {
  const res = await fetch("https://api.example.com/users", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",          // send cookies cross-origin
  body: JSON.stringify({ name: "Ali" }),
});

// Abort a request (e.g. on unmount or new keystroke)
const controller = new AbortController();
fetch(url, { signal: controller.signal });
controller.abort();
```

> ⚠️ `fetch` does **not** reject on HTTP 4xx/5xx. Always check `res.ok`.

### 2.25 LocalStorage & SessionStorage ✅

```js
localStorage.setItem("theme", "dark");        // persists until cleared
sessionStorage.setItem("draft", "hello");     // cleared when tab closes
localStorage.getItem("theme");                // "dark" or null
localStorage.removeItem("theme");
localStorage.clear();

// Only strings. Objects need JSON.
localStorage.setItem("user", JSON.stringify({ id: 1 }));
const user = JSON.parse(localStorage.getItem("user") ?? "null");
```

> ⚠️ **Never store JWTs or passwords in localStorage** — any XSS can read it. Prefer httpOnly cookies for auth tokens. Use storage only for non-sensitive UI preferences.

### 🛠 JavaScript Fundamentals Exercises

1. Write `isPalindrome(str)` that ignores case and non-alphanumeric characters.
2. Write `debounce(fn, delay)` and `throttle(fn, limit)` using closures.
3. Write `groupBy(array, keyFn)` using `reduce`.
4. Predict the output of the event-loop snippet in §2.16 without running it, then verify.
5. Implement a `Stack` class with `push`, `pop`, `peek`, `isEmpty`.
6. Write `deepClone(obj)` that handles nested objects, arrays, and `Date`.
7. Write `memoize(fn)` that caches results by arguments.
8. Convert a callback-based `readFile` into a promise-based `readFileAsync`.

### 🧠 JavaScript Interview Questions (with answers)

<details>
<summary><b>1. What is the difference between `==` and `===`?</b></summary>

`==` performs type coercion before comparing (`"5" == 5` is `true`), while `===` compares both value and type without coercion (`"5" === 5` is `false`). Always use `===` except when intentionally checking `x == null` to match both `null` and `undefined`.
</details>

<details>
<summary><b>2. What is a closure and why is it useful?</b></summary>

A closure is a function bundled with the lexical environment in which it was created, so it can access variables from outer scopes even after those scopes have returned. It enables private state (counter, module pattern), memoization, debounce/throttle, and is the foundation of React hooks.
</details>

<details>
<summary><b>3. Explain the event loop.</b></summary>

JS runs on a single thread with a call stack. When the stack is empty, the event loop first drains the microtask queue (promise callbacks, `queueMicrotask`), then takes one macrotask (`setTimeout`, I/O, events), repeating forever. That's why `Promise.then` runs before `setTimeout(..., 0)`.
</details>

<details>
<summary><b>4. What is hoisting?</b></summary>

JavaScript moves declarations to the top of their scope during compilation. `function` declarations are fully hoisted (callable before definition), `var` is hoisted and initialized to `undefined`, and `let`/`const`/`class` are hoisted but remain in the Temporal Dead Zone until their line executes.
</details>

<details>
<summary><b>5. What is the difference between `null` and `undefined`?</b></summary>

`undefined` means a variable was declared but never assigned (or a missing property/parameter). `null` is an intentional "no value" assignment. `typeof null === "object"` is a historical bug; `null == undefined` is `true`, `null === undefined` is `false`.
</details>

<details>
<summary><b>6. What are microtasks and macrotasks?</b></summary>

Microtasks are high-priority callbacks from promises, `queueMicrotask`, and MutationObserver; the entire microtask queue is emptied after every task. Macrotasks are `setTimeout`, `setInterval`, I/O, and UI events; one is processed per event-loop tick.
</details>

<details>
<summary><b>7. How does `this` work in arrow functions vs regular functions?</b></summary>

Regular functions get `this` dynamically based on the call site (`obj.fn()`, `new`, `call/apply/bind`, or default). Arrow functions have no own `this`; they capture `this` lexically from the enclosing scope, which makes them ideal for callbacks inside methods but unsuitable as object methods or constructors.
</details>

<details>
<summary><b>8. What is prototypal inheritance?</b></summary>

Objects inherit properties from a prototype object. When you access a property, JS walks the prototype chain (`obj → Constructor.prototype → Object.prototype → null`) until it finds it. `class` syntax is syntactic sugar over this mechanism.
</details>

<details>
<summary><b>9. What is the difference between `map`, `forEach`, `filter`, and `reduce`?</b></summary>

`map` returns a new array of transformed elements; `forEach` returns `undefined` and is for side effects; `filter` returns a new array with elements passing a predicate; `reduce` folds the array into a single value (number, object, array, etc.).
</details>

<details>
<summary><b>10. What is event delegation?</b></summary>

Attaching a single listener to a parent element and using `event.target` (often with `closest()`) to determine which child triggered the event. It improves performance with many children and works for dynamically added elements.
</details>

<details>
<summary><b>11. What is the difference between shallow copy and deep copy?</b></summary>

A shallow copy (`{...obj}`, `Object.assign`, `slice`) copies only the top level; nested objects are shared references. A deep copy duplicates every nested level (`structuredClone`, or a recursive function) so changes don't affect the original.
</details>

<details>
<summary><b>12. What is `NaN` and how do you check for it?</b></summary>

`NaN` means "Not a Number", produced by invalid numeric operations like `Number("abc")`. It is not equal to itself (`NaN === NaN` is false), so use `Number.isNaN(value)` (strict) rather than global `isNaN` (which coerces).
</details>

<details>
<summary><b>13. What are `call`, `apply`, and `bind`?</b></summary>

All three set `this` explicitly. `call(thisArg, a, b)` invokes immediately with individual args; `apply(thisArg, [a, b])` invokes immediately with an array; `bind(thisArg, a)` returns a new function with `this` permanently bound.
</details>

<details>
<summary><b>14. What is the difference between `for...in` and `for...of`?</b></summary>

`for...in` iterates enumerable property **keys** of an object (including inherited ones — avoid on arrays). `for...of` iterates **values** of any iterable (arrays, strings, Map, Set, generators).
</details>

<details>
<summary><b>15. What is a Promise and what are its states?</b></summary>

A Promise represents the eventual result of an async operation. It has three states: **pending**, **fulfilled** (with a value), or **rejected** (with a reason). Once settled it cannot change, and `.then/.catch/.finally` handlers are always called asynchronously as microtasks.
</details>

<details>
<summary><b>16. What is the difference between `Promise.all` and `Promise.allSettled`?</b></summary>

`Promise.all` rejects immediately if any promise rejects. `Promise.allSettled` waits for all promises and returns an array of `{status, value|reason}` objects, never rejecting — useful when partial success is acceptable.
</details>

<details>
<summary><b>17. What is a generator function?</b></summary>

A function declared with `function*` that can pause with `yield` and resume later, returning an iterator. Used for lazy sequences, custom iterables, and async flow control.
</details>

<details>
<summary><b>18. What is the Temporal Dead Zone?</b></summary>

The period between entering a scope and the declaration line of a `let`/`const`/`class` variable. Accessing the variable during this time throws a `ReferenceError`, unlike `var` which returns `undefined`.
</details>

<details>
<summary><b>19. What is `structuredClone` and when do you use it?</b></summary>

A built-in that creates a deep copy of structured-cloneable values (objects, arrays, Date, Map, Set, ArrayBuffer). It throws on functions and DOM nodes. Use it instead of `JSON.parse(JSON.stringify())`, which loses Dates, Maps, Sets, and `undefined`.
</details>

<details>
<summary><b>20. What is the difference between synchronous and asynchronous code?</b></summary>

Synchronous code blocks the thread until it finishes. Asynchronous code starts an operation and continues executing; the result is handled later via callbacks, promises, or `await`, allowing the single thread to stay responsive.
</details>

---

## 3. 50 JavaScript Coding Challenges

> Try each one yourself first. Solutions are collapsed — open only after a real attempt.

### Strings

**1. Reverse a string** — `reverse("hello") → "olleh"`
<details><summary>Solution</summary>

```js
const reverse = (s) => [...s].reverse().join("");
```
</details>

**2. Palindrome check** — ignore case and non-alphanumerics. `isPalindrome("A man, a plan, a canal: Panama") → true`
<details><summary>Solution</summary>

```js
const isPalindrome = (s) => {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === [...clean].reverse().join("");
};
```
</details>

**3. Count vowels** — `countVowels("Hello World") → 3`
<details><summary>Solution</summary>

```js
const countVowels = (s) => (s.match(/[aeiou]/gi) ?? []).length;
```
</details>

**4. Capitalize each word** — `capitalize("hello world") → "Hello World"`
<details><summary>Solution</summary>

```js
const capitalize = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());
```
</details>

**5. Anagram check** — `isAnagram("listen", "silent") → true`
<details><summary>Solution</summary>

```js
const isAnagram = (a, b) => {
  const norm = (s) => s.toLowerCase().replace(/[^a-z]/g, "").split("").sort().join("");
  return norm(a) === norm(b);
};
```
</details>

**6. Count character occurrences** — `charCount("banana") → { b:1, a:3, n:2 }`
<details><summary>Solution</summary>

```js
const charCount = (s) =>
  [...s].reduce((acc, ch) => ((acc[ch] = (acc[ch] ?? 0) + 1), acc), {});
```
</details>

**7. Longest word** — `longestWord("The quick brown fox") → "quick"`
<details><summary>Solution</summary>

```js
const longestWord = (s) =>
  s.split(/\s+/).reduce((best, w) => (w.length > best.length ? w : best), "");
```
</details>

**8. Truncate string** — `truncate("Hello world", 8) → "Hello..."` (total length ≤ 8)
<details><summary>Solution</summary>

```js
const truncate = (s, n) => (s.length <= n ? s : s.slice(0, n - 3) + "...");
```
</details>

**9. Slugify** — `slugify("Hello, World! 2024") → "hello-world-2024"`
<details><summary>Solution</summary>

```js
const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
```
</details>

**10. Longest substring without repeating characters** — `"abcabcbb" → 3`
<details><summary>Solution</summary>

```js
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let start = 0, max = 0;
  for (let i = 0; i < s.length; i++) {
    if (lastSeen.has(s[i]) && lastSeen.get(s[i]) >= start) start = lastSeen.get(s[i]) + 1;
    lastSeen.set(s[i], i);
    max = Math.max(max, i - start + 1);
  }
  return max;
}
```
</details>

### Arrays

**11. Remove duplicates** — `unique([1,2,2,3,1]) → [1,2,3]`
<details><summary>Solution</summary>

```js
const unique = (arr) => [...new Set(arr)];
```
</details>

**12. Flatten nested array** — `flatten([1,[2,[3,[4]]]]) → [1,2,3,4]`
<details><summary>Solution</summary>

```js
const flatten = (arr, depth = Infinity) =>
  arr.reduce((acc, v) => acc.concat(Array.isArray(v) && depth > 0 ? flatten(v, depth - 1) : v), []);
// Or: arr.flat(Infinity)
```
</details>

**13. Chunk array** — `chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]`
<details><summary>Solution</summary>

```js
const chunk = (arr, size) => {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};
```
</details>

**14. Find max and min** — `minMax([3,1,9,2]) → { min: 1, max: 9 }`
<details><summary>Solution</summary>

```js
const minMax = (arr) => ({ min: Math.min(...arr), max: Math.max(...arr) });
```
</details>

**15. Sum of array** — `sum([1,2,3]) → 6`
<details><summary>Solution</summary>

```js
const sum = (arr) => arr.reduce((a, b) => a + b, 0);
```
</details>

**16. Second largest** — `secondLargest([10,5,8,8]) → 8`
<details><summary>Solution</summary>

```js
const secondLargest = (arr) => {
  const uniq = [...new Set(arr)].sort((a, b) => b - a);
  return uniq.length < 2 ? null : uniq[1];
};
```
</details>

**17. Intersection of arrays** — `intersect([1,2,3], [2,3,4]) → [2,3]`
<details><summary>Solution</summary>

```js
const intersect = (a, b) => {
  const setB = new Set(b);
  return [...new Set(a)].filter((x) => setB.has(x));
};
```
</details>

**18. Union of arrays** — `union([1,2], [2,3]) → [1,2,3]`
<details><summary>Solution</summary>

```js
const union = (...arrays) => [...new Set(arrays.flat())];
```
</details>

**19. Difference of arrays** — `difference([1,2,3], [2]) → [1,3]`
<details><summary>Solution</summary>

```js
const difference = (a, b) => {
  const setB = new Set(b);
  return a.filter((x) => !setB.has(x));
};
```
</details>

**20. Group by** — `groupBy(users, u => u.role)`
<details><summary>Solution</summary>

```js
const groupBy = (arr, keyFn) =>
  arr.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {});
```
</details>

**21. Frequency counter** — `frequency(["a","b","a"]) → { a:2, b:1 }`
<details><summary>Solution</summary>

```js
const frequency = (arr) =>
  arr.reduce((acc, v) => ((acc[v] = (acc[v] ?? 0) + 1), acc), {});
```
</details>

**22. Move zeros to end** — `moveZeros([0,1,0,3,12]) → [1,3,12,0,0]` (in place, O(n))
<details><summary>Solution</summary>

```js
function moveZeros(nums) {
  let write = 0;
  for (let i = 0; i < nums.length; i++) if (nums[i] !== 0) nums[write++] = nums[i];
  while (write < nums.length) nums[write++] = 0;
  return nums;
}
```
</details>

**23. Rotate array by k** — `rotate([1,2,3,4,5], 2) → [4,5,1,2,3]`
<details><summary>Solution</summary>

```js
const rotate = (arr, k) => {
  const n = arr.length;
  k = ((k % n) + n) % n;
  return [...arr.slice(n - k), ...arr.slice(0, n - k)];
};
```
</details>

**24. Shuffle array (Fisher–Yates)** — unbiased random shuffle
<details><summary>Solution</summary>

```js
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
```
</details>

**25. Two Sum** — return indices of two numbers that add to target. `twoSum([2,7,11,15], 9) → [0,1]`
<details><summary>Solution</summary>

```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
```
</details>

**26. Binary search** — `binarySearch([1,3,5,7,9], 7) → 3`
<details><summary>Solution</summary>

```js
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
```
</details>

**27. Bubble sort** — sort ascending in place
<details><summary>Solution</summary>

```js
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}
```
</details>

**28. Quick sort** — O(n log n) average
<details><summary>Solution</summary>

```js
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const [pivot, ...rest] = arr;
  return [
    ...quickSort(rest.filter((x) => x < pivot)),
    pivot,
    ...quickSort(rest.filter((x) => x >= pivot)),
  ];
}
```
</details>

### Numbers & Math

**29. FizzBuzz** — 1..n: multiples of 3 → "Fizz", 5 → "Buzz", 15 → "FizzBuzz"
<details><summary>Solution</summary>

```js
function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    out.push(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : String(i));
  }
  return out;
}
```
</details>

**30. Factorial** — `factorial(5) → 120`
<details><summary>Solution</summary>

```js
const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
```
</details>

**31. Fibonacci (memoized)** — `fib(10) → 55`
<details><summary>Solution</summary>

```js
function fib(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, value);
  return value;
}
```
</details>

**32. Prime check** — `isPrime(29) → true`
<details><summary>Solution</summary>

```js
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
```
</details>

**33. GCD** — `gcd(48, 18) → 6`
<details><summary>Solution</summary>

```js
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
```
</details>

**34. Sum of digits** — `digitSum(1234) → 10`
<details><summary>Solution</summary>

```js
const digitSum = (n) => String(Math.abs(n)).split("").reduce((s, d) => s + Number(d), 0);
```
</details>

**35. Reverse integer** — `reverseInt(-123) → -321`
<details><summary>Solution</summary>

```js
const reverseInt = (n) => Math.sign(n) * Number(String(Math.abs(n)).split("").reverse().join(""));
```
</details>

**36. Armstrong number** — `isArmstrong(153) → true` (1³+5³+3³ = 153)
<details><summary>Solution</summary>

```js
const isArmstrong = (n) => {
  const digits = String(n).split("");
  return digits.reduce((s, d) => s + Number(d) ** digits.length, 0) === n;
};
```
</details>

**37. Random hex color** — `"#a3f09c"`
<details><summary>Solution</summary>

```js
const randomHex = () =>
  "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
```
</details>

### Functions & Objects

**38. Debounce** — run `fn` only after `delay` ms of silence
<details><summary>Solution</summary>

```js
function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```
</details>

**39. Throttle** — run `fn` at most once every `limit` ms
<details><summary>Solution</summary>

```js
function throttle(fn, limit = 300) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn.apply(this, args);
    }
  };
}
```
</details>

**40. Memoize** — cache results by arguments
<details><summary>Solution</summary>

```js
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
```
</details>

**41. Once** — function that runs only once
<details><summary>Solution</summary>

```js
function once(fn) {
  let called = false, result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
```
</details>

**42. Curry** — `curry(add)(1)(2)(3) → 6`
<details><summary>Solution</summary>

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...next) => curried.apply(this, [...args, ...next]);
  };
}
```
</details>

**43. Compose & pipe** — `compose(f, g)(x) = f(g(x))`, `pipe(f, g)(x) = g(f(x))`
<details><summary>Solution</summary>

```js
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const compose = (...fns) => (x) => fns.reduceRight((v, f) => f(v), x);
```
</details>

**44. Deep clone** — handle objects, arrays, Date, Map, Set
<details><summary>Solution</summary>

```js
function deepClone(value) {
  if (value === null || typeof value !== "object") return value;
  if (value instanceof Date) return new Date(value);
  if (value instanceof Map) return new Map([...value].map(([k, v]) => [deepClone(k), deepClone(v)]));
  if (value instanceof Set) return new Set([...value].map(deepClone));
  if (Array.isArray(value)) return value.map(deepClone);
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepClone(v)]));
}
// Built-in alternative: structuredClone(value)
```
</details>

**45. Deep equal** — compare nested structures
<details><summary>Solution</summary>

```js
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  const keysA = Object.keys(a), keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => deepEqual(a[k], b[k]));
}
```
</details>

**46. Flatten object** — `flattenObj({a:{b:{c:1}}}) → {"a.b.c": 1}`
<details><summary>Solution</summary>

```js
function flattenObj(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(acc, flattenObj(v, key));
    else acc[key] = v;
    return acc;
  }, {});
}
```
</details>

**47. Get value by path** — `get(obj, "a.b[0].c", "default")`
<details><summary>Solution</summary>

```js
function get(obj, path, fallback) {
  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  const result = keys.reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);
  return result === undefined ? fallback : result;
}
```
</details>

**48. Object ↔ query string** — `toQuery({a:1,b:"x y"}) → "a=1&b=x+y"`
<details><summary>Solution</summary>

```js
const toQuery = (obj) => new URLSearchParams(obj).toString();
const fromQuery = (str) => Object.fromEntries(new URLSearchParams(str));
```
</details>

### Async

**49. Sleep + retry with backoff** — retry a failing async function 3 times
<details><summary>Solution</summary>

```js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function retry(fn, retries = 3, delay = 500) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt > retries) throw err;
      await sleep(delay * 2 ** (attempt - 1)); // exponential backoff
    }
  }
}
```
</details>

**50. `Promise.all` polyfill** — implement it yourself
<details><summary>Solution</summary>

```js
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let remaining = promises.length;
    if (remaining === 0) return resolve([]);
    promises.forEach((p, i) => {
      Promise.resolve(p).then(
        (value) => {
          results[i] = value;
          if (--remaining === 0) resolve(results);
        },
        reject
      );
    });
  });
}
```
</details>

### 🛠 Section Assignment

Build a small `utils.js` library exporting **at least 15** of the functions above, each with a Vitest test. Publish it to GitHub with a README documenting every function.

---

## 4. HTML & CSS

### 4.1 Semantic HTML ✅

Semantic elements describe **meaning**, not appearance. They help screen readers, search engines, and other developers.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Task Manager — Organize your work</title>
    <meta name="description" content="A simple, fast task manager built with the MERN stack." />
    <link rel="canonical" href="https://example.com/" />
    <meta property="og:title" content="Task Manager" />
    <meta property="og:image" content="https://example.com/og.png" />
  </head>
  <body>
    <header>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/tasks">Tasks</a>
      </nav>
    </header>

    <main>
      <article>
        <h1>Today&apos;s tasks</h1>
        <section aria-labelledby="urgent-heading">
          <h2 id="urgent-heading">Urgent</h2>
          <ul>
            <li>Finish report</li>
          </ul>
        </section>
      </article>
      <aside aria-label="Tips">Tip: break big tasks into small ones.</aside>
    </main>

    <footer>
      <p>&copy; 2026 Task Manager</p>
    </footer>
  </body>
</html>
```

**Rules:** one `<h1>` per page · headings in order (`h1 → h2 → h3`) · use `<button>` for actions and `<a>` for navigation · never use `<div>` when a semantic tag fits.

### 4.2 Forms & validation ✅

```html
<form action="/api/register" method="post" novalidate>
  <div class="field">
    <label for="email">Email address</label>
    <input
      id="email"
      name="email"
      type="email"
      required
      autocomplete="email"
      aria-describedby="email-error"
      placeholder="you@example.com"
    />
    <p id="email-error" class="error" role="alert">Please enter a valid email.</p>
  </div>

  <div class="field">
    <label for="password">Password</label>
    <input
      id="password"
      name="password"
      type="password"
      required
      minlength="8"
      autocomplete="new-password"
    />
  </div>

  <fieldset>
    <legend>Account type</legend>
    <label><input type="radio" name="role" value="user" checked /> User</label>
    <label><input type="radio" name="role" value="admin" /> Admin</label>
  </fieldset>

  <label><input type="checkbox" name="terms" required /> I accept the terms</label>

  <button type="submit">Create account</button>
</form>
```

- **Always** connect `<label for>` to `<input id>` (or wrap the input inside the label).
- Use the right `type`: `email`, `password`, `number`, `tel`, `url`, `date`, `file`, `search`.
- Use `autocomplete` values (`email`, `current-password`, `new-password`, `one-time-code`).
- Native validation is a first line of defense — **always validate again on the server**.

### 4.3 Tables ✅

```html
<table>
  <caption>Monthly sales</caption>
  <thead>
    <tr>
      <th scope="col">Month</th>
      <th scope="col">Revenue</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">January</th>
      <td>$4,200</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Total</td>
      <td>$4,200</td>
    </tr>
  </tfoot>
</table>
```

### 4.4 Accessibility (a11y) ✅

| Practice | Example |
| --- | --- |
| Alt text | `<img src="chart.png" alt="Sales grew 20% in Q3" />` (decorative → `alt=""`) |
| Labels | `<label for="q">Search</label><input id="q" />` |
| Keyboard access | Use `<button>`, `<a href>`, never `<div onclick>` |
| Focus visible | Never remove outlines without a replacement: `:focus-visible { outline: 2px solid var(--ring); }` |
| ARIA | Only when no native element exists: `aria-label`, `aria-expanded`, `aria-live="polite"`, `role="dialog"` |
| Color contrast | WCAG AA: 4.5:1 for normal text, 3:1 for large text |
| Skip link | `<a href="#main" class="sr-only focus:not-sr-only">Skip to content</a>` |
| Reduced motion | `@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }` |

### 4.5 SEO basics ✅

- Unique `<title>` (50–60 chars) and `<meta name="description">` (150–160 chars) per page.
- One `<h1>` that matches search intent; logical heading hierarchy.
- Semantic landmarks (`header`, `nav`, `main`, `footer`).
- `rel="canonical"` to avoid duplicate content.
- Open Graph + Twitter cards for social sharing.
- Descriptive `alt` text, clean URLs, internal links.
- Fast Core Web Vitals (LCP, INP, CLS) — see §5 performance.
- `sitemap.xml` and `robots.txt` for crawlers.
- Structured data (JSON-LD) for products, articles, FAQs.

### 4.6 HTML5 features ✅

`<video>`, `<audio>`, `<canvas>`, `<svg>`, `<dialog>`, `<details>/<summary>`, `<template>`, `<picture>` with `srcset`, `data-*` attributes, `contenteditable`, `draggable`, `input` types, `localStorage`, Web Workers, WebSockets, Geolocation, History API.

```html
<picture>
  <source srcset="hero.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Team collaborating" width="1200" height="630" loading="lazy" />
</picture>

<dialog id="confirm">
  <p>Delete this task?</p>
  <button onclick="confirm.close()">Cancel</button>
</dialog>
```

### 4.7 CSS selectors & specificity 🧠✅

```css
/* Basic */
p { color: #333; }
.card { padding: 1rem; }
#header { height: 64px; }
* { box-sizing: border-box; }

/* Combinators */
ul li { }            /* descendant */
ul > li { }          /* direct child */
h2 + p { }           /* next sibling */
h2 ~ p { }           /* all following siblings */

/* Attribute */
input[type="email"] { }
a[href^="https"] { }   /* starts with */
a[href$=".pdf"] { }    /* ends with */
a[href*="docs"] { }    /* contains */

/* Pseudo-classes (state) */
a:hover, a:focus-visible, a:active { }
li:first-child, li:last-child, li:nth-child(2n) { }
input:disabled, input:checked, input:invalid { }
:is(h1, h2, h3) { margin-block: 0; }
:where(.card, .panel) { padding: 1rem; } /* zero specificity */

/* Pseudo-elements (part of an element) */
p::first-line { }
p::before { content: ""; }
p::after { content: " →"; }
::selection { background: #fde68a; }
```

**Specificity** = `(inline, IDs, classes/attributes/pseudo-classes, elements/pseudo-elements)`.

```css
#nav .link        /* (0,1,1,0) */
.nav .link:hover  /* (0,0,3,0) */
a                 /* (0,0,0,1) */
```

- `!important` overrides everything — avoid it.
- `:where()` has **zero** specificity; `:is()` takes the highest specificity of its arguments.
- Keep specificity flat: prefer single class selectors.

### 4.8 Box model ✅

```css
*, *::before, *::after { box-sizing: border-box; }

.box {
  width: 300px;          /* with border-box: includes padding + border */
  padding: 16px;
  border: 1px solid #ddd;
  margin: 24px auto;     /* auto centers a block with a width */
  border-radius: 12px;
}
```

`content → padding → border → margin`. `box-sizing: border-box` makes `width` include padding and border — always set it globally.

**Margin collapse:** vertical margins of adjacent blocks collapse to the larger one. Use `gap` in flex/grid or `padding` to avoid surprises.

### 4.9 Display & positioning ✅

```css
.block  { display: block; }        /* full width, new line */
.inline { display: inline; }       /* width/height ignored */
.inline-block { display: inline-block; }
.none   { display: none; }         /* removed from layout */
.flex   { display: flex; }
.grid   { display: grid; }

/* Positioning */
.static   { position: static; }    /* default */
.relative { position: relative; }  /* offset from itself; anchor for absolute children */
.absolute { position: absolute; }  /* relative to nearest positioned ancestor */
.fixed    { position: fixed; }     /* relative to viewport */
.sticky   { position: sticky; top: 0; } /* relative until scroll threshold */

/* Centering an overlay */
.overlay {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 0.5);
}
```

### 4.10 Flexbox ✅

```css
.navbar {
  display: flex;
  align-items: center;        /* cross axis */
  justify-content: space-between; /* main axis */
  gap: 1rem;
  flex-wrap: wrap;
}

.sidebar { flex: 0 0 240px; }  /* grow shrink basis */
.content { flex: 1 1 auto; min-width: 0; } /* min-width:0 prevents overflow */
```

| Property | Purpose |
| --- | --- |
| `flex-direction` | `row` (default) / `column` |
| `justify-content` | main-axis distribution |
| `align-items` | cross-axis alignment |
| `flex-wrap` | allow wrapping |
| `gap` | space between items |
| `flex: 1` | shorthand for `1 1 0%` — fill remaining space |

### 4.11 CSS Grid ✅

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  min-height: 100dvh;
}
.sidebar { grid-area: sidebar; }
.header  { grid-area: header; }
.main    { grid-area: main; }

/* Spanning */
.featured { grid-column: span 2; grid-row: span 2; }
```

**Flexbox vs Grid:** Flexbox is one-dimensional (a row *or* a column). Grid is two-dimensional (rows *and* columns). Use Grid for page layout and card galleries; Flexbox for toolbars, nav, and component internals.

### 4.12 Responsive design & media queries ✅

```css
/* Mobile-first: base styles for small screens, then enhance */
.container { padding: 1rem; }

@media (min-width: 640px)  { .container { padding: 1.5rem; } }
@media (min-width: 768px)  { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }

/* Modern range syntax */
@media (width >= 768px) and (width < 1024px) { }

/* User preferences */
@media (prefers-color-scheme: dark) { :root { --bg: #0b0b0c; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
```

- Use relative units: `rem` for font sizes, `%`, `fr`, `clamp()` for fluid sizing.
- `clamp(1.5rem, 2vw + 1rem, 2.5rem)` scales smoothly between min and max.
- Use `min-height: 100dvh` instead of `100vh` on mobile (avoids browser-bar jump).
- Test at 360px, 768px, 1024px, 1440px.

### 4.13 Animations & transitions ✅

```css
.button {
  transition: background-color 150ms ease, transform 150ms ease;
}
.button:hover { background-color: #1d4ed8; }
.button:active { transform: scale(0.97); }

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
.card { animation: fade-up 400ms ease both; }

/* Staggered entrance */
.card:nth-child(2) { animation-delay: 80ms; }
.card:nth-child(3) { animation-delay: 160ms; }
```

Animate only `transform` and `opacity` for smooth 60fps. Avoid animating `width`, `height`, `top`, `left`.

### 4.14 CSS variables (custom properties) ✅

```css
:root {
  --color-bg: #ffffff;
  --color-fg: #111827;
  --color-primary: #2563eb;
  --color-muted: #6b7280;
  --radius: 0.75rem;
  --shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}

[data-theme="dark"] {
  --color-bg: #0b0b0c;
  --color-fg: #f9fafb;
  --color-muted: #9ca3af;
}

.card {
  background: var(--color-bg);
  color: var(--color-fg);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}
```

Variables cascade and can be overridden per component or theme — the foundation of design systems.

### 4.15 Tailwind CSS ✅

```bash
pnpm add -D tailwindcss @tailwindcss/vite
```

```css
/* src/index.css — Tailwind v4 */
@import "tailwindcss";

@theme {
  --color-brand: #2563eb;
  --color-surface: #ffffff;
  --color-ink: #111827;
  --font-sans: "Inter", system-ui, sans-serif;
  --radius-card: 0.75rem;
}
```

```tsx
export function TaskCard({ title, done }: { title: string; done: boolean }) {
  return (
    <article className="flex items-center justify-between gap-4 rounded-card border border-ink/10 bg-surface p-4 shadow-sm">
      <h3 className={done ? "text-ink/50 line-through" : "font-medium text-ink"}>{title}</h3>
      <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
        {done ? "Done" : "Open"}
      </span>
    </article>
  );
}
```

**Core ideas:** utility-first · mobile-first breakpoints (`sm:`, `md:`, `lg:`) · state variants (`hover:`, `focus-visible:`, `disabled:`) · dark mode (`dark:`) · arbitrary values only when needed (`w-[calc(100%-2rem)]`) · extract repeated patterns into components, not `@apply` soup.

### 4.16 Component styling patterns

- **Design tokens first** — define colors, spacing, radius, shadows once.
- **One component = one responsibility** — a `Button` should not know about page layout.
- **Variants via props** (`variant="primary" | "ghost"`, `size="sm" | "md"`), not by overriding styles from outside.
- **Never hard-code colors** in components; use tokens so theming works.
- **Accessible states** — always style `:focus-visible`, `:disabled`, `[aria-invalid="true"]`.

### 🛠 UI Building Challenges

1. **Responsive pricing page** — 3 tiers, highlighted middle plan, toggle monthly/yearly with CSS only.
2. **Dashboard shell** — collapsible sidebar, sticky topbar, content grid that reflows on mobile.
3. **Login card** — centered, accessible labels, inline error states, loading button.
4. **Product card grid** — `auto-fit` grid, image aspect-ratio, hover lift, "out of stock" overlay.
5. **Modal dialog** — native `<dialog>` with backdrop blur, focus trap, Esc to close.
6. **Animated accordion** — `<details>` styled with smooth height transition.
7. **Dark mode toggle** — CSS variables + `data-theme` attribute + `prefers-color-scheme` default.
8. **Data table** — sticky header, zebra rows, horizontal scroll on mobile, sortable column indicators.

### 🧠 HTML & CSS Interview Questions

<details>
<summary><b>1. What is the box model?</b></summary>

Every element is a box made of content, padding, border, and margin. With `box-sizing: content-box` (default), `width` applies to content only; with `border-box`, `width` includes padding and border, which makes layouts predictable.
</details>

<details>
<summary><b>2. How is CSS specificity calculated?</b></summary>

As a 4-part score: inline styles, IDs, classes/attributes/pseudo-classes, elements/pseudo-elements. Higher score wins; equal scores → later rule wins. `!important` overrides normal declarations. `:where()` adds zero specificity.
</details>

<details>
<summary><b>3. Difference between `display: none` and `visibility: hidden`?</b></summary>

`display: none` removes the element from layout entirely (no space, not focusable, not read by screen readers). `visibility: hidden` hides it but keeps its space in the layout.
</details>

<details>
<summary><b>4. Difference between `position: absolute`, `relative`, `fixed`, and `sticky`?</b></summary>

`relative` offsets from its normal position and stays in flow. `absolute` is removed from flow and positioned relative to the nearest positioned ancestor. `fixed` is positioned relative to the viewport. `sticky` behaves relative until a scroll threshold, then sticks.
</details>

<details>
<summary><b>5. When do you use Flexbox vs Grid?</b></summary>

Flexbox for one-dimensional layouts (a row or a column: navbars, toolbars, button groups). Grid for two-dimensional layouts (rows and columns together: page shells, dashboards, card galleries).
</details>

<details>
<summary><b>6. What is the difference between `em` and `rem`?</b></summary>

`rem` is relative to the root (`html`) font size. `em` is relative to the element's own font size (or parent's for `font-size`), so it compounds when nested. Use `rem` for consistent sizing and `em` for component-relative spacing.
</details>

<details>
<summary><b>7. How do you center a div?</b></summary>

Flexbox: `display:flex; justify-content:center; align-items:center;`. Grid: `display:grid; place-items:center;`. Block with known width: `margin-inline: auto`. Absolutely positioned: `inset:0; margin:auto` with fixed dimensions.
</details>

<details>
<summary><b>8. What causes margin collapse?</b></summary>

Adjacent vertical margins of block elements collapse into the larger margin. It does not happen in flex/grid containers, with floats, or when padding/border separates the margins. Use `gap` or padding to avoid it.
</details>

<details>
<summary><b>9. What is the difference between pseudo-classes and pseudo-elements?</b></summary>

Pseudo-classes (`:hover`, `:focus`, `:nth-child`) select elements in a particular **state**. Pseudo-elements (`::before`, `::after`, `::placeholder`) style a **part** of an element or insert generated content.
</details>

<details>
<summary><b>10. How do you make a website accessible?</b></summary>

Use semantic HTML, labels for every input, alt text for images, keyboard-accessible interactive elements, visible focus styles, sufficient color contrast, ARIA only where needed, and respect `prefers-reduced-motion`. Test with keyboard only and a screen reader.
</details>

<details>
<summary><b>11. What is mobile-first design?</b></summary>

Writing base CSS for small screens, then adding `min-width` media queries to enhance for larger screens. It produces smaller CSS, forces content prioritization, and matches how most users access the web.
</details>

<details>
<summary><b>12. What is the difference between `visibility: hidden` and `opacity: 0`?</b></summary>

Both keep the element in layout. `visibility: hidden` removes it from the accessibility tree and prevents interaction; `opacity: 0` keeps it focusable and clickable unless you also set `pointer-events: none`.
</details>

---

## 5. React.js (Basic → Advanced)

### 5.1 What React is & how it works ✅

React is a JavaScript library for building user interfaces from **components**. You describe *what* the UI should look like for a given state, and React updates the DOM efficiently.

**Core mental model:**

1. **State changes → React re-renders the component** (calls your function again).
2. React builds a new **virtual DOM tree** and diffs it against the previous one.
3. Only the changed parts are applied to the real DOM (**reconciliation**).
4. **Declarative:** you never write `document.createElement`; you write JSX as a function of state.

```tsx
// UI = f(state)
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}
```

**Modern React (19):** function components + hooks only. Class components are legacy — know them for interviews, don't write new ones.

### 5.2 JSX ✅

```tsx
const name = "Ali";
const isAdmin = true;

const element = (
  <div className="card">
    <h2>{name}</h2>
    {isAdmin && <span className="badge">Admin</span>}
    <p>{`Welcome back, ${name}`}</p>
    <input disabled={!isAdmin} />
  </div>
);
```

- `className` instead of `class`; `htmlFor` instead of `for`.
- Expressions in `{}` — statements (`if`, `for`) are not allowed inside JSX.
- Every element must be closed; return one root (or a fragment `<>...</>`).
- `style` takes an object: `style={{ color: "red", fontSize: 14 }}`.
- Comments: `{/* comment */}`.
- Escape `{`, `}`, `<`, `>` in text by putting them in strings: `{"1 < 2"}`.

### 5.3 Components, props & state ✅

```tsx
type Task = { id: string; title: string; done: boolean };

function TaskItem({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        {task.title}
      </label>
    </li>
  );
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Learn React", done: false },
  ]);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={toggle} />
      ))}
    </ul>
  );
}
```

- **Props are read-only.** Never mutate props.
- **State is private** to the component and triggers a re-render when changed.
- **State updates are asynchronous and batched.** Use the updater form `setX(prev => ...)` when the new value depends on the old one.
- **Never mutate state directly** — always create new objects/arrays.

### 5.4 Conditional rendering ✅

```tsx
{isLoading && <Spinner />}
{error ? <ErrorBanner message={error} /> : <Content data={data} />}
{items.length === 0 && <EmptyState />}
{role === "admin" && <AdminPanel />}
```

> ⚠️ `{count && <Badge />}` renders `0` when `count` is `0`. Use `{count > 0 && <Badge />}` or a ternary.

### 5.5 Lists & keys ✅

```tsx
<ul>
  {users.map((user) => (
    <li key={user.id}>{user.name}</li>
  ))}
</ul>
```

- `key` must be **stable, unique, and from the data** — never `Math.random()` or array index for reorderable lists.
- Keys help React match elements between renders. Wrong keys cause lost input state and bugs.

### 5.6 Event handling ✅

```tsx
function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        aria-label="Search"
      />
      <button type="submit" disabled={!query.trim()}>Search</button>
    </form>
  );
}
```

- Events are camelCase (`onClick`, `onChange`), handlers are functions (not strings).
- Pass a function reference: `onClick={handleClick}` — not `onClick={handleClick()}`.
- To pass arguments: `onClick={() => remove(id)}`.

### 5.7 Forms & controlled components ✅

```tsx
function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form>
      <input name="email" type="email" value={form.email} onChange={handleChange} />
      <input name="password" type="password" value={form.password} onChange={handleChange} />
    </form>
  );
}
```

- **Controlled:** value comes from state; React is the single source of truth.
- **Uncontrolled:** value lives in the DOM; read with `useRef` or `FormData` on submit.
- For real forms use **React Hook Form + Zod** (§5.22).

### 5.8 Component communication & lifting state up ✅

```
        ┌──────────────┐
        │  Parent      │  ← owns shared state
        └──┬───────┬───┘
     props │       │ props (callback)
           ▼       ▼
      ┌────────┐ ┌────────┐
      │ ChildA │ │ ChildB │
      └────────┘ └────────┘
```

- **Parent → child:** props.
- **Child → parent:** callback props.
- **Siblings:** lift shared state to the closest common parent.
- **Deep trees:** Context API or a state library (Redux Toolkit, Zustand).

### 5.9 Hooks — the complete set ✅

**Rules of hooks:** call hooks only at the **top level** of a component or custom hook (never in loops, conditions, or nested functions), and only in React functions.

#### `useState`

```tsx
const [count, setCount] = useState(0);
const [user, setUser] = useState<User | null>(null);
// Lazy initializer — runs only on first render
const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("items") ?? "[]"));
```

#### `useEffect`

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/users/${id}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setUser)
    .catch((e) => { if (e.name !== "AbortError") setError(e); });

  return () => controller.abort(); // cleanup on unmount or before re-run
}, [id]); // dependencies
```

| Dependency array | When it runs |
| --- | --- |
| omitted | after every render |
| `[]` | once after mount (cleanup on unmount) |
| `[a, b]` | after mount and whenever `a` or `b` changes |

> ⚠️ **Common mistakes:** missing dependencies (stale closures), infinite loops from setting state that is in the dependency array, and using effects for things that should be derived during render. If a value can be computed from props/state, compute it — don't store it in state or sync it with an effect.

#### `useRef`

```tsx
const inputRef = useRef<HTMLInputElement>(null);
useEffect(() => inputRef.current?.focus(), []);

// Mutable value that does NOT trigger re-renders
const timerRef = useRef<number | null>(null);
```

#### `useContext`

```tsx
const ThemeContext = createContext<"light" | "dark">("light");

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
```

#### `useReducer`

```tsx
type State = { count: number };
type Action = { type: "inc" } | { type: "dec" } | { type: "reset"; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "inc": return { count: state.count + 1 };
    case "dec": return { count: state.count - 1 };
    case "reset": return { count: action.payload };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "inc" });
```

Use `useReducer` when state has multiple related fields or transitions are complex (forms, wizards, carts).

#### `useMemo` & `useCallback`

```tsx
const filtered = useMemo(
  () => products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
  [products, query]
);

const handleSelect = useCallback((id: string) => setSelected(id), []);
```

- `useMemo` caches a **computed value**; `useCallback` caches a **function identity**.
- Use them for expensive computations or when passing stable references to memoized children. **Don't wrap everything** — the hook itself has a cost.

#### `useId`

```tsx
const id = useId();
return (
  <>
    <label htmlFor={id}>Email</label>
    <input id={id} />
  </>
);
```

Generates stable unique IDs for accessibility attributes — safe with SSR.

#### `useTransition`

```tsx
const [isPending, startTransition] = useTransition();
const [query, setQuery] = useState("");

const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  startTransition(() => setQuery(value)); // marks update as non-urgent
};
```

Keeps the input responsive while a heavy list re-renders. `isPending` lets you show a subtle loading state.

#### `useDeferredValue` (bonus)

```tsx
const deferredQuery = useDeferredValue(query);
const results = useMemo(() => search(deferredQuery), [deferredQuery]);
```

### 5.10 Custom hooks ✅

A custom hook is a function starting with `use` that calls other hooks. It lets you **reuse stateful logic**, not UI.

```tsx
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(url, { signal: controller.signal })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(setData)
      .catch((e) => { if (e.name !== "AbortError") setError(e); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : initial;
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue] as const;
}
```

> In production apps, prefer **SWR** or **TanStack Query** for server data — they handle caching, revalidation, deduplication, and retries.

### 5.11 Context API ✅

Use Context for **low-frequency, app-wide** values: theme, authenticated user, locale, feature flags.

```tsx
type AuthContextValue = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data.user);
  };
  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
```

> ⚠️ Every consumer re-renders when the context value changes. Split contexts by concern (AuthContext, ThemeContext) and memoize the value.

### 5.12 Lazy loading & Suspense ✅

```tsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));

export function App() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}
```

Code-splitting by route keeps the initial bundle small. Combine with `React.lazy` for heavy charts, editors, or modals.

### 5.13 Error boundaries ✅

```tsx
import { Component, type ReactNode } from "react";

export class ErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("UI crash:", error, info.componentStack);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
```

Error boundaries catch errors during **rendering, lifecycle, and constructors** — not in event handlers or async code. Wrap each route or major section.

### 5.14 Performance optimization ✅

1. **Measure first** — React DevTools Profiler, Lighthouse, `why-did-you-render`.
2. **Keep state local** — don't lift state higher than needed.
3. **Split components** so a state change re-renders only the smallest subtree.
4. **`React.memo`** — skip re-render when props are shallow-equal.
5. **`useMemo` / `useCallback`** — stable values and references for memoized children.
6. **Virtualize long lists** (`@tanstack/react-virtual`).
7. **Code-split** routes and heavy components.
8. **Avoid anonymous inline objects** passed to memoized children.
9. **Use `key` correctly** — index keys break reconciliation on reorder.
10. **Debounce** expensive handlers (search, resize).

```tsx
const Row = memo(function Row({ item, onSelect }: RowProps) {
  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;
});
```

### 5.15 React.memo ✅

`React.memo` is a higher-order component that skips re-rendering when props are shallowly equal. It only helps if the parent re-renders often and props are stable (primitives or memoized references).

```tsx
const ExpensiveChart = memo(function ExpensiveChart({ data }: { data: number[] }) {
  return <Chart data={data} />;
});
```

### 5.16 Component architecture ✅

```
src/
├── components/        # generic, reusable UI (Button, Modal, Input)
│   └── ui/
├── features/          # domain modules
│   ├── auth/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api.ts
│   │   └── types.ts
│   └── tasks/
├── hooks/             # shared hooks
├── lib/               # axios instance, utils, config
├── pages/             # route-level components
├── routes/            # router config, guards
└── main.tsx
```

- **Feature folders** keep related code together and scale better than type-only folders.
- **Presentational vs container:** UI components receive data via props; containers fetch and orchestrate.
- **Composition over configuration:** pass `children` and slots instead of adding boolean props.

### 5.17 Reusable components ✅

```tsx
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  isLoading?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading,
  children,
  disabled,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || isLoading}
      className={`btn btn--${variant} btn--${size} ${className}`}
    >
      {isLoading ? <Spinner aria-hidden /> : children}
    </button>
  );
}
```

Spread `...rest` so the component supports all native attributes (`type`, `onClick`, `aria-*`). Forward refs when needed (`React.forwardRef` or React 19's `ref` prop).

### 🧠 React Interview Questions

<details>
<summary><b>1. What is the virtual DOM and why does React use it?</b></summary>

A lightweight JavaScript representation of the UI tree. On each render React creates a new tree, diffs it with the previous one, and applies the minimal set of real DOM updates. This makes declarative UI fast enough without manual DOM manipulation.
</details>

<details>
<summary><b>2. What is the difference between props and state?</b></summary>

Props are read-only data passed from parent to child. State is data owned and managed by the component itself, changed with a setter, and triggers a re-render when updated.
</details>

<details>
<summary><b>3. Why are keys important in lists?</b></summary>

Keys give elements a stable identity across renders so React can match, move, or remove them correctly. Using array indexes as keys causes bugs when items are reordered, inserted, or deleted (wrong component state gets attached to the wrong item).
</details>

<details>
<summary><b>4. What are the rules of hooks and why do they exist?</b></summary>

Hooks must be called at the top level (not in conditions, loops, or nested functions) and only in React functions. React tracks hooks by call order, so conditional calls would break the mapping between hook calls and state slots.
</details>

<details>
<summary><b>5. Explain `useEffect` and its dependency array.</b></summary>

`useEffect` runs side effects after render. With no array it runs after every render; with `[]` it runs once after mount; with `[a, b]` it runs when those values change. The returned cleanup function runs before the next effect and on unmount.
</details>

<details>
<summary><b>6. What is a stale closure in React and how do you fix it?</b></summary>

A callback or effect captures an old value of state/props because its dependency array is missing that value. Fix it by adding the missing dependency, using the functional updater `setState(prev => ...)`, or using a ref for the latest value.
</details>

<details>
<summary><b>7. When should you use `useMemo` and `useCallback`?</b></summary>

When a computation is expensive, or when a stable reference is required to prevent a memoized child from re-rendering or to avoid re-running an effect. Don't use them everywhere — they add complexity and memory overhead.
</details>

<details>
<summary><b>8. What is the difference between `useMemo` and `useCallback`?</b></summary>

`useMemo` memoizes the **result** of a function call. `useCallback` memoizes the **function itself**. `useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`.
</details>

<details>
<summary><b>9. What is prop drilling and how do you avoid it?</b></summary>

Passing props through many intermediate components that don't use them. Avoid it with Context API, component composition (`children`), or a state management library.
</details>

<details>
<summary><b>10. Controlled vs uncontrolled components?</b></summary>

Controlled: the input value is driven by React state (`value` + `onChange`). Uncontrolled: the DOM holds the value and you read it via `ref` or `FormData`. Controlled gives validation and dynamic behavior; uncontrolled is simpler for basic forms.
</details>

<details>
<summary><b>11. What is reconciliation?</b></summary>

React's algorithm for comparing the previous and new element trees. Elements of different types are replaced; same-type elements are updated in place; lists are matched by `key`. It's O(n) because React makes heuristic assumptions.
</details>

<details>
<summary><b>12. What are error boundaries and what do they not catch?</b></summary>

Components that catch errors in their subtree during rendering, lifecycle methods, and constructors, showing a fallback UI. They do not catch errors in event handlers, async code, SSR, or the boundary itself.
</details>

<details>
<summary><b>13. What is React.memo?</b></summary>

A HOC that memoizes a component and skips re-rendering when its props are shallowly equal. Useful for pure components that re-render often with the same props; pair with `useCallback`/`useMemo` for function/object props.
</details>

<details>
<summary><b>14. What is the difference between `useState` and `useReducer`?</b></summary>

`useState` manages a single value with simple updates. `useReducer` manages complex state with a reducer function and dispatched actions — better when multiple fields change together or transitions have business logic.
</details>

<details>
<summary><b>15. What is `useRef` used for?</b></summary>

Two things: accessing DOM nodes directly (focus, scroll, media playback) and storing mutable values that persist across renders without causing re-renders (timers, previous values, instance-like variables).
</details>

<details>
<summary><b>16. What is `useTransition`?</b></summary>

A hook that marks a state update as non-urgent so React can keep the UI responsive (e.g. typing in a search box) while rendering a heavy result list in the background. It returns `[isPending, startTransition]`.
</details>

<details>
<summary><b>17. How do you handle async data fetching in React?</b></summary>

In modern apps: a data library like TanStack Query or SWR (caching, retries, deduplication), or a framework loader (Next.js/React Router). With plain React: `useEffect` + `AbortController` + loading/error state, or a custom `useFetch` hook.
</details>

<details>
<summary><b>18. What causes unnecessary re-renders and how do you prevent them?</b></summary>

State changes high in the tree, new object/function props, context value changes, and missing keys. Prevent with local state, component splitting, `React.memo`, `useMemo`/`useCallback`, stable context values, and proper keys.
</details>

<details>
<summary><b>19. What is the difference between client-side and server-side rendering?</b></summary>

CSR renders in the browser after downloading JS (slower first paint, great interactivity). SSR renders HTML on the server per request (faster first paint, better SEO). SSG pre-renders at build time. React itself is a library; Next.js/Remix add these rendering modes.
</details>

<details>
<summary><b>20. What is StrictMode?</b></summary>

A development-only wrapper that double-invokes renders, effects, and some functions to surface side-effect bugs and deprecated APIs. It has no effect in production.
</details>

### 5.18 React Router & protected routes ✅

```bash
pnpm add react-router-dom
```

```tsx
// src/main.tsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  {
    element: <ProtectedRoute />,          // layout route with <Outlet />
    children: [
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/tasks/:id", element: <TaskDetail /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
```

```tsx
// src/routes/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/AuthContext";

export function ProtectedRoute() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <FullPageSpinner />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
```

```tsx
// Reading params, query, and navigating
const { id } = useParams();
const [searchParams, setSearchParams] = useSearchParams();
const page = Number(searchParams.get("page") ?? 1);
const navigate = useNavigate();
navigate(`/tasks/${id}`, { replace: true });
```

> ⚠️ Client-side route protection is **UX only**. The server must authorize every request — a user can call your API directly.

### 5.19 Redux Toolkit (RTK) ✅

Redux is a predictable state container: one store, state changes only through **actions** handled by **reducers**. Redux Toolkit is the modern, official way to write it.

```bash
pnpm add @reduxjs/toolkit react-redux
```

```ts
// src/store/counterSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type CounterState = { value: number };

const initialState: CounterState = { value: 0 };

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => { state.value += 1; },          // Immer allows "mutation"
    decrement: (state) => { state.value -= 1; },
    incrementBy: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementBy } = counterSlice.actions;
export default counterSlice.reducer;
```

```ts
// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import { api } from "./api";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

```ts
// src/store/hooks.ts — typed hooks
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./index";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

```tsx
// main.tsx
<Provider store={store}>
  <App />
</Provider>

// Component
const count = useAppSelector((state) => state.counter.value);
const dispatch = useAppDispatch();
<button onClick={() => dispatch(incrementBy(5))}>+5</button>
```

**When to use Redux:** large apps with complex shared state, many components needing the same data, strong devtools/time-travel needs. **When not to:** local UI state, server data (use RTK Query / TanStack Query), simple apps (Context is enough).

### 5.20 RTK Query ✅

RTK Query is a data-fetching and caching layer built into Redux Toolkit. It generates hooks for you.

```ts
// src/store/api.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Task } from "@/features/tasks/types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include", // send httpOnly auth cookies
  }),
  tagTypes: ["Task"],
  endpoints: (builder) => ({
    getTasks: builder.query<Task[], void>({
      query: () => "/tasks",
      providesTags: ["Task"],
    }),
    getTask: builder.query<Task, string>({
      query: (id) => `/tasks/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Task", id }],
    }),
    createTask: builder.mutation<Task, Partial<Task>>({
      query: (body) => ({ url: "/tasks", method: "POST", body }),
      invalidatesTags: ["Task"],
    }),
    updateTask: builder.mutation<Task, { id: string; body: Partial<Task> }>({
      query: ({ id, body }) => ({ url: `/tasks/${id}`, method: "PATCH", body }),
      invalidatesTags: (_r, _e, { id }) => [{ type: "Task", id }, "Task"],
    }),
    deleteTask: builder.mutation<void, string>({
      query: (id) => ({ url: `/tasks/${id}`, method: "DELETE" }),
      invalidatesTags: ["Task"],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = api;
```

```tsx
function TaskList() {
  const { data: tasks = [], isLoading, isError, refetch } = useGetTasksQuery();
  const [createTask, { isLoading: isCreating }] = useCreateTaskMutation();

  if (isLoading) return <Spinner />;
  if (isError) return <button onClick={refetch}>Retry</button>;

  return (
    <>
      <button disabled={isCreating} onClick={() => createTask({ title: "New task" })}>
        Add task
      </button>
      <ul>{tasks.map((t) => <li key={t.id}>{t.title}</li>)}</ul>
    </>
  );
}
```

**Tags** power automatic cache invalidation: a mutation that invalidates `"Task"` makes every `getTasks` query refetch.

### 5.21 API integration with Axios ✅

```ts
// src/lib/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  withCredentials: true, // send httpOnly cookies
  timeout: 10_000,
});

// Attach access token if you use header-based auth
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Normalize errors + refresh expired access tokens once
let refreshing: Promise<void> | null = null;

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      refreshing ??= api.post("/auth/refresh").then(() => undefined).finally(() => { refreshing = null; });
      try {
        await refreshing;
        return api(original);
      } catch {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);
```

> Prefer **httpOnly cookies** for tokens (immune to XSS). If you must use headers, keep access tokens in memory and refresh tokens in httpOnly cookies.

### 5.22 React Hook Form + Zod ✅

```bash
pnpm add react-hook-form zod @hookform/resolvers
```

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "At least 8 characters"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await api.post("/auth/register", values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <input {...register("name")} aria-invalid={!!errors.name} />
      {errors.name && <p role="alert">{errors.name.message}</p>}

      <input type="email" {...register("email")} aria-invalid={!!errors.email} />
      {errors.email && <p role="alert">{errors.email.message}</p>}

      <input type="password" {...register("password")} />
      {errors.password && <p role="alert">{errors.password.message}</p>}

      <input type="password" {...register("confirm")} />
      {errors.confirm && <p role="alert">{errors.confirm.message}</p>}

      <button disabled={isSubmitting}>{isSubmitting ? "Creating..." : "Register"}</button>
    </form>
  );
}
```

**Why:** RHF uses uncontrolled inputs (fewer re-renders), Zod gives one schema you can **share with the backend** for identical validation rules.

### 5.23 TypeScript with React ✅

```tsx
// Props
type CardProps = { title: string; children: React.ReactNode; onClick?: () => void };

// State
const [user, setUser] = useState<User | null>(null);
const [items, setItems] = useState<Task[]>([]);

// Events
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value);
const onSubmit = (e: React.FormEvent<HTMLFormElement>) => e.preventDefault();
const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {};

// Refs
const inputRef = useRef<HTMLInputElement>(null);

// Generic components
type ListProps<T> = { items: T[]; renderItem: (item: T) => React.ReactNode };
function List<T>({ items, renderItem }: ListProps<T>) {
  return <ul>{items.map((item, i) => <li key={i}>{renderItem(item)}</li>)}</ul>;
}

// Discriminated unions for state
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };
```

### 5.24 Testing with Vitest + React Testing Library ✅

```bash
pnpm add -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

```ts
// vite.config.ts
/// <reference types="vitest/config" />
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    globals: true,
  },
});
```

```ts
// src/test/setup.ts
import "@testing-library/jest-dom/vitest";
```

```tsx
// src/components/Counter.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Counter";

test("increments when clicked", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /increment/i }));
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});
```

**Query priority:** `getByRole` → `getByLabelText` → `getByPlaceholderText` → `getByText` → `getByTestId` (last resort). Test **behavior the user sees**, not implementation details.

### 🧠 React Ecosystem Interview Questions

<details>
<summary><b>1. When would you choose Redux Toolkit over Context?</b></summary>

When state is shared across many distant components, updated frequently, or needs middleware, devtools, and time-travel debugging. Context is fine for low-frequency values like theme or the current user, but every consumer re-renders on any context change.
</details>

<details>
<summary><b>2. What problem does RTK Query solve?</b></summary>

It removes manual data-fetching boilerplate: caching, deduplication, loading/error states, refetching on focus, polling, optimistic updates, and cache invalidation via tags — all through auto-generated hooks.
</details>

<details>
<summary><b>3. How do you protect routes in React?</b></summary>

Wrap protected routes in a component that checks auth state and renders `<Navigate to="/login" />` when unauthenticated, or `<Outlet />` when allowed. Always enforce authorization on the server too.
</details>

<details>
<summary><b>4. Why use React Hook Form instead of controlled inputs?</b></summary>

RHF uses uncontrolled inputs and subscriptions, so typing doesn't re-render the whole form. It also has built-in validation, error handling, and integrates with Zod for schema validation.
</details>

<details>
<summary><b>5. How do you share validation between frontend and backend?</b></summary>

Define a Zod schema in a shared package (or duplicate it) and use it with `zodResolver` on the client and `schema.parse()` in an Express validation middleware on the server. The server remains the source of truth.
</details>

---

## 6. 60 React Practical Challenges

> Work through these in order. For each: read the problem, build it without looking at hints, then compare with the reference solution in §6.1.

### Beginner (1–20)

| # | Challenge | Key concepts |
| --- | --- | --- |
| 1 | **Counter** — increment, decrement, reset, step input | `useState`, events |
| 2 | **Toggle theme** — light/dark switch persisted in storage | state, `useEffect`, CSS vars |
| 3 | **Profile card** — avatar, name, role, follow button | props, conditional rendering |
| 4 | **Temperature converter** — °C ↔ °F live | controlled inputs, derived state |
| 5 | **Character counter** — live count + max warning | controlled input |
| 6 | **Todo list** — add, toggle, delete, filter all/active/done | arrays in state, keys |
| 7 | **Search filter** — filter a list by name | `filter`, controlled input |
| 8 | **Accordion** — one or many panels open | state, conditional rendering |
| 9 | **Tabs** — switch content panels | state, `aria-selected` |
| 10 | **Modal** — open/close, Esc, backdrop click, focus | portals, effects, a11y |
| 11 | **Dropdown menu** — click outside to close | refs, event listeners |
| 12 | **Star rating** — hover preview + click to set | state, hover events |
| 13 | **Color picker** — swatches update preview | state, inline styles |
| 14 | **Stopwatch** — start, pause, reset, laps | `useRef`, `setInterval` cleanup |
| 15 | **Countdown timer** — input minutes, start/pause | effects, cleanup |
| 16 | **BMI calculator** — height/weight → category | derived values |
| 17 | **Shopping list** — add items with quantity, total price | arrays, `reduce` |
| 18 | **Quote generator** — random quote from array | state, random |
| 19 | **Progress bar** — animated width from input | state, CSS transition |
| 20 | **Image carousel** — prev/next, dots, auto-play | state, effects |

### Intermediate (21–42)

| # | Challenge | Key concepts |
| --- | --- | --- |
| 21 | **Form validation** — name, email, password with inline errors | controlled forms, validation |
| 22 | **Multi-step form** — 3 steps with progress + back/next | state machine, validation per step |
| 23 | **Password strength checker** — rules checklist + meter | derived state, regex |
| 24 | **Debounced search** — call API only after typing stops | custom hook, cleanup |
| 25 | **Pagination** — page buttons, prev/next, page size | derived slices |
| 26 | **Infinite scroll** — load more on intersection | `IntersectionObserver`, refs |
| 27 | **Sortable table** — click headers to sort asc/desc | `useMemo`, sort comparators |
| 28 | **Filterable data table** — search + status filter + sort | composition of derived state |
| 29 | **Image gallery** — grid + lightbox with keyboard nav | state, portals, a11y |
| 30 | **Shopping cart** — add/remove, quantity, totals, persist | `useReducer`, context |
| 31 | **Weather app** — fetch by city, loading/error states | `useEffect`, fetch, abort |
| 32 | **Custom hooks** — `useFetch`, `useDebounce`, `useLocalStorage` | hook extraction |
| 33 | **File upload** — preview image, progress, validation | `FileReader`, `FormData` |
| 34 | **Drag-and-drop list** — reorder items | pointer events or dnd-kit |
| 35 | **Kanban board** — columns, add/move cards | `useReducer`, drag-and-drop |
| 36 | **Quiz app** — questions, score, review answers | state machine |
| 37 | **Expense tracker** — add, categorize, filter, chart totals | `reduce`, derived data |
| 38 | **Notes app** — create, edit, delete, search, autosave | CRUD, debounce |
| 39 | **Calendar** — month grid, navigate months, select date | date math |
| 40 | **Autocomplete** — suggestions, keyboard navigation | refs, a11y combobox |
| 41 | **Toast notifications** — queue, auto-dismiss, variants | context, timers |
| 42 | **Theme switcher** — system/light/dark with context | context, `matchMedia` |

### Advanced (43–60)

| # | Challenge | Key concepts |
| --- | --- | --- |
| 43 | **Authentication UI** — login/register/logout with protected routes | router, context, forms |
| 44 | **Admin dashboard** — stats cards, charts, recent activity | layout, data viz |
| 45 | **E-commerce app** — catalog, product page, cart, checkout | routing, context, API |
| 46 | **Real-time chat** — rooms, messages, typing indicator | Socket.IO, effects |
| 47 | **Virtualized list** — render 10,000 rows smoothly | `@tanstack/react-virtual` |
| 48 | **Optimistic updates** — instant UI, rollback on error | mutations, cache |
| 49 | **Undo/redo** — history stack for an editor | `useReducer`, past/present/future |
| 50 | **Rich text editor** — bold/italic/lists with markdown preview | contenteditable or library |
| 51 | **Multi-language app** — i18n with locale switch | context, dictionaries |
| 52 | **Accessible combobox** — full ARIA pattern | a11y, keyboard |
| 53 | **Error boundary + retry** — graceful crash recovery | class component |
| 54 | **Code-split routes** — lazy pages with Suspense skeletons | `lazy`, `Suspense` |
| 55 | **Offline-first notes** — service worker + sync queue | PWA, IndexedDB |
| 56 | **Data table with server pagination** — query params in URL | router, RTK Query |
| 57 | **Form builder** — dynamic fields from JSON schema | dynamic forms |
| 58 | **Analytics dashboard** — filters, date range, charts | derived state, charts |
| 59 | **Collaborative whiteboard** — canvas drawing synced | sockets, canvas |
| 60 | **Full-stack SaaS starter** — auth, billing, dashboard | everything |

### 6.1 Reference solution — Challenge #6: Todo List

**Problem:** Build a todo app where users can add tasks, mark them complete, delete them, and filter by status. Tasks persist in `localStorage`.

**Requirements:** input + Add button (disabled when empty) · Enter key adds · toggle via checkbox · delete button per item · filter tabs (All / Active / Completed) · remaining count · empty state message.

**Concepts:** `useState`, controlled input, array updates with `map`/`filter`, derived state, `localStorage` sync.

```tsx
import { useEffect, useMemo, useState } from "react";

type Todo = { id: string; text: string; done: boolean };
type Filter = "all" | "active" | "completed";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("todos") ?? "[]") as Todo[];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [{ id: crypto.randomUUID(), text: trimmed, done: false }, ...prev]);
    setText("");
  };

  const toggleTodo = (id: string) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const removeTodo = (id: string) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const visible = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "completed") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-semibold">Todos</h1>

      <form
        className="mb-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          addTodo();
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New todo"
          className="flex-1 rounded border px-3 py-2"
        />
        <button type="submit" disabled={!text.trim()} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">
          Add
        </button>
      </form>

      <div role="tablist" className="mb-3 flex gap-2">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded px-3 py-1 text-sm ${filter === f ? "bg-gray-900 text-white" : "bg-gray-100"}`}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="py-8 text-center text-gray-500">Nothing here yet.</p>
      ) : (
        <ul className="space-y-2">
          {visible.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 rounded border p-3">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                aria-label={`Mark "${todo.text}" as ${todo.done ? "incomplete" : "complete"}`}
              />
              <span className={todo.done ? "flex-1 text-gray-400 line-through" : "flex-1"}>
                {todo.text}
              </span>
              <button
                onClick={() => removeTodo(todo.id)}
                aria-label={`Delete "${todo.text}"`}
                className="text-sm text-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-sm text-gray-500">{remaining} item(s) left</p>
    </main>
  );
}
```

**Test cases to verify:**
1. Adding an empty or whitespace-only task does nothing.
2. Pressing Enter in the input adds the task.
3. Toggling a task moves it out of "Active" and into "Completed".
4. Deleting the last task shows the empty state.
5. Reloading the page keeps all tasks.
6. The remaining count updates on every add/toggle/delete.

**Interview follow-ups:** How would you persist to a backend? (POST/PATCH/DELETE + optimistic update.) How would you avoid re-rendering the whole list on toggle? (`memo` on `TodoItem` + `useCallback`.) How would you support undo? (keep previous state in a history stack.)

### 6.2 Reference solution — Challenge #24: Debounced Search

```tsx
import { useEffect, useState } from "react";

function useDebounce<T>(value: T, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

export function UserSearch() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setUsers([]);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    fetch(`/api/users?q=${encodeURIComponent(debouncedQuery)}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setUsers)
      .catch((e) => { if (e.name !== "AbortError") console.error(e); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
        aria-label="Search users"
      />
      {loading && <p>Searching...</p>}
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**Test cases:** typing quickly fires only one request · clearing the input clears results · an in-flight request is aborted when the query changes · loading indicator appears only during the request.

### 6.3 Reference solution — Challenge #30: Shopping Cart with `useReducer` + Context

```tsx
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";

type Product = { id: string; name: string; price: number };
type CartItem = Product & { quantity: number };

type State = { items: CartItem[] };
type Action =
  | { type: "add"; product: Product }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; quantity: number }
  | { type: "clear" };

function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((i) => i.id === action.product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case "remove":
      return { items: state.items.filter((i) => i.id !== action.id) };
    case "setQty":
      return {
        items: state.items
          .map((i) => (i.id === action.id ? { ...i, quantity: Math.max(1, action.quantity) } : i))
          .filter((i) => i.quantity > 0),
      };
    case "clear":
      return { items: [] };
  }
}

const CartContext = createContext<{
  items: CartItem[];
  total: number;
  count: number;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const value = useMemo(
    () => ({
      items: state.items,
      total: state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      count: state.items.reduce((sum, i) => sum + i.quantity, 0),
      dispatch,
    }),
    [state.items]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
```

**Test cases:** adding the same product twice increments quantity · `setQty` with 0 removes the item · total = Σ price × quantity · `clear` empties the cart.

### 6.4 Reference solution — Challenge #27: Sortable Table

```tsx
import { useMemo, useState } from "react";

type User = { id: number; name: string; email: string; age: number };
type SortKey = keyof User;

export function UserTable({ users }: { users: User[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [direction, setDirection] = useState<"asc" | "desc">("asc");

  const sorted = useMemo(() => {
    const copy = [...users];
    copy.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === "number" && typeof bv === "number"
        ? av - bv
        : String(av).localeCompare(String(bv));
      return direction === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [users, sortKey, direction]);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setDirection((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setDirection("asc");
    }
  };

  const columns: { key: SortKey; label: string }[] = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "age", label: "Age" },
  ];

  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key} scope="col" aria-sort={sortKey === col.key ? (direction === "asc" ? "ascending" : "descending") : "none"}>
              <button onClick={() => toggleSort(col.key)}>
                {col.label} {sortKey === col.key ? (direction === "asc" ? "▲" : "▼") : ""}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((u) => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

**Test cases:** clicking a header sorts ascending · clicking again sorts descending · sorting by age uses numeric comparison (2 < 10) · original array is not mutated.

### 🛠 React Section Assignment

Pick **three** challenges from each difficulty level (9 total). For each: build it, write at least 3 tests with Vitest + RTL, and push to GitHub with a short README explaining the approach and one trade-off you made.

---

## 7. Node.js (Basic → Advanced)

### 7.1 What Node.js is & its architecture ✅

Node.js is a **JavaScript runtime** built on Chrome's **V8 engine** that runs JavaScript outside the browser. It is **single-threaded, non-blocking, and event-driven** — ideal for I/O-heavy work (APIs, real-time apps, streaming).

```
┌──────────────────────────────────────────────┐
│                Your JS code                  │
├──────────────────────────────────────────────┤
│  V8 (parses & executes JS, JIT compilation)  │
├──────────────────────────────────────────────┤
│  Node.js bindings (C++ APIs)                 │
├──────────────────────────────────────────────┤
│  libuv (event loop, thread pool, I/O)        │
├──────────────────────────────────────────────┤
│  OS: file system, network, crypto, DNS       │
└──────────────────────────────────────────────┘
```

- **V8** compiles JS to machine code with JIT.
- **libuv** provides the event loop and a **thread pool** (default 4 threads) for expensive operations like `fs`, `crypto`, and DNS lookups.
- **Non-blocking I/O:** instead of waiting, Node registers a callback and continues executing other code.

### 7.2 Event loop in Node.js 🧠✅

The Node event loop has **phases**, each with its own callback queue:

```
   ┌───────────────────────────┐
┌─▶│ timers                    │  setTimeout, setInterval
│  ├───────────────────────────┤
│  │ pending callbacks         │  deferred I/O callbacks
│  ├───────────────────────────┤
│  │ idle, prepare             │  internal
│  ├───────────────────────────┤
│  │ poll                      │  retrieve new I/O events
│  ├───────────────────────────┤
│  │ check                     │  setImmediate
│  ├───────────────────────────┤
│  │ close callbacks           │  socket.on("close")
└──┴───────────────────────────┘
   Between every phase: process.nextTick queue, then microtask (Promise) queue
```

```js
console.log("start");
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("end");
// start, end, nextTick, promise, timeout/immediate (order of last two can vary outside I/O)
```

- `process.nextTick` runs **before** promises and before the next phase.
- `setImmediate` runs in the **check** phase; `setTimeout(0)` runs in the **timers** phase.
- **Never block the event loop** — a synchronous CPU-heavy task freezes every request.

### 7.3 Modules: CommonJS & ES Modules ✅

```js
// CommonJS — math.cjs
const add = (a, b) => a + b;
module.exports = { add };

// app.cjs
const { add } = require("./math.cjs");
console.log(__dirname, __filename);
```

```js
// ES Modules — package.json: { "type": "module" }
// math.js
export const add = (a, b) => a + b;
export default add;

// app.js
import add, { add as addFn } from "./math.js";
import { readFile } from "node:fs/promises";
console.log(import.meta.dirname);
```

**Module caching:** a module is executed once and cached; `require` returns the same exports object.

### 7.4 NPM & `package.json` ✅

```bash
npm init -y
npm install express mongoose          # dependencies
npm install -D nodemon typescript     # devDependencies
npm install -g pnpm                   # global
npm uninstall express
npm update
npm audit fix
npx create-vite@latest                # run a package binary without installing
```

```json
{
  "name": "server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "nodemon --exec tsx src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "vitest run"
  },
  "dependencies": { "express": "^5.1.0", "mongoose": "^8.0.0" },
  "devDependencies": { "nodemon": "^3.1.0", "tsx": "^4.19.0", "typescript": "^5.7.0" }
}
```

- `^1.2.3` → compatible with `1.x.x`; `~1.2.3` → `1.2.x`; `1.2.3` → exact.
- `package-lock.json` / `pnpm-lock.yaml` locks the full dependency tree — **always commit it**.
- `node_modules` is never committed.

### 7.5 Built-in modules ✅

```js
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { EventEmitter } from "node:events";
import { createReadStream, createWriteStream } from "node:fs";
import { Buffer } from "node:buffer";
import http from "node:http";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
```

#### File system

```js
// Sync (blocks — only for startup scripts)
const data = fs.readFileSync("config.json", "utf8");

// Async with promises (preferred)
const text = await fsp.readFile("notes.txt", "utf8");
await fsp.writeFile("notes.txt", "Hello", "utf8");
await fsp.appendFile("log.txt", "line\n");
await fsp.mkdir("uploads", { recursive: true });
const files = await fsp.readdir("uploads");
const stats = await fsp.stat("notes.txt"); // stats.size, stats.isDirectory()
await fsp.rename("a.txt", "b.txt");
await fsp.rm("old.txt", { force: true });
```

#### Path

```js
path.join("src", "models", "user.js");        // "src/models/user.js"
path.resolve("src", "index.js");              // absolute path
path.basename("/a/b/file.txt");               // "file.txt"
path.extname("file.txt");                     // ".txt"
path.dirname("/a/b/file.txt");                // "/a/b"
path.parse("/a/b/file.txt");                  // { root, dir, base, ext, name }
```

#### OS

```js
os.platform();      // "linux"
os.cpus().length;   // number of logical cores
os.totalmem();      // bytes
os.freemem();
os.homedir();
os.tmpdir();
```

#### Events

```js
class Logger extends EventEmitter {
  log(message) {
    this.emit("message", { message, at: new Date() });
  }
}

const logger = new Logger();
logger.on("message", (payload) => console.log(payload.message));
logger.log("Server started");
```

#### Streams

Streams process data **chunk by chunk** instead of loading everything into memory.

```js
// Readable → Writable (copy a large file with constant memory)
import { pipeline } from "node:stream/promises";
await pipeline(
  createReadStream("big-video.mp4"),
  createWriteStream("copy.mp4")
);

// Transform stream
import { Transform } from "node:stream";
const upper = new Transform({
  transform(chunk, _enc, cb) {
    cb(null, chunk.toString().toUpperCase());
  },
});
createReadStream("in.txt").pipe(upper).pipe(createWriteStream("out.txt"));
```

Four types: **Readable**, **Writable**, **Duplex**, **Transform**. Use streams for files, HTTP uploads/downloads, and large datasets.

#### Buffers

```js
const buf = Buffer.from("hello", "utf8");
buf.toString("hex");          // "68656c6c6f"
buf.length;                   // 5
Buffer.alloc(10);             // zero-filled
Buffer.concat([Buffer.from("a"), Buffer.from("b")]).toString(); // "ab"
```

#### HTTP module (raw)

```js
import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }
  res.writeHead(404).end("Not found");
});

server.listen(5000, () => console.log("http://localhost:5000"));
```

Express is built on top of this module — you rarely use it directly in apps.

#### Crypto

```js
import crypto from "node:crypto";

const id = crypto.randomUUID();
const token = crypto.randomBytes(32).toString("hex");
const hash = crypto.createHash("sha256").update("data").digest("hex");
const key = crypto.scryptSync("password", "salt", 64); // for password hashing use bcrypt/argon2
```

### 7.6 Environment variables & `process` ✅

```js
process.env.NODE_ENV;        // "development" | "production" | "test"
process.env.PORT ?? 5000;
process.argv;                // CLI arguments
process.cwd();               // current working directory
process.exit(1);             // exit with error code
process.on("uncaughtException", (err) => { console.error(err); process.exit(1); });
process.on("unhandledRejection", (reason) => { console.error(reason); process.exit(1); });
```

```js
// Load .env in development (Node 20.6+ has built-in support)
import "dotenv/config"; // or: node --env-file=.env src/server.js
```

> ⚠️ Validate env vars at startup (with Zod) and fail fast if something is missing.

### 7.7 Error handling in Node ✅

```js
// 1) Async/await with try/catch
try {
  const user = await User.findById(id);
  if (!user) throw new AppError("User not found", 404);
} catch (err) {
  next(err); // in Express
}

// 2) Centralized error handler (Express) — see §8.9
// 3) Process-level safety nets (log, then exit — let the process manager restart)
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
  process.exit(1);
});
```

### 7.8 Async programming patterns ✅

```js
// Sequential (when order matters)
for (const id of ids) await process(id);

// Parallel (when independent)
const results = await Promise.all(ids.map(process));

// Bounded concurrency (don't open 10,000 connections at once)
async function mapLimit(items, limit, fn) {
  const results = [];
  let index = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const i = index++;
      results[i] = await fn(items[i]);
    }
  });
  await Promise.all(workers);
  return results;
}
```

### 7.9 Worker threads ✅

CPU-intensive work blocks the event loop. Offload it to a worker thread.

```js
// worker.js
import { parentPort, workerData } from "node:worker_threads";

function fib(n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }
parentPort.postMessage(fib(workerData.n));
```

```js
// main.js
import { Worker } from "node:worker_threads";

function runFib(n) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./worker.js", import.meta.url), { workerData: { n } });
    worker.on("message", resolve);
    worker.on("error", reject);
  });
}

const result = await runFib(40); // event loop stays free
```

### 7.10 Clustering ✅

Use all CPU cores by forking multiple processes that share the same port.

```js
import cluster from "node:cluster";
import os from "node:os";
import http from "node:http";

if (cluster.isPrimary) {
  for (let i = 0; i < os.cpus().length; i++) cluster.fork();
  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died — restarting`);
    cluster.fork();
  });
} else {
  http.createServer((req, res) => res.end(`Handled by ${process.pid}`)).listen(5000);
}
```

In production, **PM2** or **Docker + orchestrator** usually handles this for you.

### 7.11 Node.js security ✅

- **Never trust input** — validate with Zod/Joi at the boundary.
- **Use `helmet`** for security headers.
- **Rate limit** with `express-rate-limit` (and Redis for multi-instance).
- **CORS** — allow only your frontend origin.
- **Parameterized queries** — Mongoose handles this; never build queries from raw strings.
- **Hash passwords** with bcrypt/argon2; never store plaintext.
- **Keep dependencies updated** — `npm audit`, Dependabot.
- **Don't leak stack traces** in production responses.
- **Limit body size** — `express.json({ limit: "10kb" })`.
- **Use `httpOnly`, `secure`, `sameSite` cookies** for tokens.
- **Run as a non-root user** in Docker.

### 7.12 Performance optimization ✅

- **Never block the event loop** — offload CPU work to workers.
- **Use streams** for large files.
- **Cache** hot data in Redis.
- **Add database indexes** for every query pattern.
- **Use connection pooling** (Mongoose does this by default).
- **Compress responses** (`compression` middleware).
- **Avoid N+1 queries** — use `populate` or aggregation.
- **Profile** with `node --prof`, `clinic`, or `0x`.
- **Set `NODE_ENV=production`** — enables optimizations in Express and libraries.

### 🛠 Node.js Exercises

1. Build a CLI tool that reads a JSON file, filters records, and writes a CSV.
2. Create a custom `EventEmitter`-based task queue with concurrency limit 2.
3. Stream a 1 GB file through a transform that counts lines, without loading it into memory.
4. Write a worker-thread script that hashes 100,000 passwords and compare timing with the main thread.
5. Build a raw `http` server with routes `/health`, `/time`, and a 404 handler.

### 🧠 Node.js Interview Questions

<details>
<summary><b>1. Why is Node.js single-threaded and how does it handle concurrency?</b></summary>

JavaScript execution happens on one thread, but I/O is delegated to libuv (OS async APIs + a thread pool). While an I/O operation is pending, the event loop continues processing other callbacks, so thousands of connections can be handled concurrently without one thread per connection.
</details>

<details>
<summary><b>2. What is the difference between `process.nextTick` and `setImmediate`?</b></summary>

`process.nextTick` callbacks run immediately after the current operation, before the event loop continues to the next phase. `setImmediate` runs in the check phase of the next loop iteration. `nextTick` has priority and can starve I/O if used recursively.
</details>

<details>
<summary><b>3. What are streams and why use them?</b></summary>

Streams process data in chunks instead of buffering everything in memory. They reduce memory usage and time-to-first-byte for large files, video, and network data. Types: Readable, Writable, Duplex, Transform.
</details>

<details>
<summary><b>4. What is the difference between `require` and `import`?</b></summary>

`require` is CommonJS: synchronous, runtime, returns `module.exports`. `import` is ES Modules: static, asynchronous loading, supports tree-shaking and top-level await. Node supports both; ESM is the modern standard.
</details>

<details>
<summary><b>5. How do you handle CPU-intensive tasks in Node?</b></summary>

Offload them to `worker_threads` (same process, shared memory via SharedArrayBuffer), child processes, or a separate worker service/queue (BullMQ). Clustering helps with multiple cores but each request still blocks its own process.
</details>

<details>
<summary><b>6. What is clustering?</b></summary>

Forking multiple Node processes that share the same server port so all CPU cores are used. The primary process distributes incoming connections across workers and can restart crashed ones.
</details>

<details>
<summary><b>7. What is middleware in Node/Express?</b></summary>

Functions `(req, res, next)` that run in sequence during a request. Each can read/modify `req`/`res`, end the request, or call `next()` to pass control. Error middleware has four parameters `(err, req, res, next)`.
</details>

<details>
<summary><b>8. What is the difference between `fs.readFile` and `fs.createReadStream`?</b></summary>

`readFile` loads the entire file into memory before returning. `createReadStream` reads it in chunks, so memory usage stays constant regardless of file size.
</details>

<details>
<summary><b>9. How do you prevent blocking the event loop?</b></summary>

Avoid synchronous APIs (`readFileSync`, `execSync`) in request handlers, move CPU-heavy work to workers, use streams, paginate large queries, and monitor event loop lag.
</details>

<details>
<summary><b>10. What is `Buffer`?</b></summary>

A fixed-size chunk of raw binary data. Node uses Buffers for streams, file I/O, and network data. Convert with `Buffer.from(str, "utf8")` and `buf.toString("hex")`.
</details>

<details>
<summary><b>11. How do you manage environment variables securely?</b></summary>

Use `.env` files locally (never committed), `process.env` at runtime, validate at startup, and inject secrets through the platform (Docker secrets, AWS Secrets Manager, Vercel env vars) in production.
</details>

<details>
<summary><b>12. What causes `unhandledRejection` and how do you handle it?</b></summary>

A rejected promise with no `.catch()` or `try/catch`. Handle it by always awaiting inside try/catch, adding a global `process.on("unhandledRejection")` logger, and exiting so the process manager restarts a clean instance.
</details>

---

## 8. Express.js

Express is a minimal, unopinionated web framework for Node.js. It gives you routing, middleware, and request/response helpers on top of `node:http`.

### 8.1 Creating a server ✅

```ts
// src/app.ts
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import { taskRouter } from "./routes/task.routes.js";
import { errorHandler, notFound } from "./middleware/error.middleware.js";

export const app = express();

// Security & parsing middleware (order matters)
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (env.NODE_ENV !== "test") app.use(morgan("dev"));

// Rate limiting
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));

// Health check
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// Routes
app.use("/api/v1/tasks", taskRouter);

// 404 + error handler (always last)
app.use(notFound);
app.use(errorHandler);
```

```ts
// src/server.ts
import { app } from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";

async function start() {
  await connectDB(env.MONGO_URI);
  app.listen(env.PORT, () => console.log(`API on http://localhost:${env.PORT}`));
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
```

### 8.2 Routing ✅

```ts
import { Router } from "express";

const router = Router();

router.get("/", listTasks);          // GET    /api/v1/tasks
router.get("/:id", getTask);         // GET    /api/v1/tasks/:id
router.post("/", createTask);        // POST   /api/v1/tasks
router.patch("/:id", updateTask);    // PATCH  /api/v1/tasks/:id
router.delete("/:id", deleteTask);   // DELETE /api/v1/tasks/:id

// Nested resource
router.get("/:id/comments", listTaskComments);

// Route-level middleware
router.delete("/:id", requireAuth, requireRole("admin"), deleteTask);

export { router as taskRouter };
```

### 8.3 Middleware ✅

Middleware is a function `(req, res, next)` that runs in order. It can:

- modify `req`/`res` (attach `req.user`, set headers),
- end the request (`res.json(...)`),
- pass control (`next()`) or forward an error (`next(err)`).

```ts
// Custom request logger
export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
}

// Validate body with Zod
export const validate = (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
  const result = schema.safeParse({ body: req.body, params: req.params, query: req.query });
  if (!result.success) {
    return next(new AppError("Validation failed", 400, result.error.flatten().fieldErrors));
  }
  req.body = result.data.body;
  next();
};
```

### 8.4 Request & response objects ✅

```ts
// Request
req.params;      // { id: "64f..." }  route params
req.query;       // { page: "2", sort: "desc" }  query string (strings!)
req.body;        // parsed JSON body
req.headers;     // { authorization: "Bearer ..." }
req.cookies;     // parsed cookies (cookie-parser)
req.user;        // set by auth middleware
req.ip;          // client IP
req.method;      // "GET"
req.originalUrl; // "/api/v1/tasks?page=2"

// Response
res.status(201).json({ data: task });
res.sendStatus(204);
res.cookie("refreshToken", token, { httpOnly: true, secure: true, sameSite: "strict", maxAge: 7 * 24 * 3600 * 1000 });
res.clearCookie("refreshToken");
res.redirect("/login");
res.setHeader("X-Total-Count", "120");
```

### 8.5 Route params, query params, body ✅

```ts
// GET /api/v1/tasks/64f1a2b3?include=comments&page=2
router.get("/:id", async (req, res) => {
  const { id } = req.params;                 // "64f1a2b3"
  const { include, page = "1" } = req.query; // strings — convert explicitly
  const pageNumber = Math.max(1, Number(page) || 1);
  // ...
});

// POST /api/v1/tasks  { "title": "Learn Express", "priority": 2 }
router.post("/", async (req, res) => {
  const { title, priority } = req.body;
  // ...
});
```

> ⚠️ Query params are always strings. `Number("abc")` is `NaN` — validate with Zod (`z.coerce.number().int().min(1)`).

### 8.6 REST API design ✅

| Method | Path | Purpose | Success |
| --- | --- | --- | --- |
| GET | `/tasks` | list (with pagination/filter) | 200 |
| GET | `/tasks/:id` | get one | 200 / 404 |
| POST | `/tasks` | create | 201 + `Location` |
| PUT | `/tasks/:id` | full replace | 200 |
| PATCH | `/tasks/:id` | partial update | 200 |
| DELETE | `/tasks/:id` | remove | 204 |

**Principles:** nouns in URLs (not verbs) · plural resources · proper status codes · consistent response shape · filter/sort/paginate via query params · version the API (`/api/v1`).

```json
// Success
{ "success": true, "data": { "id": "64f...", "title": "Learn Express" } }

// List
{ "success": true, "data": [...], "meta": { "page": 1, "limit": 10, "total": 42, "pages": 5 } }

// Error
{ "success": false, "message": "Task not found", "errors": null }
```

### 8.7 Controllers & services ✅

```ts
// src/controllers/task.controller.ts
import type { Request, Response, NextFunction } from "express";
import * as taskService from "../services/task.service.js";

export async function listTasks(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await taskService.listTasks(req.query, req.user!.id);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}

export async function createTask(req: Request, res: Response, next: NextFunction) {
  try {
    const task = await taskService.createTask(req.body, req.user!.id);
    res.status(201).location(`/api/v1/tasks/${task.id}`).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}
```

```ts
// src/services/task.service.ts
import { Task } from "../models/task.model.js";
import { AppError } from "../utils/AppError.js";

export async function listTasks(query: Record<string, unknown>, userId: string) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const filter: Record<string, unknown> = { owner: userId };

  if (query.status) filter.status = query.status;
  if (query.search) filter.title = { $regex: String(query.search), $options: "i" };

  const sort = query.sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

  const [items, total] = await Promise.all([
    Task.find(filter).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Task.countDocuments(filter),
  ]);

  return { data: items, meta: { page, limit, total, pages: Math.ceil(total / limit) } };
}

export async function createTask(input: { title: string; description?: string }, userId: string) {
  return Task.create({ ...input, owner: userId });
}

export async function getTask(id: string, userId: string) {
  const task = await Task.findOne({ _id: id, owner: userId });
  if (!task) throw new AppError("Task not found", 404);
  return task;
}
```

**Why separate controllers and services?** Controllers handle HTTP (req/res). Services hold business logic and can be reused by cron jobs, sockets, or tests without Express.

### 8.8 Error-handling middleware ✅

```ts
// src/utils/AppError.ts
export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode = 500,
    public errors: unknown = null
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}
```

```ts
// src/middleware/error.middleware.ts
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { env } from "../config/env.js";

export function notFound(req: Request, _res: Response, next: NextFunction) {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  // Known operational error
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ success: false, message: err.message, errors: err.errors });
  }

  // Mongoose validation
  if (err instanceof Error && err.name === "ValidationError") {
    return res.status(400).json({ success: false, message: "Validation failed", errors: (err as any).errors });
  }

  // Duplicate key
  if (err instanceof Error && (err as any).code === 11000) {
    return res.status(409).json({ success: false, message: "Duplicate value", errors: (err as any).keyValue });
  }

  // Invalid ObjectId
  if (err instanceof Error && err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid resource id" });
  }

  console.error("[v0] Unhandled error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    ...(env.NODE_ENV === "development" && { stack: err instanceof Error ? err.stack : undefined }),
  });
}
```

> Express 5 automatically forwards rejected promises from `async` handlers to the error middleware. In Express 4, wrap handlers with `asyncHandler` or use `try/catch` + `next(err)`.

### 8.9 Authentication middleware ✅

```ts
// src/middleware/auth.middleware.ts
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { env } from "../config/env.js";

type AccessPayload = { sub: string; role: "user" | "admin" };

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : req.cookies?.accessToken;
  if (!token) return next(new AppError("Authentication required", 401));

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessPayload;
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
}

export const requireRole = (...roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(new AppError("Authentication required", 401));
    if (!roles.includes(req.user.role)) return next(new AppError("Forbidden", 403));
    next();
  };
```

```ts
// src/types/express.d.ts — extend Request
declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: "user" | "admin" };
    }
  }
}
export {};
```

### 8.10 File uploads with Multer ✅

```bash
pnpm add multer
```

```ts
import multer from "multer";
import path from "node:path";
import crypto from "node:crypto";
import { AppError } from "../utils/AppError.js";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

export const uploadImage = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED.has(file.mimetype)) return cb(new AppError("Only JPEG, PNG, WebP allowed", 400));
    cb(null, true);
  },
}).single("image");

// Route
router.post("/avatar", requireAuth, uploadImage, (req, res) => {
  if (!req.file) throw new AppError("No file uploaded", 400);
  res.json({ success: true, data: { url: `/uploads/${req.file.filename}` } });
});
```

> ⚠️ Never trust `file.originalname` or `file.mimetype` alone. Validate extension, MIME type, and size; store outside the web root or in S3/Blob storage; serve with `Content-Disposition` and a strict `Content-Type`.

### 8.11 CORS ✅

```ts
import cors from "cors";

app.use(
  cors({
    origin: ["http://localhost:5173", "https://your-app.vercel.app"],
    credentials: true, // required for cookies
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
```

CORS is a **browser** security mechanism. It does not protect your API from non-browser clients — use authentication and rate limiting for that.

### 8.12 Rate limiting ✅

```ts
import rateLimit from "express-rate-limit";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, try again later" },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10, // stricter for login/register
  skipSuccessfulRequests: true,
});

app.use("/api", apiLimiter);
app.use("/api/v1/auth/login", authLimiter);
```

For multiple server instances, use `rate-limit-redis` so counters are shared.

### 8.13 Helmet & security headers ✅

```ts
import helmet from "helmet";

app.use(helmet());
app.disable("x-powered-by");
```

Helmet sets `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`, `Referrer-Policy`, and a default CSP. Configure CSP explicitly for your frontend origins.

### 8.14 Cookies ✅

```ts
import cookieParser from "cookie-parser";
app.use(cookieParser());

// Set
res.cookie("refreshToken", refreshToken, {
  httpOnly: true,   // not readable by JS — protects against XSS
  secure: env.NODE_ENV === "production",
  sameSite: "strict", // or "lax" / "none" (none requires secure)
  path: "/api/v1/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

// Read
const token = req.cookies.refreshToken;

// Clear
res.clearCookie("refreshToken", { path: "/api/v1/auth" });
```

### 8.15 API versioning ✅

```ts
app.use("/api/v1", v1Router);
// later: app.use("/api/v2", v2Router);
```

URL versioning is the most common and explicit. Alternatives: header versioning (`Accept: application/vnd.api.v2+json`) or query param (`?version=2`). Never break v1 — add v2 and deprecate gradually.

### 8.16 Pagination, sorting & filtering ✅

```ts
// GET /api/v1/tasks?page=2&limit=10&sort=-createdAt&status=active&search=report
const page = Math.max(1, Number(req.query.page) || 1);
const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
const skip = (page - 1) * limit;

const filter: Record<string, unknown> = { owner: req.user!.id };
if (req.query.status) filter.status = req.query.status;
if (req.query.search) filter.title = { $regex: escapeRegex(String(req.query.search)), $options: "i" };

// sort=-createdAt → { createdAt: -1 }
const sortParam = String(req.query.sort ?? "-createdAt");
const sort = Object.fromEntries(
  sortParam.split(",").map((field) => {
    const desc = field.startsWith("-");
    return [desc ? field.slice(1) : field, desc ? -1 : 1];
  })
);

const [data, total] = await Promise.all([
  Task.find(filter).sort(sort).skip(skip).limit(limit).lean(),
  Task.countDocuments(filter),
]);

res.json({
  success: true,
  data,
  meta: { page, limit, total, pages: Math.ceil(total / limit), hasNext: page * limit < total },
});
```

> ⚠️ **Whitelist sortable fields** in production (`["createdAt", "title", "priority"]`) so users can't sort by arbitrary or sensitive fields. Escape regex input to prevent ReDoS.

### 8.17 MVC architecture ✅

```
Request → Route → Middleware (auth, validate) → Controller → Service → Model → MongoDB
                                                      ↓
                                              Response / Error middleware
```

| Layer | Responsibility | Knows about |
| --- | --- | --- |
| **Model** | data shape, validation, indexes | Mongoose |
| **Service** | business rules, orchestration | Models, other services |
| **Controller** | HTTP in/out, status codes | Services, Express |
| **Route** | URL → middleware → controller | Controllers |
| **Middleware** | cross-cutting concerns | Express |

### 8.18 API documentation with Swagger ✅

```bash
pnpm add swagger-ui-express swagger-jsdoc
```

```ts
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const spec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: { title: "Tasks API", version: "1.0.0", description: "MERN roadmap example API" },
    servers: [{ url: "/api/v1" }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.ts"],
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(spec));
```

```ts
/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: List tasks
 *     tags: [Tasks]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *     responses:
 *       200:
 *         description: Paginated list of tasks
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string, example: "Learn Express" }
 *     responses:
 *       201:
 *         description: Created
 */
```

### 🛠 Express Exercises

1. Build a complete CRUD API for `Book` with validation, pagination, and error handling.
2. Add a `requestId` middleware that attaches a UUID to every request and logs it.
3. Implement an API key middleware that checks `x-api-key` against hashed keys in the database.
4. Add a `/api/v1/tasks/export` endpoint that streams a CSV of all tasks.
5. Write a `cache(ttl)` middleware that caches GET responses in memory.

### 🧠 Express Interview Questions

<details>
<summary><b>1. What is middleware and how does the request flow work?</b></summary>

Middleware are functions `(req, res, next)` executed in registration order. Each can modify the request/response, end the request, or call `next()` to continue. Error middleware `(err, req, res, next)` is invoked when `next(err)` is called or a handler throws.
</details>

<details>
<summary><b>2. How do you handle errors in async route handlers?</b></summary>

In Express 5, rejected promises are forwarded to the error middleware automatically. In Express 4, wrap handlers in an `asyncHandler` that catches and calls `next(err)`, or use `try/catch` in every handler. Centralize response formatting in one error middleware.
</details>

<details>
<summary><b>3. What is the difference between `app.use` and `app.get`?</b></summary>

`app.use` mounts middleware for all HTTP methods and matches path prefixes. `app.get` registers a handler for GET requests on an exact route (or pattern).
</details>

<details>
<summary><b>4. How do you secure an Express API?</b></summary>

Helmet headers, CORS allowlist, rate limiting, input validation (Zod), parameterized queries, bcrypt password hashing, httpOnly cookies, JWT with short expiry, least-privilege authorization checks, body size limits, and no stack traces in production.
</details>

<details>
<summary><b>5. What is CORS and why does it happen?</b></summary>

Cross-Origin Resource Sharing is a browser policy that blocks requests from a different origin unless the server responds with `Access-Control-Allow-Origin` (and related headers). The `cors` middleware configures these headers; preflight `OPTIONS` requests are sent for non-simple requests.
</details>

<details>
<summary><b>6. How do you implement pagination?</b></summary>

Read `page` and `limit` from query params, compute `skip = (page - 1) * limit`, run `find().sort().skip().limit()` and `countDocuments()` in parallel, and return `meta` with `page`, `limit`, `total`, `pages`. For very large datasets use cursor-based pagination (`_id > lastId`).
</details>

<details>
<summary><b>7. What is the difference between PUT and PATCH?</b></summary>

PUT replaces the entire resource (missing fields are removed or reset). PATCH applies a partial update (only provided fields change). Use PATCH for most updates.
</details>

<details>
<summary><b>8. How do you upload files in Express?</b></summary>

Use `multer` with disk or memory storage, validate MIME type and size in `fileFilter`/`limits`, generate safe filenames, and store files outside the codebase (S3, Blob storage) for production. Never trust the client's filename.
</details>

<details>
<summary><b>9. What is the difference between authentication and authorization?</b></summary>

Authentication verifies **who** the user is (login, token). Authorization decides **what** they can do (roles, permissions, ownership checks). Auth middleware runs first; authorization checks run per route or per resource.
</details>

<details>
<summary><b>10. How do you version an API?</b></summary>

Most commonly with a URL prefix (`/api/v1`). Keep old versions working, add new versions for breaking changes, document deprecation timelines, and share logic in services so versions stay thin.
</details>

<details>
<summary><b>11. What is `next(err)` and how is it different from `throw`?</b></summary>

`next(err)` explicitly passes an error to the next error-handling middleware. `throw` inside a synchronous handler is caught by Express and treated the same way; inside async handlers it depends on the Express version (Express 5 handles it, Express 4 does not).
</details>

<details>
<summary><b>12. How do you structure a large Express app?</b></summary>

Feature-based modules: each feature has `routes`, `controller`, `service`, `model`, `validation`, and `tests`. Shared middleware, config, and utils live in their own folders. Keep controllers thin and services testable without HTTP.
</details>

---

## 9. MongoDB & Mongoose

### 9.1 Introduction to NoSQL & MongoDB ✅

MongoDB is a **document database**: data is stored as flexible JSON-like documents (internally **BSON** — Binary JSON) inside **collections**, instead of rows in tables.

| SQL | MongoDB |
| --- | --- |
| database | database |
| table | collection |
| row | document |
| column | field |
| primary key | `_id` (ObjectId) |
| JOIN | `$lookup` / embedding / `populate` |
| schema enforced by DB | schema enforced by app (Mongoose) |

**When MongoDB shines:** flexible/evolving schemas, hierarchical data, rapid iteration, high write throughput, horizontal scaling. **When relational is better:** heavy multi-table transactions, complex joins, strict integrity.

### 9.2 Documents, collections, BSON ✅

```js
// A document in the "users" collection
{
  _id: ObjectId("64f1a2b3c4d5e6f7a8b9c0d1"),
  name: "Ali Khan",
  email: "ali@example.com",
  roles: ["user"],
  profile: { bio: "Developer", avatar: null },
  createdAt: ISODate("2026-01-15T10:00:00Z")
}
```

- `_id` is unique per collection and indexed automatically. Default type is `ObjectId` (12 bytes: timestamp + machine + process + counter).
- Max document size: **16 MB**.
- Field names are case-sensitive; documents in the same collection can have different fields (but keep them consistent).

### 9.3 CRUD operations (mongosh) ✅

```js
use mern_app

// CREATE
db.users.insertOne({ name: "Ali", email: "ali@example.com", age: 25 });
db.users.insertMany([{ name: "Sara", age: 30 }, { name: "Omar", age: 22 }]);

// READ
db.users.find();                                  // all
db.users.find({ age: { $gte: 25 } });             // filter
db.users.findOne({ email: "ali@example.com" });   // one
db.users.find().sort({ age: -1 }).limit(10);      // sort + limit
db.users.find({}, { name: 1, email: 1, _id: 0 }); // projection

// UPDATE
db.users.updateOne({ name: "Ali" }, { $set: { age: 26 } });
db.users.updateMany({ age: { $lt: 18 } }, { $set: { isMinor: true } });
db.users.replaceOne({ name: "Ali" }, { name: "Ali", age: 27 });

// DELETE
db.users.deleteOne({ name: "Omar" });
db.users.deleteMany({ isMinor: true });
```

### 9.4 Query operators ✅

```js
// Comparison
{ age: { $gt: 18, $lte: 30 } }        // > 18 and <= 30
{ status: { $in: ["active", "pending"] } }
{ status: { $nin: ["banned"] } }
{ deletedAt: { $ne: null } }

// Logical
{ $or: [{ role: "admin" }, { permissions: "write" }] }
{ $and: [{ age: { $gte: 18 } }, { age: { $lte: 65 } }] }
{ $nor: [{ banned: true }, { deleted: true }] }
{ age: { $not: { $lt: 18 } } }

// Element
{ avatar: { $exists: true } }
{ age: { $type: "number" } }

// Array
{ tags: "mongodb" }                    // array contains value
{ tags: { $all: ["node", "react"] } }  // contains all
{ tags: { $size: 3 } }                 // exact length
{ scores: { $elemMatch: { $gte: 80, $lt: 90 } } } // same element matches both

// Regex
{ email: { $regex: /@gmail\.com$/, $options: "i" } }

// Nested
{ "profile.city": "Karachi" }
```

### 9.5 Update operators ✅

```js
{ $set: { name: "New" } }                 // set field
{ $unset: { tempField: "" } }             // remove field
{ $inc: { views: 1, likes: -1 } }         // increment/decrement
{ $push: { tags: "new" } }                // append to array
{ $push: { comments: { $each: [c1, c2], $position: 0 } } }
{ $addToSet: { tags: "unique" } }         // append only if not present
{ $pull: { tags: "old" } }                // remove matching items
{ $pop: { tags: 1 } }                     // remove last (-1 for first)
{ $rename: { oldName: "newName" } }
{ $min: { lowest: 5 } } / { $max: { highest: 5 } }
{ $mul: { price: 1.1 } }
{ $currentDate: { updatedAt: true } }
```

### 9.6 Aggregation pipeline ✅

Aggregation transforms documents through **stages** — like a data-processing pipeline.

```js
db.orders.aggregate([
  // 1. Filter
  { $match: { status: "paid", createdAt: { $gte: ISODate("2026-01-01") } } },

  // 2. Join with users
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user",
    },
  },
  { $unwind: "$user" },

  // 3. Group and compute
  {
    $group: {
      _id: "$user._id",
      name: { $first: "$user.name" },
      totalSpent: { $sum: "$total" },
      orderCount: { $sum: 1 },
      avgOrder: { $avg: "$total" },
    },
  },

  // 4. Add computed fields
  { $addFields: { tier: { $cond: [{ $gte: ["$totalSpent", 1000] }, "gold", "silver"] } } },

  // 5. Sort, project, limit
  { $sort: { totalSpent: -1 } },
  { $project: { _id: 0, name: 1, totalSpent: 1, orderCount: 1, avgOrder: { $round: ["$avgOrder", 2] }, tier: 1 } },
  { $limit: 10 },
]);
```

**Common stages:** `$match`, `$project`, `$group`, `$sort`, `$limit`, `$skip`, `$lookup`, `$unwind`, `$addFields`, `$set`, `$unset`, `$count`, `$facet`, `$bucket`, `$replaceRoot`, `$out`, `$merge`.

**Common accumulators:** `$sum`, `$avg`, `$min`, `$max`, `$first`, `$last`, `$push`, `$addToSet`, `$count`.

### 9.7 Indexing ✅

Without an index, MongoDB scans every document (**collection scan**). Indexes are B-tree structures that make queries fast.

```js
db.users.createIndex({ email: 1 }, { unique: true });        // single field
db.tasks.createIndex({ owner: 1, status: 1, createdAt: -1 }); // compound
db.tasks.createIndex({ title: "text", description: "text" }); // text index
db.tasks.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 }); // TTL
db.tasks.createIndex({ location: "2dsphere" });               // geospatial
db.tasks.createIndex({ owner: 1 }, { partialFilterExpression: { archived: false } }); // partial

db.tasks.find({ owner: id, status: "active" }).sort({ createdAt: -1 }).explain("executionStats");
// Look for: stage "IXSCAN" (good) vs "COLLSCAN" (bad), totalDocsExamined ≈ nReturned
```

**Rules:**
- Index every field you filter or sort on frequently.
- **Compound index order matters:** equality fields first, then range/sort fields. `{ owner: 1, status: 1, createdAt: -1 }` supports `owner + status + sort by createdAt`.
- The **prefix rule:** an index on `{ a, b, c }` supports queries on `a`, `a+b`, `a+b+c` — not `b` alone.
- Indexes speed up reads but slow down writes and use memory. Don't index everything.
- Use `explain()` to verify index usage.

### 9.8 Text search ✅

```js
db.products.createIndex({ name: "text", description: "text" }, { weights: { name: 10, description: 1 } });

db.products.find(
  { $text: { $search: "wireless keyboard" } },
  { score: { $meta: "textScore" }, name: 1 }
).sort({ score: { $meta: "textScore" } });
```

For advanced search (typos, fuzzy, facets) use **Atlas Search** (Lucene-based) or a dedicated engine like Algolia/Elasticsearch.

### 9.9 Transactions ✅

Multi-document ACID transactions require a **replica set** (Atlas provides one; local dev needs `mongod --replSet rs0`).

```js
const session = await mongoose.startSession();
try {
  await session.withTransaction(async () => {
    const from = await Account.findById(fromId).session(session);
    const to = await Account.findById(toId).session(session);
    if (from.balance < amount) throw new AppError("Insufficient funds", 400);

    from.balance -= amount;
    to.balance += amount;
    await from.save({ session });
    await to.save({ session });

    await Transfer.create([{ from: fromId, to: toId, amount }], { session });
  });
} finally {
  await session.endSession();
}
```

> Prefer **embedding** related data in one document so most operations are atomic without transactions.

### 9.10 Replication & sharding ✅

- **Replica set:** a primary + secondary nodes that replicate data. Provides high availability (automatic failover) and read scaling (read from secondaries). Transactions require it.
- **Sharding:** horizontal scaling by splitting data across shards by a **shard key**. Each shard is itself a replica set. Choose a shard key with high cardinality and even distribution (e.g. `{ tenantId: "hashed" }`).
- **Atlas** manages both for you.

### 9.11 Schema design: embedding vs referencing 🧠✅

| Embed (subdocuments) | Reference (separate collection + `ObjectId`) |
| --- | --- |
| Data read together | Data accessed independently |
| One-to-few / one-to-many bounded | One-to-many unbounded / many-to-many |
| Child doesn't exist without parent | Shared entities (users, products) |
| Atomic updates in one document | Large or frequently changing data |
| ✅ One query, fast reads | ✅ Avoids 16 MB limit, no duplication |

```js
// Embed: comments inside a post (bounded, always read with post)
{ _id: postId, title: "Hello", comments: [{ author: "Ali", text: "Nice!" }] }

// Reference: orders point to users and products
{ _id: orderId, userId: ObjectId("..."), items: [{ productId: ObjectId("..."), qty: 2, price: 25 }] }
```

**Patterns:** store a small denormalized copy (e.g. `authorName` on a post) for read speed; use `$lookup`/`populate` when you need the full related document; avoid unbounded arrays (use the **bucket pattern** or a separate collection).

### 9.12 Performance & Atlas / Compass ✅

- Use `explain("executionStats")` to find slow queries and missing indexes.
- Project only needed fields (`.select()` / `{ field: 1 }`).
- Use `.lean()` in Mongoose for read-only queries (plain objects, much faster).
- Paginate — never return unbounded result sets.
- Monitor slow queries in **Atlas** (Performance Advisor suggests indexes).
- **MongoDB Compass** — GUI to browse collections, run queries, build aggregation pipelines visually, and inspect indexes.

```js
// Connection with Mongoose
import mongoose from "mongoose";

export async function connectDB(uri: string) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected");
}
```

### 9.13 Mongoose schemas & models ✅

```ts
// src/models/task.model.ts
import { Schema, model, type InferSchemaType, type HydratedDocument } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, minlength: 2, maxlength: 120 },
    description: { type: String, default: "", maxlength: 2000 },
    status: { type: String, enum: ["todo", "in-progress", "done"], default: "todo", index: true },
    priority: { type: Number, min: 1, max: 5, default: 3 },
    dueDate: { type: Date },
    tags: [{ type: String, lowercase: true, trim: true }],
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    completedAt: { type: Date, default: null },
  },
  {
    timestamps: true,          // createdAt, updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound index for the most common query
taskSchema.index({ owner: 1, status: 1, createdAt: -1 });

export type Task = InferSchemaType<typeof taskSchema>;
export type TaskDoc = HydratedDocument<Task>;
export const TaskModel = model("Task", taskSchema);
```

### 9.14 Validation ✅

```ts
const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email"],
  },
  age: { type: Number, min: [13, "Must be at least 13"], max: 120 },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  password: { type: String, required: true, minlength: 8, select: false },
});

// Custom validator
userSchema.path("name").validate(function (v: string) {
  return v.split(" ").length <= 3;
}, "Name can have at most 3 words");
```

- Mongoose validation runs on `.save()` and `.validate()`, **not** on `updateOne` unless you pass `{ runValidators: true }`.
- Always validate the request body with Zod **before** it reaches Mongoose for clear 400 errors.

### 9.15 Middleware / hooks ✅

```ts
// Pre-save: hash password
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Pre-save: set completedAt when status becomes done
taskSchema.pre("save", function () {
  if (this.isModified("status")) {
    this.completedAt = this.status === "done" ? new Date() : null;
  }
});

// Post-save: log
userSchema.post("save", function (doc) {
  console.log(`User created: ${doc.email}`);
});

// Query middleware
taskSchema.pre(/^find/, function () {
  this.where({ archived: { $ne: true } }); // soft-delete filter
});
```

Types: `pre`/`post` for `save`, `validate`, `remove`, `find`, `findOne`, `findOneAndUpdate`, `updateOne`, `deleteOne`, `insertMany`.

### 9.16 Population ✅

```ts
// Schema: owner: { type: ObjectId, ref: "User" }

const tasks = await TaskModel.find({ owner: userId }).populate("owner", "name email avatar");
// task.owner → { _id, name, email, avatar }

// Nested populate
const posts = await PostModel.find().populate({ path: "comments.author", select: "name" });

// Virtual populate (reverse relation without storing ids on the parent)
userSchema.virtual("tasks", {
  ref: "Task",
  localField: "_id",
  foreignField: "owner",
});
const user = await UserModel.findById(id).populate("tasks");
```

> `populate` runs extra queries. For lists, use `.lean()` and select only needed fields, or use `$lookup` in aggregation for one round-trip.

### 9.17 Virtuals ✅

```ts
userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

taskSchema.virtual("isOverdue").get(function () {
  return !!this.dueDate && this.dueDate < new Date() && this.status !== "done";
});
```

Virtuals are computed properties — not stored in MongoDB. Enable them in JSON output with `toJSON: { virtuals: true }`.

### 9.18 Instance & static methods ✅

```ts
// Instance method — operates on one document
userSchema.methods.comparePassword = function (candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

// Static method — operates on the model
userSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() });
};

const user = await UserModel.findByEmail("ali@example.com");
const ok = await user.comparePassword("secret");
```

### 9.19 Aggregation in Mongoose ✅

```ts
const stats = await TaskModel.aggregate([
  { $match: { owner: new mongoose.Types.ObjectId(userId) } },
  { $group: { _id: "$status", count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]);
// [{ _id: "todo", count: 5 }, { _id: "done", count: 12 }]
```

### 9.20 Relationships ✅

- **One-to-one:** embed or reference with a unique `userId`.
- **One-to-many:** parent stores `children: [ObjectId]` or child stores `parent: ObjectId` (preferred for unbounded).
- **Many-to-many:** array of `ObjectId` on one or both sides, or a join collection for extra data.

### 🛠 MongoDB Exercises

1. Create a `products` collection with 50 documents and write queries for: price range, category `$in`, tag `$all`, and regex search.
2. Write an aggregation that returns the top 5 customers by total order value.
3. Add a compound index for `{ category: 1, price: -1 }` and verify with `explain()` that a query uses it.
4. Implement soft delete with a `deletedAt` field and a pre-find hook.
5. Build a Mongoose model with validation, a pre-save hook, a virtual, an instance method, and a static method.

### 🧠 MongoDB & Mongoose Interview Questions

<details>
<summary><b>1. Why use MongoDB over a relational database?</b></summary>

Flexible schema, document model that maps naturally to JSON/objects, horizontal scaling via sharding, and fast reads when related data is embedded. Relational databases are better for complex joins, strict integrity, and heavy multi-table transactions.
</details>

<details>
<summary><b>2. What is BSON?</b></summary>

Binary JSON — MongoDB's storage format. It supports types JSON doesn't: `ObjectId`, `Date`, `Decimal128`, `Binary`, `Int32/Int64`, regex, and timestamps. It's faster to parse and more compact than text JSON.
</details>

<details>
<summary><b>3. What is the difference between embedding and referencing?</b></summary>

Embedding stores related data inside the parent document (one query, atomic updates, good for one-to-few and data read together). Referencing stores an `ObjectId` to another collection (avoids duplication and the 16 MB limit, good for unbounded or shared data). Choose based on access patterns.
</details>

<details>
<summary><b>4. How do indexes work and what is a compound index?</b></summary>

Indexes are B-trees that let MongoDB find documents without scanning the whole collection. A compound index covers multiple fields; field order matters — equality fields first, then range/sort fields. Queries can use any prefix of the index.
</details>

<details>
<summary><b>5. What is the aggregation pipeline?</b></summary>

A sequence of stages (`$match`, `$group`, `$lookup`, `$sort`, `$project`, ...) that transform documents step by step, like a Unix pipe. It runs inside MongoDB and is much faster than processing data in application code.
</details>

<details>
<summary><b>6. What is `populate` in Mongoose?</b></summary>

A method that replaces an `ObjectId` field with the referenced document(s) from another collection. It runs additional queries under the hood. Use `select` to limit fields and `.lean()` for performance.
</details>

<details>
<summary><b>7. What are Mongoose middleware hooks?</b></summary>

Functions that run before (`pre`) or after (`post`) operations like `save`, `validate`, `findOneAndUpdate`, or `deleteOne`. Common uses: hashing passwords, setting timestamps, soft-delete filters, audit logs.
</details>

<details>
<summary><b>8. How do transactions work in MongoDB?</b></summary>

Multi-document ACID transactions use sessions (`session.withTransaction`) and require a replica set. They guarantee all-or-nothing writes across collections. Prefer embedding to avoid needing them.
</details>

<details>
<summary><b>9. What is replication and sharding?</b></summary>

Replication = multiple copies of data (primary + secondaries) for high availability and read scaling. Sharding = partitioning data across multiple servers by a shard key for horizontal write scaling. Atlas manages both.
</details>

<details>
<summary><b>10. What is the difference between `find` and `findOne`?</b></summary>

`find` returns a cursor (array of all matching documents); `findOne` returns the first matching document or `null`. `findOne` is slightly faster when you only need one.
</details>

<details>
<summary><b>11. What is `.lean()` in Mongoose and when should you use it?</b></summary>

It returns plain JavaScript objects instead of full Mongoose documents (no getters, virtuals, or save methods). It's significantly faster and uses less memory — ideal for read-only queries and API responses.
</details>

<details>
<summary><b>12. How do you prevent NoSQL injection?</b></summary>

Never pass `req.body` or `req.query` directly into queries. Validate and coerce types with Zod (e.g. `z.string()`), reject objects where strings are expected (`{ $gt: "" }` attacks), and use Mongoose's schema casting. `express-mongo-sanitize` strips `$` and `.` keys as an extra layer.
</details>

<details>
<summary><b>13. What is a TTL index?</b></summary>

A special single-field index on a `Date` field with `expireAfterSeconds` that automatically deletes documents after they expire. Used for sessions, OTP codes, and cache entries.
</details>

<details>
<summary><b>14. What is the difference between `updateOne` and `findOneAndUpdate`?</b></summary>

`updateOne` updates the first matching document and returns a result object (`matchedCount`, `modifiedCount`). `findOneAndUpdate` updates and returns the document (before or after the update, depending on `{ new: true }`).
</details>

<details>
<summary><b>15. How do you design a schema for a social media app?</b></summary>

Users collection (profile, followers as references), Posts collection (author ref, content, embedded counts, denormalized author name), Comments collection (post ref, author ref) or embedded if bounded, Likes as a separate collection or array of user ids. Index `{ author: 1, createdAt: -1 }` for feeds and `{ post: 1, createdAt: -1 }` for comments.
</details>

---

## 10. Authentication & Authorization

> **Authentication** = who are you? **Authorization** = what are you allowed to do?

### 10.1 Auth architecture (access + refresh tokens) ✅

```
┌──────────┐   POST /auth/login        ┌──────────────┐
│  Client  │ ────────────────────────▶ │   Express    │
│ (React)  │ ◀──────────────────────── │   + Mongo    │
└──────────┘   accessToken (15m, JSON)  └──────────────┘
               refreshToken (7d, httpOnly cookie)
     │
     │  GET /tasks  Authorization: Bearer <accessToken>
     ▼
  If 401 → POST /auth/refresh (cookie sent automatically) → new accessToken
```

| Token | Lifetime | Storage | Purpose |
| --- | --- | --- | --- |
| **Access token** | 15 min | memory (or httpOnly cookie) | authorize API calls |
| **Refresh token** | 7 days | **httpOnly, secure, sameSite cookie** + hashed in DB | get a new access token |

**Why two tokens?** Short-lived access tokens limit damage if stolen. Refresh tokens are long-lived but stored in httpOnly cookies (unreadable by JS) and can be revoked server-side.

### 10.2 User model ✅

```ts
// src/models/user.model.ts
import { Schema, model, type InferSchemaType } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String, select: false },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
    refreshTokenHash: { type: String, select: false },
    googleId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function (candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

export type User = InferSchemaType<typeof userSchema>;
export const UserModel = model("User", userSchema);
```

### 10.3 Password hashing with bcrypt ✅

```ts
import bcrypt from "bcryptjs";

const hash = await bcrypt.hash("myPassword123", 12); // 12 salt rounds (~250ms)
const isMatch = await bcrypt.compare("myPassword123", hash); // true
```

- bcrypt is **slow on purpose** — brute-forcing is expensive.
- Each hash includes a random salt, so the same password produces different hashes.
- Never use MD5/SHA-256 alone for passwords. Prefer **bcrypt** (12 rounds) or **argon2id**.
- Never log passwords or return the password field (`select: false`).

### 10.4 JWT authentication ✅

A JWT has three base64url parts: `header.payload.signature`.

```ts
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signAccessToken(userId: string, role: string) {
  return jwt.sign({ sub: userId, role }, env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
}

export function signRefreshToken(userId: string) {
  return jwt.sign({ sub: userId, type: "refresh" }, env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as { sub: string; role: string };
}
```

> ⚠️ JWTs are **signed, not encrypted** — anyone can decode the payload. Never put secrets in it. The signature only proves it wasn't tampered with.

### 10.5 Register & login controllers ✅

```ts
// src/controllers/auth.controller.ts
import crypto from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { UserModel } from "../models/user.model.js";
import { AppError } from "../utils/AppError.js";
import { signAccessToken, signRefreshToken } from "../utils/tokens.js";
import { env } from "../config/env.js";

const REFRESH_COOKIE = "refreshToken";
const refreshCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api/v1/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

async function issueTokens(res: Response, userId: string, role: string) {
  const accessToken = signAccessToken(userId, role);
  const refreshToken = signRefreshToken(userId);

  // Store a hash of the refresh token so it can be revoked
  const hash = crypto.createHash("sha256").update(refreshToken).digest("hex");
  await UserModel.findByIdAndUpdate(userId, { refreshTokenHash: hash });

  res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions);
  return accessToken;
}

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, email, password } = req.body;

    const exists = await UserModel.exists({ email });
    if (exists) throw new AppError("Email already registered", 409);

    const user = await UserModel.create({ name, email, password });
    const accessToken = await issueTokens(res, user.id, user.role);

    res.status(201).json({
      success: true,
      data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email }).select("+password");
    // Same message for both cases — don't reveal which emails exist
    if (!user || !(await user.comparePassword(password))) {
      throw new AppError("Invalid email or password", 401);
    }

    const accessToken = await issueTokens(res, user.id, user.role);
    res.json({
      success: true,
      data: { user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken },
    });
  } catch (err) {
    next(err);
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies[REFRESH_COOKIE];
    if (!token) throw new AppError("No refresh token", 401);

    const payload = verifyRefreshToken(token); // throws if invalid/expired
    const hash = crypto.createHash("sha256").update(token).digest("hex");

    const user = await UserModel.findOne({ _id: payload.sub, refreshTokenHash: hash }).select("+refreshTokenHash");
    if (!user) throw new AppError("Refresh token revoked", 401); // reuse detection

    const accessToken = await issueTokens(res, user.id, user.role);
    res.json({ success: true, data: { accessToken } });
  } catch (err) {
    next(err);
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.cookies[REFRESH_COOKIE];
    if (token) {
      const hash = crypto.createHash("sha256").update(token).digest("hex");
      await UserModel.updateOne({ refreshTokenHash: hash }, { $unset: { refreshTokenHash: 1 } });
    }
    res.clearCookie(REFRESH_COOKIE, { path: "/api/v1/auth" });
    res.json({ success: true, message: "Logged out" });
  } catch (err) {
    next(err);
  }
}

export async function me(req: Request, res: Response) {
  const user = await UserModel.findById(req.user!.id).lean();
  res.json({ success: true, data: { user } });
}
```

### 10.6 Forgot password & reset password ✅

```ts
export async function forgotPassword(req: Request, res: Response, next: NextFunction) {
  try {
    const { email } = req.body;
    const user = await UserModel.findOne({ email });

    // Always respond 200 — don't reveal whether the email exists
    if (user) {
      const rawToken = crypto.randomBytes(32).toString("hex");
      user.resetPasswordToken = crypto.createHash("sha256").update(rawToken).digest("hex");
      user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 min
      await user.save({ validateBeforeSave: false });

      const resetUrl = `${env.CLIENT_URL}/reset-password/${rawToken}`;
      await sendEmail({
        to: user.email,
        subject: "Reset your password",
        html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. Link expires in 15 minutes.</p>`,
      });
    }

    res.json({ success: true, message: "If that email exists, a reset link has been sent." });
  } catch (err) {
    next(err);
  }
}

export async function resetPassword(req: Request, res: Response, next: NextFunction) {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const hashed = crypto.createHash("sha256").update(token).digest("hex");
    const user = await UserModel.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpires: { $gt: new Date() },
    }).select("+resetPasswordToken +resetPasswordExpires");

    if (!user) throw new AppError("Invalid or expired reset token", 400);

    user.password = password; // pre-save hook hashes it
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    user.refreshTokenHash = undefined; // revoke all sessions
    await user.save();

    res.json({ success: true, message: "Password reset successful. Please log in." });
  } catch (err) {
    next(err);
  }
}
```

> Store only the **hash** of the reset token in the database. If the DB leaks, raw tokens can't be used.

### 10.7 Email verification ✅

```ts
// On register: generate token, save hash, send email with link
const rawToken = crypto.randomBytes(32).toString("hex");
user.verificationToken = crypto.createHash("sha256").update(rawToken).digest("hex");
await user.save({ validateBeforeSave: false });
await sendEmail({ to: user.email, subject: "Verify your email", html: `<a href="${env.CLIENT_URL}/verify-email/${rawToken}">Verify</a>` });

// GET /auth/verify-email/:token
export async function verifyEmail(req: Request, res: Response, next: NextFunction) {
  try {
    const hashed = crypto.createHash("sha256").update(req.params.token).digest("hex");
    const user = await UserModel.findOne({ verificationToken: hashed }).select("+verificationToken");
    if (!user) throw new AppError("Invalid verification link", 400);

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save({ validateBeforeSave: false });
    res.json({ success: true, message: "Email verified" });
  } catch (err) {
    next(err);
  }
}
```

Use **Resend**, SendGrid, or Nodemailer (SMTP) to send emails. In development, log the link to the console.

### 10.8 Google OAuth ✅

```bash
pnpm add passport passport-google-oauth20
```

```ts
// src/config/passport.ts
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { UserModel } from "../models/user.model.js";
import { env } from "./env.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/v1/auth/google/callback",
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) return done(new Error("No email from Google"));

        let user = await UserModel.findOne({ $or: [{ googleId: profile.id }, { email }] });
        if (!user) {
          user = await UserModel.create({
            name: profile.displayName,
            email,
            googleId: profile.id,
            password: crypto.randomUUID(), // unusable random password
            isVerified: true,
          });
        } else if (!user.googleId) {
          user.googleId = profile.id;
          await user.save();
        }
        done(null, user);
      } catch (err) {
        done(err as Error);
      }
    }
  )
);
```

```ts
// Routes
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"], session: false }));
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${env.CLIENT_URL}/login?error=oauth` }),
  async (req, res) => {
    const user = req.user as any;
    const accessToken = await issueTokens(res, user.id, user.role);
    res.redirect(`${env.CLIENT_URL}/oauth/callback?token=${accessToken}`);
  }
);
```

> OAuth is optional. Only add it when the product needs it — email + password is the default.

### 10.9 Role-based & permission-based access control ✅

```ts
// RBAC — roles map to permissions
const PERMISSIONS = {
  user: ["task:read", "task:write"],
  admin: ["task:read", "task:write", "task:delete", "user:manage"],
} as const;

type Role = keyof typeof PERMISSIONS;

export const requirePermission = (permission: string) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const role = req.user?.role as Role | undefined;
    if (!role) return next(new AppError("Authentication required", 401));
    if (!PERMISSIONS[role]?.includes(permission as never)) {
      return next(new AppError("Forbidden", 403));
    }
    next();
  };

// Usage
router.delete("/:id", requireAuth, requirePermission("task:delete"), deleteTask);
```

**Ownership checks** are authorization too — always scope queries to the current user:

```ts
const task = await TaskModel.findOne({ _id: id, owner: req.user!.id });
if (!task) throw new AppError("Task not found", 404); // 404, not 403 — don't leak existence
```

### 10.10 Session management & token expiration ✅

- **Access token expiry:** 10–15 minutes. The client refreshes silently on 401.
- **Refresh token rotation:** issue a new refresh token on every refresh and invalidate the old one (store hash in DB). If an old token is reused → revoke the whole session (theft detection).
- **Logout everywhere:** clear `refreshTokenHash` (or a `tokenVersion` field) → all refresh tokens become invalid.
- **Token versioning:** add `tokenVersion` to the user; include it in the JWT; increment it to invalidate all tokens (e.g. after password change).
- **Session store alternative:** server-side sessions with `express-session` + Redis (`connect-redis`) — easy revocation, but requires shared storage.

### 10.11 Authentication security checklist ✅

- [ ] Passwords hashed with bcrypt (12 rounds) or argon2id
- [ ] Password field `select: false`; never returned in responses
- [ ] Generic error messages ("Invalid email or password")
- [ ] Rate limit login/register/forgot-password endpoints
- [ ] Access tokens short-lived; refresh tokens in httpOnly, secure, sameSite cookies
- [ ] Refresh tokens hashed in DB and rotated
- [ ] Reset/verification tokens hashed, single-use, time-limited
- [ ] Email enumeration prevented (same response for existing/non-existing emails)
- [ ] HTTPS in production (`secure: true` cookies)
- [ ] CSRF protection if using cookies for state-changing requests (sameSite + CSRF token)
- [ ] Account lockout or exponential backoff after repeated failures
- [ ] Validate and sanitize all input with Zod
- [ ] Authorization checked on the server for every resource
- [ ] Secrets in env vars, rotated regularly

### 10.12 Frontend auth (React) ✅

```tsx
// src/features/auth/AuthContext.tsx
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/api";

type User = { id: string; name: string; email: string; role: "user" | "admin" };

type AuthContextValue = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // On app load: try to refresh the access token, then fetch the user
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.post("/auth/refresh");
        sessionStorage.setItem("accessToken", data.data.accessToken);
        const me = await api.get("/auth/me");
        setUser(me.data.data.user);
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const { data } = await api.post("/auth/login", { email, password });
    sessionStorage.setItem("accessToken", data.data.accessToken);
    setUser(data.data.user);
  };

  const register = async (name: string, email: string, password: string) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    sessionStorage.setItem("accessToken", data.data.accessToken);
    setUser(data.data.user);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    sessionStorage.removeItem("accessToken");
    setUser(null);
  };

  const value = useMemo(() => ({ user, isLoading, login, register, logout }), [user, isLoading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
```

```tsx
// src/features/auth/LoginPage.tsx
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message ?? "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <h1>Sign in</h1>
      {error && <p role="alert">{error}</p>}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label htmlFor="password">Password</label>
      <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
```

### 🛠 Auth Section Assignment

Build the complete auth system end-to-end: register, login, logout, refresh, forgot/reset password, email verification (log the link in dev), RBAC with `user`/`admin`, protected routes in React, and a profile page. Write integration tests for register → login → refresh → logout.

### 🧠 Auth Interview Questions

<details>
<summary><b>1. How does JWT authentication work?</b></summary>

The server signs a token containing a payload (user id, role) and expiry with a secret. The client sends it on each request (usually `Authorization: Bearer <token>`). The server verifies the signature and expiry without a database lookup, then trusts the payload.
</details>

<details>
<summary><b>2. Where should you store JWTs?</b></summary>

Access tokens: in memory (or httpOnly cookie). Refresh tokens: httpOnly, secure, sameSite cookie. Never in localStorage — any XSS can read it. httpOnly cookies can't be read by JavaScript, and sameSite mitigates CSRF.
</details>

<details>
<summary><b>3. What is the difference between access and refresh tokens?</b></summary>

Access tokens are short-lived (15 min) and sent with every request. Refresh tokens are long-lived (7 days), stored securely, and used only to obtain new access tokens. This limits the damage of a stolen access token and allows server-side revocation.
</details>

<details>
<summary><b>4. How do you invalidate a JWT before it expires?</b></summary>

You can't revoke a stateless JWT directly. Options: short expiry + refresh token revocation (delete the stored hash), a token blacklist in Redis until expiry, or a `tokenVersion` field on the user included in the token and incremented to invalidate all tokens.
</details>

<details>
<summary><b>5. What is refresh token rotation?</b></summary>

Each refresh issues a new refresh token and invalidates the old one. If an old token is used again, it signals theft — the server revokes the entire session family.
</details>

<details>
<summary><b>6. How do you store passwords securely?</b></summary>

Hash with bcrypt (12 salt rounds) or argon2id. Never encrypt (reversible) or store plaintext. Use a unique salt per password (bcrypt does this automatically), and never return the hash in API responses.
</details>

<details>
<summary><b>7. What is the difference between authentication and authorization?</b></summary>

Authentication proves identity (login, token verification). Authorization determines permissions (roles, ownership, policies). Both must be enforced on the server for every protected resource.
</details>

<details>
<summary><b>8. What is RBAC vs ABAC/PBAC?</b></summary>

RBAC assigns permissions to roles and roles to users. ABAC/PBAC evaluates attributes or policies (e.g. "owner can edit", "user with permission `task:delete`"). PBAC is more flexible for fine-grained rules.
</details>

<details>
<summary><b>9. How does OAuth 2.0 work (Google login)?</b></summary>

The app redirects the user to Google's authorization server. After consent, Google redirects back with an authorization code. The backend exchanges the code (with client secret) for an access token and fetches the user's profile, then creates or links a local user and issues its own session tokens.
</details>

<details>
<summary><b>10. What is CSRF and how do you prevent it?</b></summary>

Cross-Site Request Forgery tricks a logged-in user's browser into sending a state-changing request to your site. Prevent with `sameSite` cookies, CSRF tokens (double-submit cookie or synchronizer token), and checking the `Origin`/`Referer` header.
</details>

<details>
<summary><b>11. How do you prevent brute-force attacks on login?</b></summary>

Rate limiting per IP and per account, exponential backoff or temporary lockout after failed attempts, CAPTCHA after several failures, strong password requirements, and monitoring/alerting.
</details>

<details>
<summary><b>12. What is email enumeration and how do you prevent it?</b></summary>

Attackers learn which emails are registered by observing different responses. Prevent by returning the same generic message and status for login failures and forgot-password requests, and by making response timing similar.
</details>

<details>
<summary><b>13. How do you implement "logout from all devices"?</b></summary>

Increment a `tokenVersion` on the user (invalidates all access tokens) and clear the stored refresh token hash (invalidates refresh). Or store sessions in Redis keyed by user id and delete them all.
</details>

<details>
<summary><b>14. What is the difference between session-based and token-based auth?</b></summary>

Session-based: the server stores session data (memory/Redis) and the client holds a session id cookie. Easy to revoke, stateful. Token-based (JWT): the server is stateless, tokens carry claims, scales horizontally easily, harder to revoke.
</details>

<details>
<summary><b>15. How do you protect an admin route?</b></summary>

Require authentication, then check the role/permission on the server (`requireRole("admin")` or `requirePermission("user:manage")`). On the client, hide the UI and guard the route for UX, but never rely on it for security.
</details>

---

## 11. TypeScript for MERN

TypeScript is JavaScript with **static types**. It catches bugs at compile time, powers editor autocomplete, and makes large codebases maintainable. Every modern MERN codebase should use it.

### 11.1 Setup & `tsconfig.json` ✅

```bash
pnpm add -D typescript @types/node tsx
npx tsc --init
```

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2023"],
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "sourceMap": true
  },
  "include": ["src"]
}
```

- `strict: true` enables `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, and more. **Always use it.**
- `tsx` runs `.ts` files directly in development; `tsc` compiles for production.

### 11.2 Type annotations & primitives ✅

```ts
let name: string = "Ali";
let age: number = 25;
let isActive: boolean = true;
let big: bigint = 100n;
let sym: symbol = Symbol("id");
let nothing: null = null;
let undef: undefined = undefined;

// Type inference — TS usually figures it out
let count = 0;            // number
const title = "Hello";    // "Hello" (literal type)

// any vs unknown vs never
let a: any = "anything";        // ❌ disables type checking — avoid
let u: unknown = getValue();    // ✅ must narrow before use
function fail(): never { throw new Error("never returns"); }
```

### 11.3 Arrays & tuples ✅

```ts
const nums: number[] = [1, 2, 3];
const names: Array<string> = ["a", "b"];
const matrix: number[][] = [[1, 2], [3, 4]];

// Tuple — fixed length and types
const point: [number, number] = [10, 20];
const entry: [string, number] = ["age", 25];

// Readonly
const readonlyNums: readonly number[] = [1, 2, 3];
// readonlyNums.push(4); // ❌
```

### 11.4 Interfaces & type aliases ✅

```ts
interface User {
  id: string;
  name: string;
  email: string;
  age?: number;            // optional
  readonly createdAt: Date; // cannot be changed after creation
}

type Role = "user" | "admin";
type Point = { x: number; y: number };

// Extending
interface Admin extends User {
  role: "admin";
  permissions: string[];
}

// Declaration merging (interfaces only)
interface Window { myGlobal: string; }
```

**Interface vs type:** interfaces can be extended and merged (great for public APIs and Express `Request` augmentation); type aliases can express unions, tuples, and mapped types. For object shapes they're mostly interchangeable — pick one convention and stay consistent.

### 11.5 Union & intersection types ✅

```ts
type Status = "pending" | "success" | "error";          // union of literals
type ID = string | number;

type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };                   // discriminated union

function handle(res: ApiResponse<User>) {
  if (res.success) console.log(res.data.name); // TS knows data exists
  else console.error(res.error);               // TS knows error exists
}

type Employee = { name: string } & { salary: number };   // intersection
```

### 11.6 Enums ✅

```ts
enum Direction { Up, Down, Left, Right }          // numeric (0,1,2,3)
enum Status { Active = "ACTIVE", Inactive = "INACTIVE" } // string

// Modern alternative — const objects + union types (preferred)
const Status = { Active: "ACTIVE", Inactive: "INACTIVE" } as const;
type Status = (typeof Status)[keyof typeof Status];
```

### 11.7 Functions ✅

```ts
function add(a: number, b: number): number { return a + b; }

const greet = (name: string, greeting = "Hello"): string => `${greeting}, ${name}`;

// Optional & default params
function createUser(name: string, role?: Role): User { /* ... */ }

// Rest params
const sum = (...nums: number[]): number => nums.reduce((a, b) => a + b, 0);

// Function types
type Handler = (req: Request, res: Response) => Promise<void>;
const log: (msg: string) => void = (msg) => console.log(msg);

// Overloads
function parse(input: string): string[];
function parse(input: number): number[];
function parse(input: string | number) {
  return typeof input === "string" ? input.split("") : [input];
}
```

### 11.8 Generics ✅

```ts
function identity<T>(value: T): T { return value; }
identity<string>("hi"); // "hi"

function first<T>(arr: T[]): T | undefined { return arr[0]; }

// Generic constraints
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { id: "1", name: "Ali" };
getProperty(user, "name"); // string

// Generic interfaces
interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number };
}

// Generic API response
type ApiResult<T> = { success: true; data: T } | { success: false; message: string };
```

### 11.9 Type narrowing & type guards ✅

```ts
function format(value: string | number | null) {
  if (value === null) return "—";          // null check
  if (typeof value === "number") return value.toFixed(2); // typeof guard
  return value.trim();                     // string
}

// `in` operator
type Admin = { role: "admin"; permissions: string[] };
type Guest = { role: "guest" };
function describe(u: Admin | Guest) {
  if ("permissions" in u) return u.permissions.length;
  return 0;
}

// Custom type guard
function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null && "email" in value;
}

// Assertion function
function assertUser(value: unknown): asserts value is User {
  if (!isUser(value)) throw new Error("Not a user");
}

// Exhaustiveness check
function assertNever(x: never): never { throw new Error(`Unexpected: ${x}`); }
```

### 11.10 Utility types ✅

```ts
interface User { id: string; name: string; email: string; password: string; age?: number }

type PartialUser = Partial<User>;            // all optional
type RequiredUser = Required<User>;          // all required
type PublicUser = Omit<User, "password">;    // remove keys
type Credentials = Pick<User, "email" | "password">; // only these keys
type UserMap = Record<string, User>;         // { [key: string]: User }
type ReadonlyUser = Readonly<User>;          // immutable
type UserKeys = keyof User;                  // "id" | "name" | ...
type UserValues = User[keyof User];          // union of value types
type NonNull = NonNullable<string | null>;   // string
type Return = ReturnType<typeof createUser>; // return type of a function
type Params = Parameters<typeof createUser>; // parameter tuple
type AwaitedResult = Awaited<Promise<User>>; // User
```

### 11.11 Classes ✅

```ts
class ApiError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
    public details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

class Repository<T extends { id: string }> {
  private items = new Map<string, T>();
  constructor(private readonly name: string) {}
  add(item: T): void { this.items.set(item.id, item); }
  find(id: string): T | undefined { return this.items.get(id); }
}
```

### 11.12 Modules ✅

```ts
// types.ts
export interface Task { id: string; title: string }
export type TaskInput = Omit<Task, "id">;
export default function createTask(input: TaskInput): Task { /* ... */ }

// usage
import createTask, { type Task, type TaskInput } from "./types.js";
```

Use `import type` for type-only imports — they are erased at compile time.

### 11.13 Async function types ✅

```ts
async function fetchUser(id: string): Promise<User> { /* ... */ }

type AsyncFn<T> = (...args: unknown[]) => Promise<T>;

// Typed try/catch
try {
  const user = await fetchUser("1");
} catch (err) {
  if (err instanceof ApiError) console.error(err.statusCode);
  else if (err instanceof Error) console.error(err.message);
}
```

### 11.14 React with TypeScript ✅

```tsx
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ variant = "primary", ...props }: ButtonProps) {
  return <button data-variant={variant} {...props} />;
}

// Generic list
export function List<T>({ items, render }: { items: T[]; render: (item: T) => React.ReactNode }) {
  return <ul>{items.map((item, i) => <li key={i}>{render(item)}</li>)}</ul>;
}

// Context with null check
const AuthContext = createContext<AuthValue | null>(null);
export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
```

### 11.15 Express with TypeScript ✅

```ts
import express, { type Request, type Response, type NextFunction, type RequestHandler } from "express";

// Typed handler
const getUser: RequestHandler<{ id: string }> = async (req, res, next) => {
  const { id } = req.params; // string
  // ...
};

// Typed request body
interface CreateTaskBody { title: string; priority?: number }
const createTask = async (req: Request<{}, {}, CreateTaskBody>, res: Response) => {
  const { title, priority } = req.body;
  res.status(201).json({ success: true, data: { title, priority } });
};

// Augment Request
declare global {
  namespace Express {
    interface Request { user?: { id: string; role: "user" | "admin" } }
  }
}
```

### 11.16 Mongoose with TypeScript ✅

```ts
import { Schema, model, type InferSchemaType, type HydratedDocument } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    status: { type: String, enum: ["todo", "done"], default: "todo" },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export type Task = InferSchemaType<typeof taskSchema>;
export type TaskDoc = HydratedDocument<Task>;
export const TaskModel = model("Task", taskSchema);

// Typed queries
const tasks: Task[] = await TaskModel.find({ owner: userId }).lean<Task[]>();
```

### 11.17 API response & error typing ✅

```ts
// Shared types (can live in a shared package used by client and server)
export type ApiSuccess<T> = { success: true; data: T; meta?: Record<string, unknown> };
export type ApiError = { success: false; message: string; errors?: Record<string, string[]> | null };
export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// Client-side helper
export function isApiError<T>(res: ApiResponse<T>): res is ApiError {
  return res.success === false;
}
```

### 🛠 TypeScript Challenges

1. Write a generic `groupBy<T, K extends string>(items: T[], keyFn: (item: T) => K): Record<K, T[]>`.
2. Type a `deepPartial<T>` utility type.
3. Write a type-safe `pick(obj, ["a", "b"])` function.
4. Create a discriminated union for a form state machine (`idle | submitting | success | error`) and handle it exhaustively.
5. Convert a JavaScript Express controller to fully typed TypeScript with Zod-inferred body types.

### 🧠 TypeScript Interview Questions

<details>
<summary><b>1. What is the difference between `any` and `unknown`?</b></summary>

`any` disables type checking — anything is allowed. `unknown` is type-safe: you can assign anything to it, but you must narrow it (typeof, instanceof, type guard) before using it. Prefer `unknown` for values from external sources.
</details>

<details>
<summary><b>2. What is the difference between `interface` and `type`?</b></summary>

Both describe object shapes. Interfaces support declaration merging and are conventionally used for public object contracts. Type aliases can also express unions, intersections, tuples, and mapped types. For objects they are mostly interchangeable.
</details>

<details>
<summary><b>3. What are generics?</b></summary>

Type parameters that let you write reusable code that works with many types while preserving type safety. Example: `function identity<T>(x: T): T`. Constraints (`T extends { id: string }`) restrict what types are allowed.
</details>

<details>
<summary><b>4. What is type narrowing?</b></summary>

Using runtime checks (`typeof`, `instanceof`, `in`, equality, custom type guards) so TypeScript can refine a union type to a more specific type inside a block.
</details>

<details>
<summary><b>5. What is a discriminated union?</b></summary>

A union of object types that share a literal "tag" property (e.g. `status: "success" | "error"`). Checking the tag lets TypeScript narrow to the exact variant, enabling exhaustive handling.
</details>

<details>
<summary><b>6. What are utility types? Name a few.</b></summary>

Built-in generic types that transform other types: `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `Exclude`, `Extract`, `NonNullable`, `ReturnType`, `Parameters`, `Awaited`.
</details>

<details>
<summary><b>7. What is the difference between `enum` and a union of literals?</b></summary>

Enums generate runtime objects and have numeric/string values. Union literals (`type Status = "active" | "inactive"`) are erased at compile time, work better with JSON, and are generally preferred in modern TS.
</details>

<details>
<summary><b>8. What is `strict` mode?</b></summary>

A tsconfig flag enabling `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, and `noImplicitThis`. It catches many common bugs and should always be on.
</details>

<details>
<summary><b>9. How do you type an Express request with a custom `user` property?</b></summary>

Use declaration merging: `declare global { namespace Express { interface Request { user?: { id: string; role: string } } } }` in a `.d.ts` file included by tsconfig.
</details>

<details>
<summary><b>10. What is `satisfies`?</b></summary>

An operator that checks a value against a type without widening it. `const config = { port: 3000 } satisfies Config` validates the shape while keeping the literal type `3000`.
</details>

<details>
<summary><b>11. What is the difference between `type` and `interface` for extending?</b></summary>

Interfaces use `extends` and can be merged across declarations. Types use intersections (`&`) and cannot be merged. Both work for most cases.
</details>

<details>
<summary><b>12. How do you share types between frontend and backend?</b></summary>

Put shared types in a `packages/shared` workspace package (or a `shared/` folder) imported by both client and server. Zod schemas can also be shared and inferred with `z.infer<typeof schema>`.
</details>

---

## 12. Git & GitHub

### 12.1 Git fundamentals ✅

Git is a **distributed version control system**. Every clone is a full repository with complete history. You commit **snapshots**, not diffs.

```
Working Directory  →  Staging Area (index)  →  Local Repository  →  Remote (GitHub)
      git add ──────────────▶  git commit ──────────▶  git push ─────────▶
```

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
```

### 12.2 Repository creation, clone, fork ✅

```bash
git init                          # start a repo in the current folder
git clone https://github.com/user/repo.git
git clone --depth 1 <url>         # shallow clone (latest commit only)
git remote -v                     # list remotes
git remote add upstream https://github.com/original/repo.git
```

**Fork** = your own copy of someone else's repo on GitHub. **Clone** = download a repo to your machine.

### 12.3 Add, commit, push, pull ✅

```bash
git status                        # what changed
git diff                          # unstaged changes
git diff --staged                 # staged changes
git add file.js                   # stage one file
git add .                         # stage everything
git add -p                        # stage hunks interactively
git commit -m "feat: add task creation endpoint"
git commit --amend                # edit the last commit (not pushed!)
git push -u origin feature/tasks  # push and set upstream
git pull                          # fetch + merge
git pull --rebase                 # fetch + rebase (linear history)
git fetch origin                  # download without merging
```

### 12.4 Branches ✅

```bash
git branch                        # list local branches
git branch -a                     # include remote
git switch -c feature/auth        # create and switch (modern)
git switch main                   # switch
git branch -d feature/auth        # delete merged branch
git branch -D feature/auth        # force delete
git push origin --delete feature/auth
```

**Branch naming:** `feature/login`, `fix/cart-total`, `chore/update-deps`, `hotfix/payment-crash`.

### 12.5 Merge & rebase 🧠✅

```bash
# Merge: preserves history, creates a merge commit
git switch main
git merge feature/auth

# Rebase: replays your commits on top of main — linear history
git switch feature/auth
git rebase main
# resolve conflicts, then:
git add .
git rebase --continue
```

| Merge | Rebase |
| --- | --- |
| Preserves exact history | Rewrites commit hashes |
| Merge commit | Linear history |
| Safe on shared branches | **Never rebase shared/pushed branches** |
| Easy conflict resolution once | Conflicts may repeat per commit |

**Rule:** rebase your **local feature branch** onto `main` before opening a PR; merge (or squash-merge) into `main`.

### 12.6 Merge conflicts ✅

```bash
git merge feature/auth
# CONFLICT (content): Merge conflict in src/app.ts
```

```ts
<<<<<<< HEAD
const port = 5000;
=======
const port = process.env.PORT || 5000;
>>>>>>> feature/auth
```

1. Open the file, keep the correct code, remove the markers.
2. `git add src/app.ts`
3. `git commit` (or `git rebase --continue` / `git merge --abort` to cancel).

### 12.7 Pull requests ✅

1. Push your branch: `git push -u origin feature/auth`
2. Open a PR on GitHub: clear title, description of **what** and **why**, screenshots, testing steps.
3. Link issues (`Closes #12`).
4. Request review, address comments with new commits.
5. Squash-merge or merge when approved and CI is green.
6. Delete the branch.

### 12.8 Git stash ✅

```bash
git stash                         # save uncommitted changes
git stash push -m "wip: cart"     # with message
git stash list
git stash pop                     # restore and remove from stash
git stash apply stash@{1}         # restore without removing
git stash drop stash@{0}
git stash clear
```

### 12.9 Reset, revert, restore ✅

```bash
# Undo unstaged changes in a file
git restore file.js

# Unstage a file (keep changes)
git restore --staged file.js

# Move branch pointer back (keep changes staged)
git reset --soft HEAD~1

# Move back and unstage (keep changes in working dir)
git reset --mixed HEAD~1

# ⚠️ Discard all changes after the commit (destructive)
git reset --hard HEAD~1

# Safe undo of a pushed commit — creates a new commit
git revert <commit-hash>
```

> ⚠️ Never `reset --hard` or force-push shared branches. Use `revert` for commits that are already pushed.

### 12.10 Cherry-pick ✅

```bash
git cherry-pick <commit-hash>          # apply one commit onto current branch
git cherry-pick A..B                   # range
git cherry-pick -n <hash>              # apply without committing
```

Useful for backporting a hotfix to a release branch.

### 12.11 Git workflows ✅

- **Feature branch workflow:** every feature/fix on its own branch → PR → merge to `main`.
- **GitHub Flow:** `main` is always deployable; short-lived branches; PRs with CI; deploy on merge.
- **Git Flow:** `main`, `develop`, `feature/*`, `release/*`, `hotfix/*` — heavier, for scheduled releases.
- **Trunk-based:** small frequent commits to `main` behind feature flags.

### 12.12 Conventional commits ✅

```
<type>(<scope>): <subject>

feat(auth): add refresh token rotation
fix(cart): correct total when quantity is zero
docs(readme): document environment variables
refactor(api): extract task service
test(tasks): add integration tests for create
chore(deps): upgrade mongoose to 8.5
perf(query): add compound index on tasks
style(ui): format button component
ci: add GitHub Actions workflow
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Enables automated changelogs and semantic versioning.

### 12.13 `.gitignore` ✅

```gitignore
node_modules/
dist/
build/
.env
.env.*
!.env.example
coverage/
*.log
.DS_Store
.vscode/*
!.vscode/extensions.json
uploads/
```

If a file was already committed: `git rm --cached .env` then commit.

### 12.14 GitHub collaboration ✅

- **Issues** — bug reports, feature requests, task tracking.
- **PR reviews** — approve, request changes, comment; use "suggested changes".
- **Protected branches** — require PR + approvals + passing CI before merging to `main`.
- **Actions** — CI/CD workflows (see §15.9).
- **Releases & tags** — `git tag v1.0.0 && git push --tags`.
- **CODEOWNERS** — auto-assign reviewers by path.
- **Templates** — PR and issue templates for consistency.

### 🛠 Git Exercises

1. Create a repo, make 5 commits on a feature branch, rebase onto `main`, and open a PR.
2. Create a deliberate merge conflict, resolve it, and explain what you kept and why.
3. Use `git bisect` to find the commit that introduced a bug.
4. Recover a deleted branch with `git reflog`.
5. Squash 4 messy commits into one with an interactive rebase (`git rebase -i HEAD~4`).

### 🧠 Git Interview Questions

<details>
<summary><b>1. What is the difference between `git fetch` and `git pull`?</b></summary>

`git fetch` downloads remote changes without modifying your working branch. `git pull` is `fetch` + `merge` (or `rebase` with `--rebase`). Fetch lets you inspect changes before integrating.
</details>

<details>
<summary><b>2. What is the difference between `merge` and `rebase`?</b></summary>

Merge combines two histories and creates a merge commit, preserving the exact history. Rebase replays your commits on top of another branch, producing a linear history but rewriting commit hashes. Rebase local branches; never rebase shared branches.
</details>

<details>
<summary><b>3. What is the difference between `reset`, `revert`, and `restore`?</b></summary>

`reset` moves the branch pointer (soft/mixed keep changes, hard discards them) — rewrites history. `revert` creates a new commit that undoes a previous one — safe for pushed commits. `restore` discards working directory or staged changes for files.
</details>

<details>
<summary><b>4. What is a merge conflict and how do you resolve it?</b></summary>

It happens when two branches modify the same lines. Git marks the conflicting region with `<<<<<<<`, `=======`, `>>>>>>>`. Edit the file to the desired result, `git add` it, and continue the merge/rebase.
</details>

<details>
<summary><b>5. What is `git stash`?</b></summary>

Temporarily saves uncommitted changes so you can switch branches or pull without committing. `git stash pop` restores them.
</details>

<details>
<summary><b>6. What is a pull request?</b></summary>

A GitHub feature to propose merging a branch into another. It enables code review, discussion, CI checks, and an audit trail before changes reach `main`.
</details>

<details>
<summary><b>7. What is `git cherry-pick`?</b></summary>

Applies a specific commit from one branch onto the current branch. Useful for backporting a fix without merging the whole branch.
</details>

<details>
<summary><b>8. What is the difference between a fork and a clone?</b></summary>

A fork is a server-side copy of someone else's repository under your GitHub account. A clone is a local copy of any repository on your machine.
</details>

<details>
<summary><b>9. How do you undo the last commit?</b></summary>

Keep changes staged: `git reset --soft HEAD~1`. Keep changes unstaged: `git reset HEAD~1`. Discard changes: `git reset --hard HEAD~1` (destructive). If already pushed: `git revert HEAD`.
</details>

<details>
<summary><b>10. What is `git reflog`?</b></summary>

A log of where HEAD and branches have pointed locally. It lets you recover commits or branches after a reset or rebase (`git reset --hard <hash>` or `git checkout -b recovered <hash>`).
</details>

<details>
<summary><b>11. What are conventional commits and why use them?</b></summary>

A commit message format `type(scope): subject`. It enables automated changelogs, semantic version bumps, and readable history.
</details>

<details>
<summary><b>12. What is a protected branch?</b></summary>

A branch with rules that prevent direct pushes and require PRs, approvals, status checks, and up-to-date branches before merging. Typically applied to `main`.
</details>

---

## 13. Redis & Advanced Backend Concepts

### 13.1 Redis fundamentals ✅

Redis is an **in-memory key-value data store** used for caching, sessions, rate limiting, queues, and real-time features. It's extremely fast (microseconds) because data lives in RAM, with optional persistence (RDB snapshots, AOF logs).

```bash
# Local via Docker
docker run -d --name redis -p 6379:6379 redis:7-alpine
# Or use Upstash / Redis Cloud free tier
```

### 13.2 Data types ✅

```bash
# Strings — cache values, counters
SET user:1:name "Ali" EX 3600
GET user:1:name
INCR page:views
SETNX lock:order:42 "1" EX 30

# Hashes — objects
HSET user:1 name "Ali" email "ali@example.com" role "user"
HGET user:1 name
HGETALL user:1
HINCRBY user:1 loginCount 1

# Lists — queues, recent items
LPUSH notifications:1 "New follower"
RPOP notifications:1
LRANGE notifications:1 0 9

# Sets — unique collections
SADD post:1:likes user:2 user:3
SCARD post:1:likes
SISMEMBER post:1:likes user:2

# Sorted sets — leaderboards, rate limiting
ZADD leaderboard 1200 "ali" 950 "sara"
ZREVRANGE leaderboard 0 9 WITHSCORES
ZINCRBY leaderboard 50 "ali"

# TTL
EXPIRE key 60
TTL key
PERSIST key
```

### 13.3 Caching & cache invalidation ✅

```ts
// src/lib/redis.ts
import { createClient } from "redis";
import { env } from "../config/env.js";

export const redis = createClient({ url: env.REDIS_URL });
redis.on("error", (err) => console.error("Redis error:", err));
await redis.connect();

// Cache-aside pattern
export async function getOrSet<T>(key: string, ttlSeconds: number, fetchFn: () => Promise<T>): Promise<T> {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached) as T;

  const value = await fetchFn();
  await redis.set(key, JSON.stringify(value), { EX: ttlSeconds });
  return value;
}

// Usage
const tasks = await getOrSet(`tasks:${userId}:page:1`, 60, () =>
  TaskModel.find({ owner: userId }).limit(10).lean()
);

// Invalidation — delete keys when data changes
await redis.del(`tasks:${userId}:page:1`);
// Or use a version prefix: tasks:v2:... and bump the version on deploy
```

**Strategies:**
- **Cache-aside (lazy):** read cache → miss → read DB → write cache. Most common.
- **Write-through:** update cache and DB together.
- **TTL:** always set an expiry so stale data self-heals.
- **Invalidate on write:** delete affected keys after mutations.
- **Cache stampede:** use a short lock (`SETNX`) so only one request rebuilds a hot key.

### 13.4 Sessions & rate limiting with Redis ✅

```ts
// Session store with express-session
import session from "express-session";
import { RedisStore } from "connect-redis";

app.use(
  session({
    store: new RedisStore({ client: redis }),
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: env.NODE_ENV === "production", sameSite: "lax", maxAge: 7 * 24 * 3600 * 1000 },
  })
);
```

```ts
// Distributed rate limiting
import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  store: new RedisStore({ sendCommand: (...args: string[]) => redis.sendCommand(args) }),
});
```

### 13.5 Background jobs & BullMQ ✅

Long tasks (emails, image processing, reports) should not block the HTTP request. Push them to a queue and process them in a worker.

```bash
pnpm add bullmq
```

```ts
// src/queues/email.queue.ts
import { Queue } from "bullmq";
import { redis } from "../lib/redis.js";

export const emailQueue = new Queue("email", {
  connection: { host: "localhost", port: 6379 },
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
});

// Producer — inside a controller
await emailQueue.add("welcome", { to: user.email, name: user.name });
```

```ts
// src/workers/email.worker.ts
import { Worker } from "bullmq";
import { sendEmail } from "../utils/email.js";

new Worker(
  "email",
  async (job) => {
    if (job.name === "welcome") {
      await sendEmail({
        to: job.data.to,
        subject: "Welcome!",
        html: `<p>Hi ${job.data.name}, welcome aboard.</p>`,
      });
    }
  },
  { connection: { host: "localhost", port: 6379 }, concurrency: 5 }
);

console.log("Email worker running");
```

**Concepts:** jobs, queues, workers, retries with backoff, priorities, delayed jobs, repeatable (cron) jobs, concurrency, dead-letter queue (failed jobs).

### 13.6 Message queues ✅

A message queue decouples producers from consumers. Use cases: email sending, notifications, video processing, order fulfillment, analytics events.

- **BullMQ** — Redis-based, great for Node.js.
- **RabbitMQ** — AMQP broker, routing exchanges, complex topologies.
- **Kafka** — distributed log for high-throughput event streaming.
- **AWS SQS** — managed queue.

**Delivery guarantees:** at-least-once (most common — make consumers **idempotent**), at-most-once, exactly-once (rare, expensive).

### 13.7 WebSockets & Socket.IO ✅

HTTP is request/response. WebSockets keep a **persistent bidirectional connection** so the server can push data instantly.

```bash
pnpm add socket.io socket.io-client
```

```ts
// server/src/socket.ts
import { Server } from "socket.io";
import type { Server as HttpServer } from "node:http";
import { verifyAccessToken } from "./utils/tokens.js";

export function initSocket(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL, credentials: true },
  });

  // Auth handshake
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      const payload = verifyAccessToken(token);
      socket.data.userId = payload.sub;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.data.userId;
    socket.join(`user:${userId}`); // personal room

    socket.on("chat:join", (roomId: string) => socket.join(`room:${roomId}`));

    socket.on("chat:message", async ({ roomId, text }) => {
      const message = await MessageModel.create({ room: roomId, sender: userId, text });
      io.to(`room:${roomId}`).emit("chat:message", message);
    });

    socket.on("chat:typing", ({ roomId }) => {
      socket.to(`room:${roomId}`).emit("chat:typing", { userId });
    });

    socket.on("disconnect", () => {
      console.log(`User ${userId} disconnected`);
    });
  });

  return io;
}
```

```ts
// server.ts
import { createServer } from "node:http";
import { app } from "./app.js";
import { initSocket } from "./socket.js";

const httpServer = createServer(app);
initSocket(httpServer);
httpServer.listen(env.PORT);
```

```tsx
// client/src/lib/socket.ts
import { io } from "socket.io-client";

export const socket = io(import.meta.env.VITE_API_URL, {
  autoConnect: false,
  withCredentials: true,
  auth: { token: sessionStorage.getItem("accessToken") },
});

// In a component
useEffect(() => {
  socket.connect();
  socket.on("chat:message", (msg) => setMessages((prev) => [...prev, msg]));
  return () => {
    socket.off("chat:message");
    socket.disconnect();
  };
}, []);
```

**Scaling WebSockets:** with multiple server instances, use the Redis adapter (`@socket.io/redis-adapter`) so events reach clients connected to other instances.

### 13.8 Real-time application patterns ✅

- **Chat:** rooms, message history, typing indicators, read receipts, online presence.
- **Notifications:** personal rooms (`user:${id}`), unread counts.
- **Live dashboards:** server pushes updates on data change.
- **Collaboration:** operational transforms or CRDTs for concurrent edits.
- **Fallback:** Server-Sent Events (SSE) for one-way push; polling as last resort.

### 13.9 Database optimization ✅

- Index every filter/sort field; verify with `explain()`.
- Avoid N+1 queries — use `populate` with care, `$lookup`, or batch queries.
- Select only needed fields; use `.lean()`.
- Paginate everything.
- Cache hot reads in Redis.
- Use aggregation pipelines for analytics instead of fetching and looping in JS.
- Monitor slow queries (MongoDB Atlas Performance Advisor, `db.setProfilingLevel(1)`).

### 13.10 Logging & monitoring ✅

```ts
// Structured logging with Pino
import pino from "pino";
import pinoHttp from "pino-http";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: ["req.headers.authorization", "req.headers.cookie", "password"],
});

app.use(pinoHttp({ logger }));
```

- **Log levels:** `debug`, `info`, `warn`, `error`, `fatal`.
- **Structured JSON logs** — searchable in Datadog, Grafana Loki, CloudWatch.
- **Request IDs** — attach a UUID to every request and include it in logs and error responses.
- **Monitoring:** uptime checks, error tracking (Sentry), APM (New Relic, Datadog), metrics (Prometheus + Grafana), health endpoint `/health`.
- **Alerting:** error rate spikes, response time p95, queue backlog, memory/CPU.

### 🛠 Redis & Advanced Backend Exercises

1. Cache the `GET /tasks` response in Redis for 60 seconds and invalidate on create/update/delete.
2. Implement a distributed rate limiter with Redis for the login endpoint.
3. Build a BullMQ queue that sends a welcome email and retries 3 times with backoff.
4. Build a Socket.IO chat with rooms, message persistence in MongoDB, and typing indicators.
5. Add a leaderboard using a Redis sorted set updated when users earn points.

### 🧠 Redis & Backend Interview Questions

<details>
<summary><b>1. What is Redis and when do you use it?</b></summary>

An in-memory key-value store used for caching, sessions, rate limiting, queues, leaderboards, and pub/sub. Use it when you need sub-millisecond reads or shared ephemeral state across server instances. Don't use it as the primary database for durable business data.
</details>

<details>
<summary><b>2. What caching strategies do you know?</b></summary>

Cache-aside (lazy loading), write-through, write-behind, and read-through. Always set TTLs and invalidate on writes. Watch for cache stampede, stale data, and cache penetration (cache negative results briefly).
</details>

<details>
<summary><b>3. How do you invalidate a cache?</b></summary>

Delete the key on write, use short TTLs, or version keys (`tasks:v2:...`). For complex dependencies, use tags or a pub/sub invalidation channel.
</details>

<details>
<summary><b>4. What is a message queue and why use one?</b></summary>

A buffer between producers and consumers that decouples services and smooths load spikes. It enables retries, delayed processing, and horizontal scaling of workers. Consumers should be idempotent because delivery is usually at-least-once.
</details>

<details>
<summary><b>5. How does BullMQ work?</b></summary>

Jobs are added to a Redis-backed queue by producers. Workers pull jobs, process them, and report success/failure. BullMQ supports retries with backoff, priorities, delayed and repeatable jobs, concurrency, and failed-job inspection.
</details>

<details>
<summary><b>6. What is the difference between WebSockets and HTTP polling?</b></summary>

Polling repeatedly asks the server for updates (wasteful, higher latency). WebSockets keep one persistent bidirectional connection so the server pushes updates instantly with low overhead.
</details>

<details>
<summary><b>7. How do you scale WebSockets across multiple servers?</b></summary>

Use a shared adapter (Redis pub/sub via `@socket.io/redis-adapter`) so events published on one instance reach clients connected to others. Sticky sessions or a load balancer with WebSocket support are required.
</details>

<details>
<summary><b>8. How do you authenticate a Socket.IO connection?</b></summary>

In the `io.use` handshake middleware, read the token from `socket.handshake.auth.token` (or cookie), verify it, and attach the user id to `socket.data`. Reject with `next(new Error("Unauthorized"))` if invalid.
</details>

<details>
<summary><b>9. What is idempotency and why does it matter for queues?</b></summary>

An operation is idempotent if running it multiple times has the same effect as running it once. Since queues deliver at-least-once, a job may run twice — use unique job ids, database unique constraints, or status checks to prevent duplicate side effects.
</details>

<details>
<summary><b>10. How do you monitor a Node.js API in production?</b></summary>

Structured logs (Pino) shipped to a log platform, error tracking (Sentry), APM/metrics (response time, error rate, event loop lag), health checks, and alerts on thresholds. Use request IDs to trace requests across logs.
</details>

<details>
<summary><b>11. What is a cache stampede and how do you prevent it?</b></summary>

Many requests hit an expired hot key at the same time and all query the database. Prevent with a lock (`SETNX`) so one request rebuilds the cache, stale-while-revalidate, or randomized TTLs.
</details>

<details>
<summary><b>12. What is pub/sub in Redis?</b></summary>

A messaging pattern where publishers send messages to channels and subscribers receive them. Used for real-time notifications and scaling Socket.IO. Messages are fire-and-forget (not persisted) — use Redis Streams or a queue if you need durability.
</details>

---

## 14. Testing

### 14.1 Testing pyramid ✅

```
        ▲  E2E (few, slow, expensive)        Playwright / Cypress
       ▲▲▲  Integration (API + DB)           Supertest + mongodb-memory-server
     ▲▲▲▲▲▲  Unit (many, fast, cheap)        Vitest / Jest
```

- **Unit tests** — one function/component in isolation, dependencies mocked.
- **Integration tests** — several units together (route → controller → service → DB).
- **E2E tests** — the whole app through a real browser.

### 14.2 Unit testing with Vitest ✅

```bash
pnpm add -D vitest @vitest/coverage-v8
```

```ts
// src/utils/slugify.test.ts
import { describe, it, expect } from "vitest";
import { slugify } from "./slugify.js";

describe("slugify", () => {
  it("lowercases and replaces spaces with hyphens", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("removes special characters", () => {
    expect(slugify("Hello, World! 2024")).toBe("hello-world-2024");
  });

  it("trims leading and trailing hyphens", () => {
    expect(slugify("  --Hello--  ")).toBe("hello");
  });
});
```

```json
// package.json
"scripts": {
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage"
}
```

### 14.3 API testing with Supertest ✅

```bash
pnpm add -D supertest @types/supertest mongodb-memory-server
```

```ts
// tests/tasks.test.ts
import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { app } from "../src/app.js";
import { TaskModel } from "../src/models/task.model.js";

let mongo: MongoMemoryServer;
let token: string;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());

  const res = await request(app).post("/api/v1/auth/register").send({
    name: "Test User",
    email: "test@example.com",
    password: "password123",
  });
  token = res.body.data.accessToken;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(async () => {
  await TaskModel.deleteMany({});
});

describe("POST /api/v1/tasks", () => {
  it("creates a task for an authenticated user", async () => {
    const res = await request(app)
      .post("/api/v1/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Write tests" });

    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe("Write tests");
    expect(res.body.data.status).toBe("todo");
  });

  it("rejects unauthenticated requests", async () => {
    const res = await request(app).post("/api/v1/tasks").send({ title: "x" });
    expect(res.status).toBe(401);
  });

  it("rejects invalid input", async () => {
    const res = await request(app)
      .post("/api/v1/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "" });
    expect(res.status).toBe(400);
  });
});
```

### 14.4 Component testing with React Testing Library ✅

```tsx
// src/components/TodoForm.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { TodoForm } from "./TodoForm";

describe("TodoForm", () => {
  it("calls onAdd with the trimmed value and clears the input", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<TodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText(/new todo/i);
    await user.type(input, "  Buy milk  ");
    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(onAdd).toHaveBeenCalledWith("Buy milk");
    expect(input).toHaveValue("");
  });

  it("disables the button when the input is empty", () => {
    render(<TodoForm onAdd={vi.fn()} />);
    expect(screen.getByRole("button", { name: /add/i })).toBeDisabled();
  });
});
```

### 14.5 Mocking ✅

```ts
import { vi } from "vitest";

// Mock a module
vi.mock("../utils/email.js", () => ({
  sendEmail: vi.fn().mockResolvedValue(undefined),
}));

// Spy on a method
const spy = vi.spyOn(console, "error").mockImplementation(() => {});

// Mock fetch
vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
  ok: true,
  json: async () => ({ id: 1, name: "Ali" }),
}));

// Fake timers
vi.useFakeTimers();
const fn = vi.fn();
setTimeout(fn, 1000);
vi.advanceTimersByTime(1000);
expect(fn).toHaveBeenCalled();
vi.useRealTimers();
```

### 14.6 End-to-end testing with Playwright ✅

```bash
pnpm add -D @playwright/test
npx playwright install
```

```ts
// e2e/auth.spec.ts
import { test, expect } from "@playwright/test";

test("user can register and see the dashboard", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Name").fill("Test User");
  await page.getByLabel("Email").fill(`test${Date.now()}@example.com`);
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: /create account/i }).click();

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
});
```

### 14.7 Postman / Thunder Client ✅

- Collections organized by resource, environments for `baseUrl` and tokens.
- **Tests** tab with assertions: `pm.response.to.have.status(201)`, `pm.expect(pm.response.json().data.title).to.eql("x")`.
- Save tokens from login into environment variables: `pm.environment.set("token", pm.response.json().data.accessToken)`.
- Use collections for manual exploration and share them with the team.

### 14.8 Test-driven development (TDD) ✅

1. **Red** — write a failing test for the next small behavior.
2. **Green** — write the simplest code to make it pass.
3. **Refactor** — clean up while keeping tests green.

TDD works best for pure functions, business rules, and bug fixes (write a test that reproduces the bug first).

### 14.9 Test coverage ✅

```bash
pnpm test:coverage
```

Coverage shows which lines/branches are executed — it's a **guide**, not a goal. Aim for high coverage on business logic and critical paths; 100% coverage with weak assertions means nothing.

### 🛠 Testing Exercises

1. Write unit tests for all functions in your `utils.js` library from §3.
2. Write integration tests for the full auth flow: register → login → refresh → logout.
3. Write RTL tests for the Todo app: add, toggle, delete, filter, empty state.
4. Write a Playwright E2E test for login → create task → mark complete → logout.
5. Add a GitHub Actions workflow that runs tests on every push.

### 🧠 Testing Interview Questions

<details>
<summary><b>1. What is the testing pyramid?</b></summary>

A guideline for test distribution: many fast unit tests at the base, fewer integration tests in the middle, and a small number of slow E2E tests at the top. It balances confidence, speed, and maintenance cost.
</details>

<details>
<summary><b>2. What is the difference between unit, integration, and E2E tests?</b></summary>

Unit tests isolate a single function/component with dependencies mocked. Integration tests verify multiple parts working together (e.g. API route + database). E2E tests drive the real application through a browser like a user.
</details>

<details>
<summary><b>3. What is mocking and when should you use it?</b></summary>

Replacing real dependencies with controlled fakes (functions, modules, network) to isolate the code under test and make tests fast and deterministic. Mock external services (email, payments, third-party APIs), not the code you're testing.
</details>

<details>
<summary><b>4. What is TDD?</b></summary>

Test-Driven Development: write a failing test first (red), write minimal code to pass (green), then refactor. It produces better-designed, well-tested code and prevents regressions.
</details>

<details>
<summary><b>5. How do you test an Express API?</b></summary>

Use Supertest against the exported `app` (without listening on a port) and an in-memory MongoDB (`mongodb-memory-server`). Test status codes, response bodies, auth, validation errors, and database side effects.
</details>

<details>
<summary><b>6. How do you test React components?</b></summary>

With React Testing Library: render the component, interact through user events (`userEvent`), and assert on what the user sees (`getByRole`, `getByText`). Avoid testing implementation details like internal state.
</details>

<details>
<summary><b>7. What is test coverage and is 100% coverage good?</b></summary>

Coverage measures the percentage of code executed by tests. High coverage is not the goal — meaningful assertions are. 100% coverage with no assertions proves nothing; 80% coverage of critical paths with strong assertions is valuable.
</details>

<details>
<summary><b>8. What is a flaky test?</b></summary>

A test that passes and fails intermittently, usually due to timing, shared state, network calls, or test order dependence. Fix by removing real timers/network, isolating state, and making tests deterministic.
</details>

<details>
<summary><b>9. What is the difference between `vi.fn()`, `vi.spyOn()`, and `vi.mock()`?</b></summary>

`vi.fn()` creates a new mock function. `vi.spyOn(obj, "method")` wraps an existing method to observe calls while keeping its implementation (unless mocked). `vi.mock("module")` replaces an entire module with mocks.
</details>

<details>
<summary><b>10. How do you test authentication-protected endpoints?</b></summary>

Register or log in a test user in `beforeAll`, capture the access token, and send it in the `Authorization` header. Also test the negative cases: missing token (401), invalid token (401), wrong role (403), and accessing another user's resource (404/403).
</details>

---

## 15. Deployment & DevOps

### 15.1 Linux fundamentals ✅

```bash
# Navigation & files
pwd                       # current directory
ls -la                    # list all files with details
cd /var/www/app           # change directory
mkdir -p uploads/images   # create nested directories
cp -r src backup/         # copy recursively
mv old.txt new.txt        # move/rename
rm -rf dist               # remove recursively (⚠️ careful)
touch .env                # create empty file
cat .env                  # print file
less /var/log/nginx/error.log
tail -f app.log           # follow a log file
head -n 20 file.txt
grep -r "MONGO_URI" .     # search inside files
find . -name "*.log"      # find files
chmod +x deploy.sh        # make executable
chown -R ubuntu:ubuntu /var/www/app
df -h                     # disk usage
free -m                   # memory usage
top / htop                # processes
ps aux | grep node        # find node processes
kill -9 <pid>             # force kill
```

### 15.2 Ubuntu server setup ✅

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 22 LTS via NodeSource
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs git nginx

# Install PM2 globally
sudo npm install -g pm2

# Create a non-root user (if needed)
sudo adduser deploy
sudo usermod -aG sudo deploy
```

### 15.3 SSH ✅

```bash
# Generate a key pair locally
ssh-keygen -t ed25519 -C "you@example.com"

# Copy public key to the server
ssh-copy-id ubuntu@<server-ip>

# Connect
ssh -i ~/.ssh/mern-key.pem ubuntu@<server-ip>

# ~/.ssh/config for easy access
Host mern-prod
  HostName 13.234.56.78
  User ubuntu
  IdentityFile ~/.ssh/mern-key.pem
```

> ⚠️ Never commit private keys. Restrict permissions: `chmod 600 ~/.ssh/mern-key.pem`.

### 15.4 Environment variables in production ✅

- Never commit `.env`. Create it on the server or inject via the platform.
- Validate at startup with Zod and crash if required variables are missing.
- Use different secrets per environment (dev/staging/prod).
- Rotate secrets after any suspected leak.

```ts
// src/config/env.ts
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(5000),
  MONGO_URI: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  CLIENT_URL: z.string().url(),
  REDIS_URL: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
  process.exit(1);
}
export const env = parsed.data;
```

### 15.5 Nginx as a reverse proxy ✅

Nginx receives traffic on ports 80/443, serves the React build as static files, and forwards `/api` to the Node process on port 5000.

```nginx
# /etc/nginx/sites-available/mern-app
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # React build
    root /var/www/mern-app/client/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;   # SPA fallback
    }

    # API proxy
    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;   # WebSockets
        proxy_set_header Connection "upgrade";
    }

    # Static uploads
    location /uploads/ {
        alias /var/www/mern-app/server/uploads/;
        expires 30d;
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
```

```bash
sudo ln -s /etc/nginx/sites-available/mern-app /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### 15.6 PM2 process manager ✅

```bash
# Start the API
pm2 start dist/server.js --name mern-api

# Cluster mode (uses all CPU cores)
pm2 start dist/server.js --name mern-api -i max

# Useful commands
pm2 list
pm2 logs mern-api
pm2 restart mern-api
pm2 stop mern-api
pm2 delete mern-api
pm2 monit

# Auto-start on reboot
pm2 startup
pm2 save
```

```js
// ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: "mern-api",
      script: "dist/server.js",
      instances: "max",
      exec_mode: "cluster",
      env: { NODE_ENV: "production" },
      max_memory_restart: "500M",
      error_file: "logs/error.log",
      out_file: "logs/out.log",
    },
  ],
};
```

### 15.7 Docker ✅

```dockerfile
# server/Dockerfile — multi-stage build
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
EXPOSE 5000
CMD ["node", "dist/server.js"]
```

```dockerfile
# client/Dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

```bash
docker build -t mern-api ./server
docker run -d --name api -p 5000:5000 --env-file .env mern-api
docker logs -f api
docker exec -it api sh
docker ps
docker images
docker system prune -af
```

### 15.8 Docker Compose ✅

```yaml
# docker-compose.yml
services:
  api:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      PORT: 5000
      MONGO_URI: mongodb://mongo:27017/mern_app
      REDIS_URL: redis://redis:6379
      JWT_ACCESS_SECRET: ${JWT_ACCESS_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
      CLIENT_URL: http://localhost:8080
    depends_on:
      - mongo
      - redis
    restart: unless-stopped

  client:
    build: ./client
    ports:
      - "8080:80"
    depends_on:
      - api

  mongo:
    image: mongo:7
    volumes:
      - mongo-data:/data/db
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    restart: unless-stopped

volumes:
  mongo-data:
```

```bash
docker compose up -d --build
docker compose logs -f api
docker compose down
docker compose down -v   # also remove volumes (⚠️ deletes data)
```

### 15.9 CI/CD with GitHub Actions ✅

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
          cache-dependency-path: |
            server/package-lock.json
            client/package-lock.json

      - name: Install server deps
        working-directory: server
        run: npm ci

      - name: Typecheck & test server
        working-directory: server
        run: |
          npx tsc --noEmit
          npm test

      - name: Install client deps
        working-directory: client
        run: npm ci

      - name: Build client
        working-directory: client
        run: npm run build
```

```yaml
# .github/workflows/deploy.yml — deploy API to a VPS over SSH
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    needs: []
    steps:
      - name: Deploy over SSH
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.SSH_HOST }}
          username: ${{ secrets.SSH_USER }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /var/www/mern-app
            git pull origin main
            cd server && npm ci && npm run build
            pm2 reload mern-api
            cd ../client && npm ci && npm run build
```

Store `SSH_HOST`, `SSH_USER`, `SSH_KEY` in **GitHub → Settings → Secrets and variables → Actions**.

### 15.10 AWS fundamentals ✅

| Service | Purpose | MERN use |
| --- | --- | --- |
| **EC2** | Virtual servers | Host API + Nginx + PM2 |
| **S3** | Object storage | Uploads, backups, static assets |
| **RDS** | Managed databases | Not for MongoDB — use **MongoDB Atlas** |
| **IAM** | Users, roles, permissions | Least-privilege access keys |
| **VPC** | Isolated network | Security groups, subnets |
| **CloudFront** | CDN | Serve SPA + S3 assets globally |
| **Route 53** | DNS | Domain → server IP |
| **Certificate Manager** | Free SSL | HTTPS certificates |
| **CloudWatch** | Logs & metrics | Monitoring |
| **Secrets Manager** | Secret storage | DB URIs, JWT secrets |

> MongoDB on AWS: use **MongoDB Atlas** (managed, free tier available) rather than self-hosting on EC2. RDS is for SQL databases.

### 15.11 Deploying a MERN app to AWS EC2 (step by step) ✅

1. **Launch EC2** — Ubuntu 22.04/24.04, t2.micro/t3.small, create/download a key pair.
2. **Security group** — allow SSH (22) from your IP, HTTP (80), HTTPS (443). Do **not** expose 5000 or 27017 publicly.
3. **SSH in** and install Node, Git, Nginx, PM2 (§15.2).
4. **Create MongoDB Atlas** cluster (free M0), add the EC2 public IP to Network Access, create a DB user, copy the connection string.
5. **Clone the repo** to `/var/www/mern-app`.
6. **Configure `.env`** on the server with the Atlas URI, secrets, and `CLIENT_URL=https://yourdomain.com`.
7. **Build & start the API** with PM2 (`pm2 start dist/server.js --name mern-api -i max`, `pm2 save`, `pm2 startup`).
8. **Build the client** (`npm run build`) and point Nginx `root` to `client/dist`.
9. **Configure Nginx** (§15.5), enable the site, `nginx -t`, reload.
10. **Domain** — create an A record at Route 53 (or your registrar) pointing to the EC2 public IP.
11. **SSL** — `sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com`. Certbot auto-renews.
12. **Verify** — `https://yourdomain.com` loads, `/api/health` responds, login works, WebSockets connect.
13. **Monitoring** — CloudWatch alarms, PM2 logs, Atlas alerts, uptime check.

### 15.12 SSL certificates ✅

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot renew --dry-run
```

Let's Encrypt certificates are free and valid for 90 days; Certbot renews them automatically via a systemd timer.

### 15.13 Production logging & monitoring ✅

- **PM2 logs** → `pm2 logs`, or ship to CloudWatch/Papertrail.
- **Structured JSON logs** with Pino + request IDs.
- **Error tracking** — Sentry (`@sentry/node`, `@sentry/react`).
- **Uptime** — UptimeRobot / Better Stack hitting `/health`.
- **Metrics** — response time, error rate, memory, CPU, event loop lag.
- **Database** — Atlas alerts for slow queries, connections, disk.
- **Alerts** — notify Slack/email on error spikes or downtime.

### 15.14 Deployment troubleshooting ✅

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| 502 Bad Gateway | API not running or wrong port | `pm2 list`, `pm2 logs`, check `proxy_pass` port |
| CORS error | `CLIENT_URL` mismatch or missing `credentials` | Set exact origin, `credentials: true` on both sides |
| Cookies not set | `secure: true` over HTTP, or `sameSite` mismatch | Use HTTPS; `sameSite: "lax"` for same-site |
| Blank page after refresh | SPA fallback missing | `try_files $uri /index.html;` |
| `MongoServerSelectionError` | Atlas IP allowlist / wrong URI | Add server IP in Atlas Network Access |
| Env vars undefined | `.env` not loaded or PM2 cached env | `pm2 restart --update-env` |
| WebSocket fails | Nginx missing upgrade headers | Add `Upgrade`/`Connection` headers |
| Build fails on server | Out of memory | Add swap or build in CI |
| Slow API | Missing indexes / N+1 | `explain()`, add indexes, cache |

### 🛠 DevOps Exercises

1. Dockerize the MERN app with a multi-stage Dockerfile and `docker-compose.yml`.
2. Write a GitHub Actions workflow that runs typecheck + tests on every PR.
3. Deploy the API to an EC2 instance with PM2 + Nginx + Certbot.
4. Add a `/health` endpoint that checks MongoDB and Redis connectivity.
5. Configure a deploy workflow that pulls, builds, and reloads PM2 on push to `main`.

### 🧠 DevOps Interview Questions

<details>
<summary><b>1. What is the difference between Docker and a virtual machine?</b></summary>

A VM virtualizes hardware and runs a full OS (heavy, slow to boot). Docker containers share the host OS kernel and package only the app + dependencies (lightweight, fast, portable).
</details>

<details>
<summary><b>2. What is a Dockerfile vs Docker Compose?</b></summary>

A Dockerfile is a recipe to build a single image. Docker Compose defines and runs multiple containers (API, client, MongoDB, Redis) together with networking and volumes.
</details>

<details>
<summary><b>3. What is a multi-stage Docker build?</b></summary>

A Dockerfile with multiple `FROM` stages: one stage installs dependencies and builds the app, the final stage copies only the build output and production dependencies. It produces a much smaller, more secure image.
</details>

<details>
<summary><b>4. What is Nginx and why use it in front of Node?</b></summary>

A reverse proxy and web server. It serves static files efficiently, terminates SSL, handles gzip, buffers slow clients, load-balances multiple Node instances, and proxies `/api` to the Node process.
</details>

<details>
<summary><b>5. What is PM2 and why use it?</b></summary>

A Node.js process manager that keeps apps alive (auto-restart on crash), runs them in cluster mode across CPU cores, manages logs, and restarts on reboot.
</details>

<details>
<summary><b>6. What is CI/CD?</b></summary>

Continuous Integration: automatically build and test every change. Continuous Deployment/Delivery: automatically release tested changes to staging/production. Implemented with GitHub Actions, GitLab CI, Jenkins, etc.
</details>

<details>
<summary><b>7. How do you manage secrets in production?</b></summary>

Environment variables injected by the platform, AWS Secrets Manager, or GitHub Actions secrets for CI. Never commit them; validate at startup; rotate regularly; use least-privilege IAM.
</details>

<details>
<summary><b>8. What is a reverse proxy?</b></summary>

A server that sits in front of backend servers and forwards client requests to them. It hides internal topology, handles SSL, caching, compression, and load balancing.
</details>

<details>
<summary><b>9. How do you deploy a MERN app to AWS?</b></summary>

EC2 for the API (PM2 + Nginx), S3 + CloudFront for static assets (optional), MongoDB Atlas for the database, Route 53 for DNS, Certificate Manager/Certbot for SSL, CloudWatch for monitoring, and GitHub Actions for CI/CD.
</details>

<details>
<summary><b>10. What is the difference between horizontal and vertical scaling?</b></summary>

Vertical scaling = bigger server (more CPU/RAM). Horizontal scaling = more servers behind a load balancer. Horizontal is more resilient and is how Node apps scale (stateless API + shared DB/Redis).
</details>

<details>
<summary><b>11. How do you achieve zero-downtime deployment?</b></summary>

Run multiple instances behind a load balancer, deploy new instances, health-check them, then switch traffic (rolling or blue-green deployment). PM2 cluster `reload` restarts workers one by one.
</details>

<details>
<summary><b>12. What is a health check endpoint?</b></summary>

An endpoint like `GET /health` that reports whether the service and its dependencies (DB, Redis) are reachable. Load balancers, orchestrators, and uptime monitors use it to route traffic and trigger alerts.
</details>

---

## 16. 10 Real-World MERN Projects

> Build these in order. Each one reuses the architecture from the previous one and adds new skills. Every project should be deployed, tested, and documented.

### 16.0 Shared project template (applies to all 10)

**Folder structure**

```
project/
├── client/
│   └── src/
│       ├── components/ui/        # Button, Input, Modal, Spinner
│       ├── features/<domain>/    # components, hooks, api, types
│       ├── hooks/
│       ├── lib/                  # api.ts (axios), utils.ts
│       ├── pages/
│       ├── routes/               # router, ProtectedRoute
│       └── main.tsx
├── server/
│   └── src/
│       ├── config/               # env.ts, db.ts
│       ├── controllers/
│       ├── middleware/           # auth, validate, error
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/                # AppError, tokens, email
│       ├── app.ts
│       └── server.ts
├── docker-compose.yml
├── .github/workflows/ci.yml
└── README.md
```

**Backend architecture:** Route → Middleware (auth, validate) → Controller → Service → Model → MongoDB. Errors flow to one error middleware. Responses always `{ success, data | message, meta? }`.

**Validation:** Zod schemas in `server/src/validation/*.ts`, applied with a `validate(schema)` middleware. The same schemas can be shared with the client.

**Authorization:** `requireAuth` on every protected route; ownership checks in services (`{ _id, owner: userId }`); `requireRole`/`requirePermission` for admin routes.

**Testing:** Vitest unit tests for services/utils, Supertest integration tests for every endpoint (happy path + 401 + 403 + 400 + 404), RTL tests for critical components, one Playwright E2E for the main flow.

**Deployment:** Docker Compose locally; EC2 + PM2 + Nginx + Atlas + Certbot in production; GitHub Actions for CI.

**README template:** description, screenshots, features, tech stack, architecture diagram, env vars, local setup, API endpoints table, testing, deployment, what I learned, future improvements.

---

### 16.1 Task Management Application

**Requirements:** Users manage personal tasks with statuses, priorities, due dates, and tags.

**Features:** register/login/logout · CRUD tasks · status board (todo / in progress / done) · priority & due date · tags · search, filter, sort · pagination · dashboard stats · dark mode.

**Schema**

```ts
// Task
{
  title: String (required, 2–120),
  description: String (max 2000),
  status: "todo" | "in-progress" | "done" (default "todo"),
  priority: 1–5 (default 3),
  dueDate: Date | null,
  tags: [String],
  owner: ObjectId → User (required, indexed),
  completedAt: Date | null,
  timestamps: true
}
// Index: { owner: 1, status: 1, createdAt: -1 }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/v1/tasks?page&limit&status&search&sort` | ✅ | list own tasks |
| POST | `/api/v1/tasks` | ✅ | create task |
| GET | `/api/v1/tasks/:id` | ✅ owner | get one |
| PATCH | `/api/v1/tasks/:id` | ✅ owner | update fields |
| DELETE | `/api/v1/tasks/:id` | ✅ owner | delete |
| GET | `/api/v1/tasks/stats` | ✅ | counts by status |

**Frontend components:** `TaskBoard`, `TaskColumn`, `TaskCard`, `TaskFormModal`, `TaskFilters`, `StatsCards`, `EmptyState`.

**Key challenges:** optimistic status updates, debounced search, URL-synced filters (`useSearchParams`).

**Testing:** service unit tests for status transitions; integration tests for ownership (user B cannot read user A's task → 404).

---

### 16.2 Blog Application

**Requirements:** Multi-author blogging platform with rich content, comments, and likes.

**Features:** register/login · author profiles · create/edit/delete posts (draft/published) · markdown editor with preview · cover image upload · tags & categories · comments (nested or flat) · likes · search · pagination · reading time · SEO-friendly slugs.

**Schema**

```ts
// Post
{ title, slug (unique, indexed), content (markdown), excerpt, coverImage, tags: [String],
  status: "draft" | "published", author: ObjectId → User, views: Number,
  likes: [ObjectId → User], publishedAt: Date, timestamps: true }
// Index: { slug: 1 }, { author: 1, createdAt: -1 }, { tags: 1 }, text index on title+content

// Comment
{ post: ObjectId → Post, author: ObjectId → User, content, parent: ObjectId | null, timestamps: true }
// Index: { post: 1, createdAt: -1 }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/v1/posts?page&tag&search&author` | — | published posts |
| GET | `/api/v1/posts/:slug` | — | post + author + comments count |
| POST | `/api/v1/posts` | ✅ | create (draft) |
| PATCH | `/api/v1/posts/:id` | ✅ author | update |
| DELETE | `/api/v1/posts/:id` | ✅ author/admin | delete |
| POST | `/api/v1/posts/:id/like` | ✅ | toggle like |
| GET/POST | `/api/v1/posts/:id/comments` | — / ✅ | list / add comment |
| DELETE | `/api/v1/comments/:id` | ✅ author/admin | delete comment |
| POST | `/api/v1/uploads/cover` | ✅ | image upload |

**Frontend components:** `PostCard`, `PostEditor` (markdown + preview tabs), `CommentList`, `CommentForm`, `TagFilter`, `AuthorBadge`, `LikeButton`.

**Key challenges:** slug generation & uniqueness, sanitizing markdown HTML (DOMPurify), draft visibility rules (only author sees drafts).

**Testing:** slug uniqueness, draft not visible to others (404), like toggle idempotency.

---

### 16.3 Authentication System (standalone)

**Requirements:** A production-grade auth service you can reuse in every other project.

**Features:** register · login · logout · refresh token rotation · email verification · forgot/reset password · change password · update profile · avatar upload · RBAC (`user`, `admin`) · admin user list · "logout all devices" · rate limiting · account lockout.

**Schema**

```ts
// User
{ name, email (unique), password (select:false), role, isVerified, verificationToken,
  resetPasswordToken, resetPasswordExpires, refreshTokenHash, tokenVersion, avatar,
  failedLoginAttempts, lockUntil, timestamps: true }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | — | create account |
| POST | `/auth/login` | — | login (sets refresh cookie) |
| POST | `/auth/refresh` | cookie | new access token |
| POST | `/auth/logout` | cookie | revoke refresh token |
| POST | `/auth/logout-all` | ✅ | bump tokenVersion |
| GET | `/auth/me` | ✅ | current user |
| PATCH | `/auth/me` | ✅ | update profile |
| PATCH | `/auth/change-password` | ✅ | change password |
| POST | `/auth/forgot-password` | — | send reset email |
| POST | `/auth/reset-password/:token` | — | set new password |
| GET | `/auth/verify-email/:token` | — | verify email |
| GET | `/admin/users` | admin | list users |
| PATCH | `/admin/users/:id/role` | admin | change role |

**Frontend:** `AuthProvider`, `useAuth`, `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `ResetPasswordPage`, `VerifyEmailPage`, `ProtectedRoute`, `RoleGate`, `ProfilePage`.

**Testing:** full flow integration tests; token reuse detection; expired token handling; rate limit returns 429.

---

### 16.4 E-commerce Application

**Requirements:** Product catalog, cart, checkout, orders, and admin product management.

**Features:** product listing with filters (category, price range, rating, search) · product detail with image gallery · reviews & ratings · cart (guest + logged-in) · wishlist · checkout with address · order history · order status tracking · admin: products CRUD, orders management, dashboard · Stripe checkout (optional).

**Schema**

```ts
// Product
{ name, slug, description, price (cents), compareAtPrice, images: [String], category,
  stock, ratings: { avg: Number, count: Number }, attributes: Map, isActive, timestamps }
// Index: { category: 1, price: 1 }, { slug: 1 }, text index on name+description

// Cart
{ user: ObjectId → User (unique), items: [{ product: ObjectId → Product, quantity, price }], updatedAt }

// Order
{ user: ObjectId → User, items: [{ product, name, price, quantity, image }],
  shippingAddress: { line1, city, country, postalCode, phone },
  subtotal, shipping, total, status: "pending" | "paid" | "shipped" | "delivered" | "cancelled",
  paymentIntentId, timestamps: true }
// Index: { user: 1, createdAt: -1 }, { status: 1 }

// Review
{ product: ObjectId → Product, user: ObjectId → User, rating: 1–5, comment, timestamps }
// Unique index: { product: 1, user: 1 }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/products?category&minPrice&maxPrice&search&sort&page` | — | catalog |
| GET | `/products/:slug` | — | detail + reviews |
| POST | `/products` | admin | create |
| PATCH | `/products/:id` | admin | update |
| DELETE | `/products/:id` | admin | soft delete |
| GET/POST/PATCH/DELETE | `/cart` | ✅ | manage cart |
| POST | `/orders` | ✅ | create order (server recomputes totals!) |
| GET | `/orders` | ✅ | own orders |
| GET | `/orders/:id` | ✅ owner/admin | order detail |
| PATCH | `/orders/:id/status` | admin | update status |
| POST | `/products/:id/reviews` | ✅ | add review |

**Frontend:** `ProductGrid`, `ProductCard`, `FilterSidebar`, `ProductGallery`, `CartDrawer`, `CheckoutForm`, `OrderSummary`, `OrderCard`, `ReviewList`, `AdminProductTable`.

**Key challenges:** **never trust client prices** — recompute totals from DB prices; stock decrement atomically (`findOneAndUpdate({ stock: { $gte: qty } }, { $inc: { stock: -qty } })`); cart merge on login.

**Testing:** price tampering rejected, out-of-stock rejected, order ownership enforced, review uniqueness.

---

### 16.5 Admin Dashboard

**Requirements:** Analytics dashboard for managing users, content, and system health.

**Features:** login (admin only) · KPI cards (users, revenue, orders, growth) · charts (line, bar, pie) · user management (search, filter, ban/unban, role change) · content moderation queue · activity log · date range filter · export CSV · dark mode · responsive sidebar layout.

**Schema**

```ts
// ActivityLog
{ actor: ObjectId → User, action: String, entity: String, entityId: ObjectId,
  metadata: Mixed, ip: String, timestamps: true }
// Index: { createdAt: -1 }, { actor: 1 }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/admin/stats?from&to` | admin | KPIs + chart series (aggregation) |
| GET | `/admin/users?search&role&page` | admin | user list |
| PATCH | `/admin/users/:id/ban` | admin | ban/unban |
| PATCH | `/admin/users/:id/role` | admin | change role |
| GET | `/admin/activity?page` | admin | audit log |
| GET | `/admin/export/users.csv` | admin | CSV stream |

**Frontend:** `DashboardLayout`, `Sidebar`, `KpiCard`, `RevenueChart`, `UsersTable`, `DateRangePicker`, `ActivityFeed`.

**Key challenges:** aggregation pipelines for time-series stats (`$group` by day), streaming CSV, role guard on both client and server.

**Testing:** non-admin gets 403, aggregation returns correct totals for seeded data.

---

### 16.6 Real-Time Chat Application

**Requirements:** 1-to-1 and group chat with instant messaging.

**Features:** register/login · user search · 1-to-1 and group conversations · real-time messages (Socket.IO) · online/offline presence · typing indicators · read receipts · unread counts · message history with pagination · image attachments · notifications.

**Schema**

```ts
// Conversation
{ participants: [ObjectId → User], isGroup: Boolean, name: String, admin: ObjectId → User,
  lastMessage: ObjectId → Message, timestamps: true }
// Index: { participants: 1 }

// Message
{ conversation: ObjectId → Conversation, sender: ObjectId → User, text: String,
  attachments: [String], readBy: [ObjectId → User], timestamps: true }
// Index: { conversation: 1, createdAt: -1 }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/conversations` | ✅ | own conversations |
| POST | `/conversations` | ✅ | create 1-to-1 or group |
| GET | `/conversations/:id/messages?before&limit` | ✅ member | history |
| POST | `/conversations/:id/messages` | ✅ member | send (also emits socket event) |
| PATCH | `/conversations/:id/read` | ✅ member | mark read |

**Socket events:** `chat:join`, `chat:message`, `chat:typing`, `chat:read`, `presence:online`, `presence:offline`.

**Frontend:** `ChatLayout`, `ConversationList`, `ChatWindow`, `MessageBubble`, `MessageInput`, `TypingIndicator`, `PresenceDot`, `NewChatModal`.

**Key challenges:** authenticate the socket handshake, authorize room membership, paginate history, deduplicate optimistic messages, scale with Redis adapter.

**Testing:** socket integration tests with `socket.io-client`; membership authorization (non-member cannot read messages).

---

### 16.7 Inventory Management System

**Requirements:** Track products, stock levels, suppliers, and stock movements.

**Features:** product & SKU management · categories & suppliers · stock in/out with reason & reference · low-stock alerts · stock history/audit trail · barcode/QR field · reports (valuation, movement) · role-based access (admin, manager, staff) · CSV import/export.

**Schema**

```ts
// Product
{ sku (unique), name, category: ObjectId → Category, supplier: ObjectId → Supplier,
  costPrice, sellingPrice, quantity, reorderLevel, unit, barcode, isActive, timestamps }
// Index: { sku: 1 }, { category: 1 }, { quantity: 1 }

// StockMovement
{ product: ObjectId → Product, type: "in" | "out" | "adjustment", quantity,
  reason, reference, performedBy: ObjectId → User, balanceAfter: Number, timestamps: true }
// Index: { product: 1, createdAt: -1 }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET/POST/PATCH/DELETE | `/products` | staff+ | CRUD |
| POST | `/products/:id/stock-in` | staff+ | add stock (transaction) |
| POST | `/products/:id/stock-out` | staff+ | remove stock (transaction, no negative) |
| GET | `/products/:id/movements` | staff+ | history |
| GET | `/reports/valuation` | manager+ | total stock value |
| GET | `/reports/low-stock` | staff+ | items below reorder level |
| POST | `/products/import` | admin | CSV import |

**Key challenges:** atomic stock updates with transactions, preventing negative stock, audit trail for every change, concurrency (two stock-outs at once).

**Testing:** concurrent stock-out cannot go negative; movement history matches balance; staff cannot delete products.

---

### 16.8 Employee Management System

**Requirements:** HR system for employees, attendance, leave, and payroll basics.

**Features:** employee profiles & documents · departments & designations · attendance check-in/out · leave requests with approval workflow · leave balances · payroll summary · role-based access (admin, HR, employee) · reports · dashboard.

**Schema**

```ts
// Employee
{ user: ObjectId → User, employeeId (unique), department: ObjectId → Department,
  designation, joinDate, salary, manager: ObjectId → Employee, status: "active" | "on-leave" | "terminated",
  documents: [{ name, url }], timestamps }

// Attendance
{ employee: ObjectId → Employee, date: Date (start of day), checkIn: Date, checkOut: Date, status }
// Unique index: { employee: 1, date: 1 }

// LeaveRequest
{ employee: ObjectId → Employee, type: "annual" | "sick" | "unpaid", from: Date, to: Date,
  days: Number, reason, status: "pending" | "approved" | "rejected",
  reviewedBy: ObjectId → Employee, reviewNote, timestamps }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET/POST/PATCH | `/employees` | HR/admin | manage employees |
| GET | `/employees/me` | employee | own profile |
| POST | `/attendance/check-in` | employee | check in |
| POST | `/attendance/check-out` | employee | check out |
| GET | `/attendance/me?month` | employee | own attendance |
| POST | `/leaves` | employee | request leave |
| GET | `/leaves?status` | HR/admin | review queue |
| PATCH | `/leaves/:id/approve` | HR/admin | approve/reject |
| GET | `/payroll/summary?month` | admin | payroll totals |

**Key challenges:** date normalization (timezone-safe day keys), leave balance calculation, approval workflow state machine, preventing duplicate attendance.

**Testing:** cannot check in twice on the same day; leave days computed correctly across weekends; employee cannot approve own leave.

---

### 16.9 SaaS Subscription Application

**Requirements:** Multi-tenant SaaS starter with plans, subscriptions, and usage limits.

**Features:** organizations (tenants) with members & roles (owner, admin, member) · plans (Free, Pro, Team) · Stripe Checkout & Billing Portal · subscription status & webhooks · feature gating & usage limits (e.g. 3 projects on Free) · invite members by email · audit log · admin plan management.

**Schema**

```ts
// Organization
{ name, slug (unique), owner: ObjectId → User, plan: "free" | "pro" | "team",
  stripeCustomerId, stripeSubscriptionId, subscriptionStatus, currentPeriodEnd,
  usage: { projects: Number, members: Number }, timestamps }

// Membership
{ organization: ObjectId → Organization, user: ObjectId → User, role: "owner" | "admin" | "member" }
// Unique index: { organization: 1, user: 1 }

// Invitation
{ organization, email, role, token (hashed), expiresAt, invitedBy, status }
```

**API endpoints**

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/organizations` | ✅ | create org (owner) |
| GET | `/organizations/:slug` | member | org details + plan |
| POST | `/organizations/:slug/invites` | admin | invite member |
| POST | `/invites/:token/accept` | ✅ | accept invite |
| POST | `/billing/checkout` | owner | Stripe Checkout session |
| POST | `/billing/portal` | owner | Stripe Billing Portal |
| POST | `/webhooks/stripe` | signature | subscription events |
| GET | `/projects` | member | list (enforce plan limit) |

**Key challenges:** **verify Stripe webhook signatures**, make webhook handling idempotent, enforce limits server-side, never trust the client's plan, handle subscription cancellation/downgrade.

**Testing:** webhook signature verification, duplicate webhook idempotency, plan limit enforcement (Free user creating 4th project → 403).

---

### 16.10 Full-Stack Project Management Platform

**Requirements:** A Jira/Trello-style platform combining everything: workspaces, projects, boards, tasks, comments, real-time updates, notifications, and analytics.

**Features:** workspaces & projects · kanban board with drag-and-drop · task detail (assignee, priority, labels, due date, checklist, attachments) · comments & @mentions · activity feed · real-time updates via Socket.IO · notifications (in-app + email via queue) · search & filters · analytics (burndown, tasks by status) · roles (owner, admin, member, viewer) · dark mode.

**Schema**

```ts
// Workspace { name, slug, owner, members: [{ user, role }], timestamps }
// Project   { workspace, name, key, description, members: [ObjectId], status, timestamps }
// Task      { project, title, description, status: "backlog"|"todo"|"in-progress"|"review"|"done",
//             priority, assignee, reporter, labels: [String], dueDate, order: Number,
//             checklist: [{ text, done }], attachments: [String], timestamps }
//           Index: { project: 1, status: 1, order: 1 }
// Comment   { task, author, text, mentions: [ObjectId], timestamps }
// Activity  { workspace, project, task, actor, action, meta, timestamps }
// Notification { user, type, title, link, read, timestamps }
```

**API endpoints (highlights)**

| Method | Endpoint | Description |
| --- | --- | --- |
| GET/POST | `/workspaces` | list / create |
| GET/POST | `/workspaces/:id/projects` | projects |
| GET | `/projects/:id/tasks?status&assignee&search` | board data |
| POST | `/projects/:id/tasks` | create task |
| PATCH | `/tasks/:id` | update (status, assignee, order) |
| PATCH | `/projects/:id/tasks/reorder` | bulk reorder after drag |
| POST | `/tasks/:id/comments` | comment + notify mentions |
| GET | `/notifications` | own notifications |
| PATCH | `/notifications/:id/read` | mark read |
| GET | `/projects/:id/analytics` | burndown + counts |

**Socket events:** `task:created`, `task:updated`, `task:moved`, `comment:added`, `notification:new`.

**Frontend:** `WorkspaceSwitcher`, `ProjectSidebar`, `KanbanBoard`, `TaskCard`, `TaskDetailDrawer`, `CommentThread`, `ActivityFeed`, `NotificationBell`, `AnalyticsCharts`, `MemberManager`.

**Key challenges:** ordering tasks with fractional indexes or reorder endpoint, optimistic drag-and-drop with rollback, real-time sync across clients, permission checks per workspace role, notification fan-out via BullMQ.

**Testing:** role permissions matrix, reorder consistency, socket event delivery, notification created on mention.

---

### 🛠 Project Section Assignment

Build **at least 4** of these projects (16.1, 16.3, 16.4, and 16.10 recommended). For each: deploy it, write a README with screenshots, and record a 2-minute demo video. These become your portfolio and interview talking points.

---

## 17. Data Structures & Algorithms (100 Problems)

> For MERN interviews, DSA is usually **easy-to-medium** level: arrays, strings, hashmaps, two pointers, sliding window, stacks, recursion, and basic trees. Focus on **patterns**, not memorizing solutions.

### 17.1 Time & space complexity ✅

**Big-O** describes how runtime or memory grows with input size `n`.

| Complexity | Name | Example |
| --- | --- | --- |
| O(1) | constant | array index, hash map lookup |
| O(log n) | logarithmic | binary search, balanced tree |
| O(n) | linear | single loop, `map`/`filter` |
| O(n log n) | linearithmic | efficient sorting, merge sort |
| O(n²) | quadratic | nested loops, bubble sort |
| O(2ⁿ) | exponential | naive subsets, naive recursion |
| O(n!) | factorial | permutations |

**Rules:** drop constants (`O(2n) → O(n)`), drop non-dominant terms (`O(n² + n) → O(n²)`), nested loops multiply, sequential loops add. Space complexity counts extra memory (recursion stack included).

### 17.2 Core patterns with code ✅

#### Hash map (frequency / lookup) — O(n)

```js
// Two Sum — find indices that add to target
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
  return [];
}
```

#### Two pointers — O(n)

```js
// Valid palindrome (ignoring non-alphanumerics)
function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l] !== clean[r]) return false;
    l++; r--;
  }
  return true;
}

// Container with most water
function maxArea(heights) {
  let l = 0, r = heights.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(heights[l], heights[r]) * (r - l));
    if (heights[l] < heights[r]) l++; else r--;
  }
  return best;
}
```

#### Sliding window — O(n)

```js
// Longest substring without repeating characters
function lengthOfLongestSubstring(s) {
  const last = new Map();
  let start = 0, max = 0;
  for (let i = 0; i < s.length; i++) {
    if (last.has(s[i]) && last.get(s[i]) >= start) start = last.get(s[i]) + 1;
    last.set(s[i], i);
    max = Math.max(max, i - start + 1);
  }
  return max;
}

// Minimum size subarray sum >= target
function minSubArrayLen(target, nums) {
  let sum = 0, left = 0, min = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      min = Math.min(min, right - left + 1);
      sum -= nums[left++];
    }
  }
  return min === Infinity ? 0 : min;
}
```

#### Stack — O(n)

```js
// Valid parentheses
function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else stack.push(ch);
  }
  return stack.length === 0;
}

// Monotonic stack — next greater element
function nextGreater(nums) {
  const result = new Array(nums.length).fill(-1);
  const stack = []; // indices
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}
```

#### Queue & BFS

```js
// BFS on a binary tree (level order)
function levelOrder(root) {
  if (!root) return [];
  const result = [], queue = [root];
  while (queue.length) {
    const level = [];
    for (let i = queue.length; i > 0; i--) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
```

#### Linked list

```js
class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}

// Reverse a linked list — O(n) time, O(1) space
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

// Fast & slow pointers — find middle
function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  return slow;
}
```

#### Recursion & backtracking

```js
// Generate all subsets
function subsets(nums) {
  const result = [];
  function backtrack(start, current) {
    result.push([...current]);
    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  backtrack(0, []);
  return result;
}
```

#### Binary search — O(log n)

```js
function binarySearch(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
```

#### Trees

```js
// DFS traversals
function inorder(node, out = []) {
  if (!node) return out;
  inorder(node.left, out); out.push(node.val); inorder(node.right, out);
  return out;
}

// Max depth
const maxDepth = (node) => (node ? 1 + Math.max(maxDepth(node.left), maxDepth(node.right)) : 0);

// Validate BST
function isValidBST(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);
}
```

#### Graphs

```js
// BFS shortest path in unweighted graph
function shortestPath(graph, start, end) {
  const queue = [[start, 0]], visited = new Set([start]);
  while (queue.length) {
    const [node, dist] = queue.shift();
    if (node === end) return dist;
    for (const next of graph[node] ?? []) {
      if (!visited.has(next)) { visited.add(next); queue.push([next, dist + 1]); }
    }
  }
  return -1;
}

// DFS with visited set (number of islands)
function numIslands(grid) {
  let count = 0;
  const rows = grid.length, cols = grid[0].length;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== "1") return;
    grid[r][c] = "0";
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c] === "1") { count++; dfs(r, c); }
  return count;
}
```

#### Dynamic programming

```js
// Climbing stairs — dp[i] = dp[i-1] + dp[i-2]
function climbStairs(n) {
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

// Coin change — minimum coins
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++)
    for (const coin of coins)
      if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}

// Longest common subsequence
function lcs(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length];
}
```

### 17.3 The 100 problems

**Difficulty:** 🟢 Easy · 🟡 Medium · 🔴 Hard

#### Arrays & Hashing (1–15)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 1 | Two Sum | 🟢 | Hash map |
| 2 | Best Time to Buy and Sell Stock | 🟢 | Running min |
| 3 | Contains Duplicate | 🟢 | Set |
| 4 | Product of Array Except Self | 🟡 | Prefix/suffix products |
| 5 | Maximum Subarray (Kadane) | 🟡 | DP / running sum |
| 6 | Merge Intervals | 🟡 | Sort + merge |
| 7 | Group Anagrams | 🟡 | Hash map with sorted key |
| 8 | Top K Frequent Elements | 🟡 | Hash map + bucket sort |
| 9 | Longest Consecutive Sequence | 🟡 | Set + expand |
| 10 | Subarray Sum Equals K | 🟡 | Prefix sum + hash map |
| 11 | Rotate Array | 🟡 | Reverse trick |
| 12 | Move Zeroes | 🟢 | Two pointers |
| 13 | Majority Element | 🟢 | Boyer–Moore voting |
| 14 | Find All Duplicates in an Array | 🟡 | Index marking |
| 15 | Trapping Rain Water | 🔴 | Two pointers / stack |

#### Strings (16–28)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 16 | Valid Palindrome | 🟢 | Two pointers |
| 17 | Valid Anagram | 🟢 | Frequency map |
| 18 | Longest Substring Without Repeating Characters | 🟡 | Sliding window |
| 19 | Longest Palindromic Substring | 🟡 | Expand around center |
| 20 | String to Integer (atoi) | 🟡 | Parsing |
| 21 | Reverse Words in a String | 🟡 | Split/reverse |
| 22 | Longest Common Prefix | 🟢 | Vertical scan |
| 23 | Implement strStr / indexOf | 🟢 | Sliding window |
| 24 | Minimum Window Substring | 🔴 | Sliding window + counts |
| 25 | Group Anagrams | 🟡 | Hash map |
| 26 | Encode and Decode Strings | 🟡 | Length prefix |
| 27 | Palindromic Substrings | 🟡 | Expand around center |
| 28 | Roman to Integer | 🟢 | Hash map |

#### Two Pointers & Sliding Window (29–38)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 29 | 3Sum | 🟡 | Sort + two pointers |
| 30 | Container With Most Water | 🟡 | Two pointers |
| 31 | Two Sum II (sorted) | 🟡 | Two pointers |
| 32 | Remove Duplicates from Sorted Array | 🟢 | Slow/fast pointers |
| 33 | Sort Colors (Dutch flag) | 🟡 | Three pointers |
| 34 | Permutation in String | 🟡 | Sliding window + counts |
| 35 | Find All Anagrams in a String | 🟡 | Sliding window |
| 36 | Max Consecutive Ones III | 🟡 | Sliding window |
| 37 | Minimum Size Subarray Sum | 🟡 | Sliding window |
| 38 | Longest Repeating Character Replacement | 🟡 | Sliding window + max count |

#### Stack & Queue (39–48)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 39 | Valid Parentheses | 🟢 | Stack |
| 40 | Min Stack | 🟡 | Stack with min |
| 41 | Evaluate Reverse Polish Notation | 🟡 | Stack |
| 42 | Daily Temperatures | 🟡 | Monotonic stack |
| 43 | Next Greater Element | 🟡 | Monotonic stack |
| 44 | Largest Rectangle in Histogram | 🔴 | Monotonic stack |
| 45 | Implement Queue using Stacks | 🟢 | Two stacks |
| 46 | Implement Stack using Queues | 🟢 | Two queues |
| 47 | Sliding Window Maximum | 🔴 | Deque |
| 48 | Asteroid Collision | 🟡 | Stack |

#### Linked Lists (49–58)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 49 | Reverse Linked List | 🟢 | Iterative pointers |
| 50 | Merge Two Sorted Lists | 🟢 | Dummy node |
| 51 | Linked List Cycle | 🟢 | Fast & slow |
| 52 | Middle of the Linked List | 🟢 | Fast & slow |
| 53 | Remove Nth Node From End | 🟡 | Two pointers gap |
| 54 | Reorder List | 🟡 | Middle + reverse + merge |
| 55 | Add Two Numbers | 🟡 | Carry simulation |
| 56 | Copy List with Random Pointer | 🟡 | Hash map |
| 57 | LRU Cache | 🟡 | Hash map + doubly linked list |
| 58 | Merge K Sorted Lists | 🔴 | Min-heap / divide & conquer |

#### Binary Search (59–66)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 59 | Binary Search | 🟢 | Classic |
| 60 | Search Insert Position | 🟢 | Lower bound |
| 61 | Search in Rotated Sorted Array | 🟡 | Modified binary search |
| 62 | Find Minimum in Rotated Sorted Array | 🟡 | Binary search |
| 63 | Find Peak Element | 🟡 | Binary search on slope |
| 64 | Koko Eating Bananas | 🟡 | Binary search on answer |
| 65 | Median of Two Sorted Arrays | 🔴 | Partition binary search |
| 66 | First Bad Version | 🟢 | Binary search |

#### Trees (67–80)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 67 | Maximum Depth of Binary Tree | 🟢 | DFS |
| 68 | Same Tree | 🟢 | DFS |
| 69 | Invert Binary Tree | 🟢 | DFS |
| 70 | Symmetric Tree | 🟢 | Mirror DFS |
| 71 | Binary Tree Level Order Traversal | 🟡 | BFS |
| 72 | Validate Binary Search Tree | 🟡 | DFS with bounds |
| 73 | Lowest Common Ancestor of BST | 🟡 | BST property |
| 74 | Diameter of Binary Tree | 🟢 | Post-order height |
| 75 | Balanced Binary Tree | 🟢 | Post-order height |
| 76 | Kth Smallest Element in a BST | 🟡 | In-order traversal |
| 77 | Construct Binary Tree from Preorder & Inorder | 🟡 | Recursion + index map |
| 78 | Serialize and Deserialize Binary Tree | 🔴 | Pre-order encoding |
| 79 | Path Sum | 🟢 | DFS |
| 80 | Binary Tree Maximum Path Sum | 🔴 | Post-order DP |

#### Graphs (81–90)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 81 | Number of Islands | 🟡 | DFS/BFS flood fill |
| 82 | Clone Graph | 🟡 | DFS + hash map |
| 83 | Course Schedule | 🟡 | Topological sort (Kahn) |
| 84 | Pacific Atlantic Water Flow | 🟡 | Multi-source DFS |
| 85 | Rotting Oranges | 🟡 | Multi-source BFS |
| 86 | Word Ladder | 🔴 | BFS |
| 87 | Network Delay Time | 🟡 | Dijkstra |
| 88 | Redundant Connection | 🟡 | Union-Find |
| 89 | Number of Connected Components | 🟡 | Union-Find / DFS |
| 90 | Word Search | 🟡 | Backtracking on grid |

#### Dynamic Programming (91–100)

| # | Problem | Difficulty | Pattern |
| --- | --- | --- | --- |
| 91 | Climbing Stairs | 🟢 | 1D DP |
| 92 | House Robber | 🟡 | 1D DP |
| 93 | Coin Change | 🟡 | Unbounded knapsack |
| 94 | Longest Increasing Subsequence | 🟡 | DP / patience sorting |
| 95 | Longest Common Subsequence | 🟡 | 2D DP |
| 96 | Word Break | 🟡 | DP + set |
| 97 | Unique Paths | 🟡 | 2D DP |
| 98 | 0/1 Knapsack | 🟡 | 2D DP |
| 99 | Edit Distance | 🟡 | 2D DP |
| 100 | Longest Palindromic Subsequence | 🟡 | 2D DP |

### 17.4 How to practice ✅

1. **Pattern first:** before coding, name the pattern and state the brute force + complexity.
2. **20-minute rule:** if stuck after 20 minutes, read a hint — not the full solution.
3. **Re-solve from scratch** 2 days later without looking.
4. **Explain out loud** the approach, complexity, and edge cases.
5. **Track** problems in a spreadsheet: name, pattern, date solved, re-solve date, confidence (1–5).
6. **Target:** 2–3 problems per day during the DSA phase; 1 per day during project phases.

### 🧠 DSA Interview Questions

<details>
<summary><b>1. What is Big-O notation?</b></summary>

A mathematical notation describing the upper bound of an algorithm's growth rate as input size grows. It ignores constants and lower-order terms, focusing on the dominant term (e.g. O(n log n)).
</details>

<details>
<summary><b>2. What is the difference between an array and a linked list?</b></summary>

Arrays store elements contiguously: O(1) random access, O(n) insert/delete in the middle. Linked lists store nodes with pointers: O(n) access, O(1) insert/delete when you have the node. Arrays are cache-friendly and usually faster in practice.
</details>

<details>
<summary><b>3. How does a hash map work?</b></summary>

It hashes a key to an index in an array of buckets. Collisions are resolved with chaining (lists) or open addressing. Average O(1) lookup/insert/delete; worst case O(n) if all keys collide.
</details>

<details>
<summary><b>4. When do you use a stack vs a queue?</b></summary>

Stack (LIFO): undo, parsing, DFS, function call stack, monotonic stack problems. Queue (FIFO): BFS, task scheduling, rate limiting, message queues.
</details>

<details>
<summary><b>5. What is the difference between BFS and DFS?</b></summary>

BFS explores level by level using a queue — finds shortest paths in unweighted graphs, O(V+E) time, O(V) space. DFS explores as deep as possible using recursion/stack — good for connectivity, cycles, topological sort, backtracking.
</details>

<details>
<summary><b>6. What is dynamic programming?</b></summary>

Solving a problem by breaking it into overlapping subproblems, storing results (memoization or tabulation) to avoid recomputation. Requires optimal substructure and overlapping subproblems. Steps: define state, recurrence, base case, order of computation.
</details>

<details>
<summary><b>7. What is the time complexity of binary search and why?</b></summary>

O(log n) because each comparison halves the search space. It requires a sorted array and O(1) random access.
</details>

<details>
<summary><b>8. What is a binary search tree?</b></summary>

A binary tree where every node's left subtree values are smaller and right subtree values are larger. Search/insert/delete are O(h) where h is height — O(log n) when balanced, O(n) when skewed.
</details>

<details>
<summary><b>9. What is a sliding window?</b></summary>

A technique that maintains a contiguous subarray/substring window and moves its boundaries to avoid recomputing from scratch. Turns O(n²) brute force into O(n) for problems like longest substring without repeats or minimum window substring.
</details>

<details>
<summary><b>10. How do you detect a cycle in a linked list?</b></summary>

Floyd's tortoise and hare: one pointer moves one step, the other two steps. If they meet, there's a cycle. O(n) time, O(1) space.
</details>

<details>
<summary><b>11. What is a topological sort?</b></summary>

A linear ordering of vertices in a DAG such that every edge u→v has u before v. Used for dependency resolution (course schedule, build order). Implemented with Kahn's algorithm (BFS on in-degrees) or DFS post-order.
</details>

<details>
<summary><b>12. What is the difference between memoization and tabulation?</b></summary>

Memoization is top-down: recursion + cache. Tabulation is bottom-up: iterative filling of a table. Both have the same complexity; tabulation avoids recursion stack overflow, memoization is often more intuitive.
</details>

---

## 18. MERN Interview Preparation

> Each topic below has the most frequently asked questions in the format: **Question → Simple explanation → Practical example → Interview-ready answer → Follow-ups**. Earlier sections contain additional Q&As per topic — revise those too.

### 18.1 JavaScript

<details>
<summary><b>Q: Explain closures with a real-world example.</b></summary>

**Simple:** A closure is a function that remembers variables from where it was created.

**Example:**
```js
function createRateLimiter(limit) {
  let count = 0;
  return () => (++count <= limit ? "allowed" : "blocked");
}
const allow = createRateLimiter(2);
allow(); // "allowed"
allow(); // "allowed"
allow(); // "blocked"
```

**Interview-ready:** "A closure is a function bundled with its lexical environment. It can access outer variables even after the outer function returns. This enables private state — here `count` is inaccessible from outside — and is used in debounce, memoization, and React hooks."

**Follow-ups:** How do closures cause memory leaks? (Long-lived references to large objects.) How do React hooks use closures? (Each render captures its own state values.)
</details>

<details>
<summary><b>Q: What is the difference between microtasks and macrotasks?</b></summary>

**Simple:** Promises run before timers.

**Example:**
```js
setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("sync");
// sync, promise, timeout
```

**Interview-ready:** "After each macrotask, the event loop drains the entire microtask queue — promise callbacks, `queueMicrotask` — before the next macrotask. That's why promise callbacks always run before `setTimeout(..., 0)`."

**Follow-ups:** What is `process.nextTick` in Node? (Runs before promise microtasks.) What happens with an infinite microtask loop? (Starves rendering and I/O.)
</details>

<details>
<summary><b>Q: Explain `this` in different contexts.</b></summary>

**Simple:** `this` is decided by how a function is called.

**Example:**
```js
const user = {
  name: "Ali",
  greet() { return this.name; },
  greetArrow: () => this?.name,
};
user.greet();      // "Ali"
user.greetArrow(); // undefined
const fn = user.greet;
fn();              // undefined (lost binding)
fn.call(user);     // "Ali"
```

**Interview-ready:** "`this` follows four rules in priority order: `new` binding, explicit binding via call/apply/bind, implicit binding through the object before the dot, and default binding (undefined in strict mode). Arrow functions ignore all of these and capture `this` lexically."

**Follow-ups:** Why do arrow functions fail as object methods? (They don't get their own `this`.) How do class methods lose `this` when passed as callbacks? (Unbound; fix with arrow class fields or `.bind`.)
</details>

<details>
<summary><b>Q: What is event delegation and why use it?</b></summary>

**Simple:** One listener on a parent handles events from all children.

**Example:**
```js
list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-delete]");
  if (btn) deleteItem(btn.dataset.delete);
});
```

**Interview-ready:** "Instead of attaching a listener to every child, I attach one to a common ancestor and use `event.target.closest()` to find the clicked element. It reduces memory, improves performance for large lists, and works for elements added later."

**Follow-ups:** Bubbling vs capturing? How do you stop propagation? (`e.stopPropagation()`.)
</details>

<details>
<summary><b>Q: What is the difference between `map`, `forEach`, `filter`, and `reduce`?</b></summary>

**Simple:** `map` transforms, `forEach` just loops, `filter` selects, `reduce` combines.

**Example:**
```js
const nums = [1, 2, 3, 4];
nums.map((n) => n * 2);              // [2,4,6,8]
nums.filter((n) => n % 2 === 0);     // [2,4]
nums.reduce((sum, n) => sum + n, 0); // 10
nums.forEach((n) => console.log(n)); // returns undefined
```

**Interview-ready:** "`map`, `filter`, and `reduce` are pure and return new values; `forEach` returns `undefined` and is for side effects. `reduce` is the most general — anything can be built with it."

**Follow-ups:** Which array methods mutate? (`sort`, `reverse`, `splice`, `push`, `pop`.) How do you sort numbers correctly? (`(a, b) => a - b`.)
</details>

### 18.2 HTML & CSS

<details>
<summary><b>Q: How do you make a layout responsive without a framework?</b></summary>

**Simple:** Mobile-first CSS with flexbox/grid and `min-width` media queries.

**Example:**
```css
.grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }
@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }
```

**Interview-ready:** "I write base styles for mobile, then enhance at breakpoints using `min-width` media queries. I use Grid for two-dimensional layouts and Flexbox for one-dimensional components, relative units like `rem` and `clamp()`, and `auto-fit`/`minmax` for fluid card grids."

**Follow-ups:** What is `clamp()`? How do you handle images responsively? (`srcset`, `sizes`, `aspect-ratio`.)
</details>

<details>
<summary><b>Q: Explain CSS specificity and how to avoid specificity wars.</b></summary>

**Simple:** More specific selectors win; inline and `!important` beat everything.

**Example:** `#nav .link` (0,1,1,0) beats `.nav .link:hover` (0,0,3,0) beats `a` (0,0,0,1).

**Interview-ready:** "Specificity is a four-part score: inline styles, IDs, classes/attributes/pseudo-classes, and elements. I keep specificity flat by using single class selectors, BEM or utility classes, and `:where()` for zero-specificity resets. I avoid `!important` and IDs in CSS."

**Follow-ups:** What is `:is()` vs `:where()`? How does the cascade order work? (Origin, importance, specificity, source order.)
</details>

<details>
<summary><b>Q: What is the difference between Flexbox and Grid?</b></summary>

**Simple:** Flexbox = one direction; Grid = rows and columns.

**Example:**
```css
/* Flex: navbar */
.nav { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
/* Grid: dashboard */
.dash { display: grid; grid-template-columns: 240px 1fr; gap: 1.5rem; }
```

**Interview-ready:** "Flexbox distributes space along one axis and is content-driven — great for navbars, toolbars, and component internals. Grid defines a two-dimensional layout with explicit rows and columns — great for page shells, dashboards, and galleries. They're often combined: Grid for the page, Flexbox inside components."

**Follow-ups:** What does `flex: 1` mean? (`1 1 0%`.) What is `minmax(auto-fit, ...)` used for?
</details>

### 18.3 React

<details>
<summary><b>Q: How does React decide when to re-render a component?</b></summary>

**Simple:** When its state or its parent re-renders (or context it consumes changes).

**Example:**
```tsx
function Parent() {
  const [count, setCount] = useState(0);
  return <><button onClick={() => setCount(c => c + 1)}>{count}</button><Child /></>;
}
// Child re-renders on every Parent render unless wrapped in React.memo
```

**Interview-ready:** "A component re-renders when its own state changes, when its parent re-renders, or when a context it consumes changes. React then reconciles the new element tree with the previous one and commits only the DOM changes. I optimize by keeping state local, splitting components, memoizing expensive children, and stabilizing props."

**Follow-ups:** Does `React.memo` prevent re-renders from own state? (No.) Why does a new inline object prop break `memo`?
</details>

<details>
<summary><b>Q: Explain `useEffect` cleanup and common bugs.</b></summary>

**Simple:** Cleanup runs before the next effect and on unmount.

**Example:**
```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/users/${id}`, { signal: controller.signal }).then(r => r.json()).then(setUser);
  return () => controller.abort();
}, [id]);
```

**Interview-ready:** "The effect runs after render when its dependencies change. The returned cleanup cancels in-flight requests, clears timers, or unsubscribes listeners, preventing race conditions and memory leaks. Common bugs are missing dependencies causing stale closures, and setting state in an effect that depends on that state, causing infinite loops."

**Follow-ups:** When should you NOT use an effect? (Derived state, event-driven logic.) How do you fetch data in modern React? (TanStack Query/SWR or framework loaders.)
</details>

<details>
<summary><b>Q: How do you manage global state in a large React app?</b></summary>

**Simple:** Local state first, Context for low-frequency globals, a library for complex shared state.

**Example:**
```tsx
// Server data → TanStack Query / RTK Query
const { data: tasks } = useGetTasksQuery();
// UI state → local useState
// Auth/theme → Context
// Complex client state → Redux Toolkit / Zustand
```

**Interview-ready:** "I categorize state: server state goes to a data-fetching library with caching; URL state goes to the router; local UI state stays in components; app-wide low-frequency values like auth and theme go in Context; only complex, frequently updated shared client state goes to Redux Toolkit or Zustand."

**Follow-ups:** Why not put everything in Redux? (Boilerplate, unnecessary re-renders.) What is server state vs client state?
</details>

<details>
<summary><b>Q: What is the difference between controlled and uncontrolled components?</b></summary>

**Simple:** Controlled = React state drives the value; uncontrolled = the DOM holds it.

**Example:**
```tsx
// Controlled
<input value={name} onChange={(e) => setName(e.target.value)} />
// Uncontrolled
const ref = useRef<HTMLInputElement>(null);
<input ref={ref} defaultValue="Ali" />
```

**Interview-ready:** "Controlled inputs have their value driven by React state, which enables instant validation and dynamic UI but re-renders on each keystroke. Uncontrolled inputs keep state in the DOM and are read via refs or FormData — simpler and faster for large forms, which is why React Hook Form uses them."

**Follow-ups:** How do you handle file inputs? (Always uncontrolled — `e.target.files`.) How do you reset a form?
</details>

<details>
<summary><b>Q: How do you optimize a slow React list?</b></summary>

**Simple:** Virtualize it, memoize rows, use stable keys.

**Example:**
```tsx
const Row = memo(function Row({ item }: { item: Item }) {
  return <li>{item.name}</li>;
});
// + @tanstack/react-virtual for 10,000+ rows
```

**Interview-ready:** "First I profile with React DevTools to confirm the bottleneck. Then I use stable keys, wrap row components in `React.memo`, avoid inline object/function props, paginate or virtualize with TanStack Virtual so only visible rows render, and move filtering/sorting into `useMemo`."

**Follow-ups:** Why are index keys bad for reorderable lists? What is windowing?
</details>

### 18.4 Node.js & Express

<details>
<summary><b>Q: How does Node.js handle thousands of concurrent requests on one thread?</b></summary>

**Simple:** Non-blocking I/O + event loop + libuv thread pool.

**Example:**
```js
app.get("/users", async (req, res) => {
  const users = await UserModel.find().lean(); // DB I/O is delegated, thread stays free
  res.json(users);
});
```

**Interview-ready:** "Node delegates I/O to the OS and libuv's thread pool. While a database query or file read is pending, the event loop keeps processing other callbacks. When the operation completes, its callback is queued and executed. This makes Node very efficient for I/O-bound workloads, but CPU-heavy work must be moved to worker threads."

**Follow-ups:** What blocks the event loop? (Sync APIs, large JSON parsing, crypto, regex ReDoS.) How do you detect it? (Event loop lag metrics, `clinic`.)
</details>

<details>
<summary><b>Q: How do you structure an Express API for maintainability?</b></summary>

**Simple:** Routes → middleware → controllers → services → models.

**Example:**
```
routes/task.routes.ts      → router.get("/", requireAuth, validate(querySchema), listTasks)
controllers/task.controller.ts → HTTP only: parse req, call service, send res
services/task.service.ts   → business logic, DB queries, throws AppError
models/task.model.ts       → schema, indexes, hooks
middleware/error.middleware.ts → single error formatter
```

**Interview-ready:** "I separate HTTP concerns from business logic. Controllers are thin and only translate HTTP to service calls. Services contain business rules and are reusable by cron jobs, sockets, and tests. Models define data shape and indexes. Cross-cutting concerns like auth, validation, and errors live in middleware."

**Follow-ups:** How do you test services without HTTP? (Call them directly with an in-memory DB.) Where does validation happen? (Middleware with Zod, plus Mongoose schema as a second layer.)
</details>

<details>
<summary><b>Q: How do you handle errors consistently in Express?</b></summary>

**Simple:** Throw `AppError` anywhere; one error middleware formats the response.

**Example:**
```ts
// service
if (!task) throw new AppError("Task not found", 404);
// middleware
export function errorHandler(err, req, res, next) {
  if (err instanceof AppError) return res.status(err.statusCode).json({ success: false, message: err.message });
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
}
```

**Interview-ready:** "I use a custom `AppError` with a status code for expected failures, and a single error-handling middleware that maps known error types (AppError, Mongoose validation, duplicate key, cast error) to proper status codes. Unknown errors are logged and return a generic 500 without leaking stack traces in production."

**Follow-ups:** How do async errors reach the handler in Express 4 vs 5? What status code for validation errors? (400) For unauthorized vs forbidden? (401 vs 403)
</details>

<details>
<summary><b>Q: How do you secure an Express API?</b></summary>

**Simple:** Validate input, authenticate, authorize, rate limit, set headers, hash passwords.

**Example:**
```ts
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60_000, limit: 300 }));
router.post("/tasks", requireAuth, validate(createTaskSchema), createTask);
```

**Interview-ready:** "Defense in depth: Helmet for headers, strict CORS allowlist, rate limiting, body size limits, Zod validation on every input, parameterized queries via Mongoose, bcrypt password hashing, short-lived JWTs with httpOnly refresh cookies, server-side authorization on every resource, and no stack traces in production."

**Follow-ups:** What is NoSQL injection and how do you prevent it? What does Helmet actually set?
</details>

### 18.5 MongoDB & Mongoose

<details>
<summary><b>Q: How would you design the schema for a task management app?</b></summary>

**Simple:** Users collection + Tasks collection with an `owner` reference and compound index.

**Example:**
```ts
// Task
{ title, description, status, priority, dueDate, tags: [String],
  owner: ObjectId → User, completedAt, timestamps }
// Index: { owner: 1, status: 1, createdAt: -1 }
```

**Interview-ready:** "I'd keep users and tasks in separate collections because tasks are queried independently and can grow unbounded. Each task references its owner. I'd add a compound index on `{ owner, status, createdAt }` to support the main list query with filtering and sorting. Comments, if bounded, could be embedded; if unbounded, a separate collection."

**Follow-ups:** When would you embed? How do you ensure a user can only see their tasks? (Query filter `{ owner: req.user.id }`.)
</details>

<details>
<summary><b>Q: A query is slow. How do you debug it?</b></summary>

**Simple:** `explain()` → look for COLLSCAN → add the right index.

**Example:**
```js
db.tasks.find({ owner: id, status: "todo" }).sort({ createdAt: -1 }).explain("executionStats");
// stage: "COLLSCAN", totalDocsExamined: 50000 → add index
db.tasks.createIndex({ owner: 1, status: 1, createdAt: -1 });
// now stage: "IXSCAN", totalDocsExamined: 12
```

**Interview-ready:** "I run `explain('executionStats')` and check whether the plan uses an index scan or a collection scan, and compare documents examined to documents returned. Then I add a compound index matching the equality filters first and the sort field last, and verify the plan changes. I also check for N+1 populate calls and unnecessary fields."

**Follow-ups:** What is the prefix rule? Why can too many indexes hurt? (Write cost, memory.)
</details>

<details>
<summary><b>Q: What is the difference between `populate` and `$lookup`?</b></summary>

**Simple:** `populate` is Mongoose running extra queries; `$lookup` is a join inside the aggregation pipeline.

**Example:**
```ts
await TaskModel.find().populate("owner", "name email"); // 2 queries
await TaskModel.aggregate([
  { $lookup: { from: "users", localField: "owner", foreignField: "_id", as: "owner" } },
  { $unwind: "$owner" },
]); // 1 round trip
```

**Interview-ready:** "`populate` is convenient and runs a separate query per path, which can cause N+1-like behavior on large lists. `$lookup` performs the join server-side in one aggregation, which is better for reports and complex transformations. For simple cases I use `populate` with `select` and `.lean()`."

**Follow-ups:** How do you avoid N+1 with populate? (Batch by ids, or use `$lookup`.)
</details>

### 18.6 TypeScript

<details>
<summary><b>Q: How do you type an API response shared between frontend and backend?</b></summary>

**Simple:** A generic `ApiResponse<T>` union shared in a common package.

**Example:**
```ts
export type ApiResponse<T> =
  | { success: true; data: T; meta?: Record<string, unknown> }
  | { success: false; message: string; errors?: Record<string, string[]> };

const res = await api.get<ApiResponse<Task[]>>("/tasks");
if (res.data.success) res.data.data; // Task[]
```

**Interview-ready:** "I define a discriminated union `ApiResponse<T>` in a shared package. The server's response helper returns that type, and the client's axios calls are typed with it. Checking `success` narrows the type, so the compiler guarantees I handle errors."

**Follow-ups:** How do you validate at runtime? (Zod schema + `z.infer`.) Why isn't TypeScript enough at the API boundary? (Types are erased at runtime.)
</details>

<details>
<summary><b>Q: What are generics and when do you use them?</b></summary>

**Simple:** Types that take type parameters, like functions that take values.

**Example:**
```ts
function paginate<T>(items: T[], page: number, limit: number) {
  return items.slice((page - 1) * limit, page * limit);
}
const tasks = paginate<Task>(allTasks, 1, 10); // Task[]
```

**Interview-ready:** "Generics let me write reusable code that preserves type information. I use them for API response wrappers, hooks like `useFetch<T>`, repository functions, and utility types. Constraints like `T extends { id: string }` restrict what types are accepted."

**Follow-ups:** What is `keyof`? What is a mapped type?
</details>

### 18.7 REST APIs & System Design

<details>
<summary><b>Q: How do you design a REST API for a resource?</b></summary>

**Simple:** Nouns in URLs, HTTP methods for actions, proper status codes, consistent response shape.

**Example:**
```
GET    /api/v1/tasks?page=1&limit=10&status=todo   → 200 { success, data, meta }
POST   /api/v1/tasks                                → 201 { success, data }
GET    /api/v1/tasks/:id                            → 200 / 404
PATCH  /api/v1/tasks/:id                            → 200
DELETE /api/v1/tasks/:id                            → 204
```

**Interview-ready:** "I model resources as plural nouns and use HTTP methods for operations. I return consistent envelopes, proper status codes, pagination metadata, and validation errors with field-level details. I version with `/api/v1`, document with OpenAPI, and enforce auth and ownership on every endpoint."

**Follow-ups:** PUT vs PATCH? How do you handle bulk operations? How do you version without breaking clients?
</details>

<details>
<summary><b>Q: Design a URL shortener (like bit.ly).</b></summary>

**Simple:** Generate a short code, store mapping, redirect on lookup, cache hot links.

**Example:**
```
POST /api/urls { longUrl } → { shortUrl: "https://sho.rt/aB3xK9" }
GET  /:code → 301 redirect to longUrl
```

**Interview-ready:** "I'd generate a unique 7-character base62 code (or use a counter encoded in base62), store `{ code, longUrl, owner, clicks, createdAt }` in MongoDB with a unique index on `code`, and cache popular codes in Redis. `GET /:code` looks up the cache first, then the DB, increments click count asynchronously via a queue, and returns a 301 redirect. For scale, I'd shard by code prefix and use a CDN for redirects."

**Follow-ups:** How do you guarantee uniqueness? (Unique index + retry.) 301 vs 302? (301 is cached permanently; 302 lets you track clicks.) How do you handle custom aliases?
</details>

<details>
<summary><b>Q: Design a real-time chat application.</b></summary>

**Simple:** WebSockets for transport, MongoDB for history, Redis adapter for scaling.

**Example:**
```
Client ──WS──▶ Socket.IO server ──▶ MongoDB (messages)
                    │
                    └── Redis adapter ──▶ other server instances
```

**Interview-ready:** "Clients connect over Socket.IO with a JWT in the handshake. Each user joins a personal room and rooms for their conversations. Messages are persisted in MongoDB with an index on `{ conversation, createdAt }`, then broadcast to the room. Presence is tracked in Redis with TTL keys. For horizontal scaling, the Socket.IO Redis adapter propagates events across instances. History is paginated with cursor-based queries."

**Follow-ups:** How do you handle offline messages? (Unread counts + fetch on reconnect.) How do you ensure message ordering? (Server timestamps + sequence numbers.)
</details>

<details>
<summary><b>Q: How would you scale a MERN app to 1 million users?</b></summary>

**Simple:** Stateless API + horizontal scaling + caching + CDN + DB scaling.

**Example:**
```
CDN (static React build)
   │
Load Balancer
   ├── API instance 1 ─┐
   ├── API instance 2 ─┼── Redis (cache, sessions, rate limits, queues)
   └── API instance 3 ─┘        │
                                └── MongoDB Atlas (replica set + sharding)
```

**Interview-ready:** "Make the API stateless (JWT or Redis sessions) so I can run many instances behind a load balancer. Serve the React build from a CDN. Cache hot reads in Redis and use it for rate limiting and queues. Scale MongoDB with Atlas replica sets for reads and sharding for writes, with proper indexes. Offload heavy work to BullMQ workers. Add observability: logs, metrics, tracing, alerts."

**Follow-ups:** What is the first bottleneck? (Usually the database.) How do you handle WebSockets at scale? (Redis adapter + sticky sessions.)
</details>

### 18.8 Authentication

<details>
<summary><b>Q: Walk me through your JWT authentication flow.</b></summary>

**Simple:** Login → access token (15m) + refresh cookie (7d) → refresh on 401 → logout revokes.

**Example:**
```
POST /auth/login → { accessToken } + Set-Cookie: refreshToken (httpOnly)
GET  /tasks      → Authorization: Bearer <accessToken>
401              → POST /auth/refresh (cookie) → new accessToken
POST /auth/logout → clear cookie + delete refreshTokenHash
```

**Interview-ready:** "On login I verify the password with bcrypt, sign a 15-minute access token returned in the JSON body, and a 7-day refresh token stored in an httpOnly, secure, sameSite cookie. I store a SHA-256 hash of the refresh token on the user document so it can be revoked. The client keeps the access token in memory and calls `/auth/refresh` on 401. Logout clears the cookie and removes the hash. Refresh tokens are rotated on every use."

**Follow-ups:** How do you detect token theft? (Reuse of a rotated token → revoke session.) Why not localStorage? (XSS.)
</details>

<details>
<summary><b>Q: How do you implement role-based access control?</b></summary>

**Simple:** Roles → permissions map; middleware checks the required permission.

**Example:**
```ts
const PERMISSIONS = { user: ["task:read", "task:write"], admin: ["task:read", "task:write", "task:delete"] };
router.delete("/:id", requireAuth, requirePermission("task:delete"), deleteTask);
```

**Interview-ready:** "I attach the user's role to the verified token. A `requirePermission` middleware checks the role's permission list before the controller runs. For resource-level access I also check ownership in the service query (`{ _id, owner: userId }`), returning 404 rather than 403 to avoid leaking existence. The client hides UI for UX, but the server is the source of truth."

**Follow-ups:** RBAC vs ABAC? How do you handle multi-tenant roles? (Membership collection with role per organization.)
</details>

### 18.9 Git, Docker, AWS (quick fire)

<details>
<summary><b>Q: What is the difference between `git merge` and `git rebase`?</b></summary>

**Simple:** Merge keeps history and adds a merge commit; rebase rewrites your commits on top of another branch for a linear history.

**Example:**
```bash
git switch feature/auth && git rebase main   # local feature branch
git switch main && git merge feature/auth    # integrate
```

**Interview-ready:** "I rebase my local feature branch onto `main` to keep history linear and resolve conflicts before opening a PR. I merge (or squash-merge) into `main` through a PR. I never rebase branches that others have already pulled."

**Follow-ups:** How do you undo a pushed commit? (`git revert`.) What is `git reflog`?
</details>

<details>
<summary><b>Q: Explain your Docker setup for a MERN app.</b></summary>

**Simple:** Multi-stage Dockerfile for the API, Nginx image for the client, Compose to run API + client + MongoDB + Redis.

**Example:**
```yaml
services:
  api: { build: ./server, ports: ["5000:5000"], depends_on: [mongo, redis] }
  client: { build: ./client, ports: ["8080:80"] }
  mongo: { image: mongo:7, volumes: ["mongo-data:/data/db"] }
  redis: { image: redis:7-alpine }
```

**Interview-ready:** "The API uses a multi-stage Dockerfile: build with dev dependencies, then copy only `dist` and production dependencies into a small Alpine image running as a non-root user. The client is built and served by Nginx. Compose wires services together with a shared network and a named volume for MongoDB data. Secrets come from environment variables, never baked into images."

**Follow-ups:** Why multi-stage? (Smaller, safer image.) How do you persist data? (Volumes.)
</details>

<details>
<summary><b>Q: How do you deploy a MERN app to AWS?</b></summary>

**Simple:** EC2 + PM2 + Nginx + Atlas + Route 53 + Certbot + GitHub Actions.

**Example:**
```
Route 53 → EC2 (Nginx :443 → static React build, /api → PM2 cluster :5000)
                         │
                         ├── MongoDB Atlas (M0/M10)
                         └── S3 (uploads, optional)
GitHub Actions → SSH → git pull, build, pm2 reload
```

**Interview-ready:** "I launch an Ubuntu EC2 instance with a security group allowing only 22, 80, and 443. Nginx serves the React build and proxies `/api` to the Node process managed by PM2 in cluster mode. MongoDB is hosted on Atlas with the EC2 IP allowlisted. Certbot provides SSL, Route 53 points the domain, and GitHub Actions deploys on push to `main` over SSH."

**Follow-ups:** How do you achieve zero downtime? (PM2 cluster reload, multiple instances.) Where do secrets live? (Environment variables / Secrets Manager.)
</details>

### 18.10 HR & behavioral questions

| Question | How to answer (STAR) |
| --- | --- |
| **Tell me about yourself.** | 60–90 seconds: current role/studies → key skills → 1–2 projects with impact → why this role. |
| **Why do you want to work here?** | Mention the company's product, tech stack, and how your skills fit. Be specific. |
| **What is your biggest strength?** | Pick one relevant strength + a concrete example with a result. |
| **What is your weakness?** | A real weakness + what you're actively doing to improve it. |
| **Tell me about a challenging project.** | Situation → Task → Action (your specific decisions) → Result (numbers if possible). |
| **How do you handle deadlines?** | Prioritize by impact, break work down, communicate early, ask for help when blocked. |
| **Describe a conflict with a teammate.** | Focus on listening, data, and resolution — never blame. |
| **How do you learn new technologies?** | Official docs, small projects, reading source, teaching others. |
| **Where do you see yourself in 3 years?** | Growing into a senior full-stack engineer who owns systems end-to-end. |
| **Do you have any questions for us?** | Ask about team structure, code review culture, tech stack, onboarding, and what success looks like in 6 months. |

### 18.11 Project explanation framework

For every project on your resume, prepare a 2-minute answer:

1. **What it is** — one sentence: "A task management app for small teams."
2. **Why you built it** — the problem it solves.
3. **Tech stack & architecture** — MERN + TypeScript, JWT auth, Redis caching, Socket.IO.
4. **Your hardest technical decision** — e.g. "I chose refresh token rotation with hashed tokens in the DB to support revocation."
5. **A bug you debugged** — e.g. "Stale closures in a debounced search caused old results to overwrite new ones; I fixed it with an AbortController and proper dependencies."
6. **Result & what you'd improve** — users, performance numbers, next steps.

**Common project questions:**
- Why did you choose MongoDB over PostgreSQL?
- How did you handle authentication?
- How did you structure the backend?
- How did you deploy it?
- What would you change if you had 10x users?
- What was the hardest bug and how did you find it?

### 18.12 Real-world debugging scenarios

<details>
<summary><b>Scenario 1: "Users randomly get logged out."</b></summary>

**Investigate:** access token expiry (15m) and refresh flow. Check if `/auth/refresh` returns 401 — cookie path, `sameSite`, `secure` over HTTP, or CORS `credentials`. Check if multiple tabs refresh simultaneously and rotate the token, invalidating each other.

**Fix:** ensure `withCredentials: true` and CORS `credentials: true`; set cookie `path: "/api/v1/auth"`; serialize refresh calls on the client with a single in-flight promise; allow a short grace window for rotated tokens.
</details>

<details>
<summary><b>Scenario 2: "The API is slow only in production."</b></summary>

**Investigate:** missing indexes on production data volume (`explain()`), N+1 `populate` calls, no pagination, cold cache, server region far from DB, event loop blocked by sync code, memory leaks.

**Fix:** add compound indexes, use `.lean()` and `.select()`, paginate, cache in Redis, co-locate server and DB region, move CPU work to workers, add APM/metrics.
</details>

<details>
<summary><b>Scenario 3: "A React component renders infinitely."</b></summary>

**Investigate:** an effect that sets state included in its dependency array, an object/array created inline in deps, or a parent re-rendering because a child calls a parent setter during render.

**Fix:** remove derived state from effects, use functional updates, memoize objects with `useMemo`, or move the logic into an event handler.
</details>

<details>
<summary><b>Scenario 4: "Duplicate orders are created when users double-click."</b></summary>

**Investigate:** no disabled state on the button, no idempotency on the server.

**Fix:** disable the button while submitting, and add an idempotency key (client-generated UUID stored with a unique index on the order) so a repeated request returns the existing order instead of creating a new one.
</details>

<details>
<summary><b>Scenario 5: "MongoDB connection drops under load."</b></summary>

**Investigate:** connection pool size, Atlas tier limits, long-running queries holding connections, missing indexes, serverless functions creating new connections per invocation.

**Fix:** reuse a single Mongoose connection, tune `maxPoolSize`, add indexes, paginate, cache, upgrade Atlas tier, and set `serverSelectionTimeoutMS` with retry logic.
</details>

<details>
<summary><b>Scenario 6: "CORS error only in production."</b></summary>

**Investigate:** `CLIENT_URL` still points to localhost, the deployed frontend origin differs (www vs non-www), or cookies require `credentials: true` on both sides.

**Fix:** set `CLIENT_URL` to the exact production origin, allow both www and non-www if needed, ensure `credentials: true` in CORS and axios, and verify preflight `OPTIONS` responses.
</details>

### 18.13 Technical assignment tips

- **Read the requirements twice** and list every acceptance criterion.
- **Plan before coding:** data model, endpoints, components (10 minutes).
- **Commit early and often** with conventional messages.
- **Write a README** with setup steps, env vars, and decisions.
- **Handle edge cases:** empty states, loading, errors, validation, auth.
- **Test the main flow** manually and add a few automated tests.
- **Deploy it** if possible and include the link.
- **Submit on time** — a working smaller solution beats an unfinished bigger one.

### 18.14 Mock interview plan

| Round | Format | Practice |
| --- | --- | --- |
| 1 | JS fundamentals (30 min) | 10 questions from §2 and §18.1, answered out loud |
| 2 | React deep dive (45 min) | Explain hooks, rendering, and build a small component live |
| 3 | Backend & API (45 min) | Design endpoints, write an Express route + Mongoose model |
| 4 | DSA (45 min) | 2 easy + 1 medium from §17, think aloud |
| 5 | System design (45 min) | Design a URL shortener or chat app on a whiteboard |
| 6 | Behavioral (30 min) | STAR answers for 6 HR questions |
| 7 | Machine coding (60–120 min) | One challenge from §19 with a timer |

Record yourself, review for filler words, and get a friend to ask follow-ups.

---

## 19. Machine Coding Interview Challenges

> Machine coding rounds test how you build a **working, clean, accessible feature under time pressure**. Interviewers look at: does it work, is the code readable, are edge cases handled, and can you explain your decisions.

### 19.0 How to approach any machine coding round

1. **Clarify (2–3 min):** ask about requirements, edge cases, data shape, and what's out of scope.
2. **Plan (3–5 min):** list components, state, and props. Say it out loud.
3. **Scaffold (5 min):** folder structure, types, mock data, basic layout.
4. **Build core happy path first** — working beats pretty.
5. **Add edge cases:** empty, loading, error, disabled, keyboard.
6. **Style last** — clean, consistent, responsive.
7. **Test manually** and fix obvious bugs.
8. **Explain trade-offs** and what you'd do with more time.

**What gets you rejected:** no plan, silent coding, ignoring accessibility, hard-coded data, no error/empty states, messy single-file code, not finishing the core feature.

---

### 19.1 Counter Application — 15 minutes

**Requirements:** display count · increment, decrement, reset buttons · step input (1–10) · count cannot go below 0 · disable decrement at 0 · keyboard accessible.

**Evaluation criteria:** state management, controlled input, disabled states, clean component structure.

**Test cases:**
1. Initial count is 0 and decrement is disabled.
2. Increment by step 1 → 1; by step 5 → 6.
3. Decrement at 0 stays 0 and button is disabled.
4. Reset returns to 0.
5. Step input rejects values outside 1–10.

<details>
<summary>Reference solution</summary>

```tsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const changeStep = (value: string) => {
    const n = Number(value);
    if (Number.isInteger(n) && n >= 1 && n <= 10) setStep(n);
  };

  return (
    <main className="mx-auto max-w-sm p-6 text-center">
      <h1 className="text-2xl font-semibold">Counter</h1>
      <p className="my-6 text-5xl font-bold" aria-live="polite">{count}</p>

      <div className="flex justify-center gap-2">
        <button onClick={() => setCount((c) => Math.max(0, c - step))} disabled={count === 0} className="rounded border px-4 py-2 disabled:opacity-40">
          − {step}
        </button>
        <button onClick={() => setCount((c) => c + step)} className="rounded bg-blue-600 px-4 py-2 text-white">
          + {step}
        </button>
        <button onClick={() => setCount(0)} className="rounded border px-4 py-2">Reset</button>
      </div>

      <label className="mt-6 flex items-center justify-center gap-2">
        Step
        <input type="number" min={1} max={10} value={step} onChange={(e) => changeStep(e.target.value)} className="w-16 rounded border px-2 py-1" />
      </label>
    </main>
  );
}
```
</details>

---

### 19.2 Todo Application — 30 minutes

**Requirements:** add (Enter or button, trimmed, no empty) · toggle complete · delete · filter All/Active/Completed · remaining count · clear completed · empty state · persist to localStorage.

**Evaluation criteria:** immutable state updates, derived state, keys, accessibility labels, component split.

**Test cases:**
1. Empty/whitespace input does not add.
2. Enter key adds a task and clears the input.
3. Toggling moves the task between Active and Completed filters.
4. "Clear completed" removes only completed tasks.
5. Reloading restores tasks.
6. Remaining count is correct after every action.

<details>
<summary>Reference solution</summary>

See §6.1 for the full implementation. Add a "Clear completed" button:

```tsx
<button
  onClick={() => setTodos((prev) => prev.filter((t) => !t.done))}
  disabled={!todos.some((t) => t.done)}
>
  Clear completed
</button>
```
</details>

---

### 19.3 Search and Filter — 30 minutes

**Requirements:** search input filters a list by name (case-insensitive) · category filter chips (All, Electronics, Clothing, Books) · sort dropdown (name A–Z, price low–high, price high–low) · result count · empty state · debounce 300ms (optional).

**Evaluation criteria:** derived state with `useMemo`, controlled inputs, combining filters correctly.

**Test cases:**
1. Typing "lap" shows only matching items.
2. Selecting a category narrows results; "All" resets.
3. Sorting by price orders numerically (not lexicographically).
4. Search + category + sort work together.
5. No matches shows an empty state with the query.

<details>
<summary>Reference solution</summary>

```tsx
import { useMemo, useState } from "react";

type Product = { id: number; name: string; category: string; price: number };
const PRODUCTS: Product[] = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "Headphones", category: "Electronics", price: 150 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 25 },
  { id: 4, name: "Novel", category: "Books", price: 15 },
  { id: 5, name: "Smartphone", category: "Electronics", price: 800 },
];

const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.category))];

export default function ProductSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<"name" | "priceAsc" | "priceDesc">("name");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) && (category === "All" || p.category === category)
    );
    return filtered.sort((a, b) => {
      if (sort === "priceAsc") return a.price - b.price;
      if (sort === "priceDesc") return b.price - a.price;
      return a.name.localeCompare(b.name);
    });
  }, [query, category, sort]);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products" className="w-full rounded border px-3 py-2" />

      <div className="my-3 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={`rounded-full px-3 py-1 text-sm ${category === c ? "bg-gray-900 text-white" : "bg-gray-100"}`}>
            {c}
          </button>
        ))}
      </div>

      <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort products" className="mb-3 rounded border px-2 py-1">
        <option value="name">Name A–Z</option>
        <option value="priceAsc">Price: low to high</option>
        <option value="priceDesc">Price: high to low</option>
      </select>

      <p className="mb-2 text-sm text-gray-500">{results.length} result(s)</p>

      {results.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No products match "{query}".</p>
      ) : (
        <ul className="space-y-2">
          {results.map((p) => (
            <li key={p.id} className="flex justify-between rounded border p-3">
              <span>{p.name} <span className="text-sm text-gray-500">· {p.category}</span></span>
              <span className="font-medium">${p.price}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
```
</details>

---

### 19.4 Pagination — 30 minutes

**Requirements:** 50 items, 10 per page · Prev/Next buttons · numbered page buttons with ellipsis for many pages · page size selector (5/10/20) · "Showing X–Y of Z" · changing page size resets to page 1 · disabled states at boundaries.

**Evaluation criteria:** correct slice math, boundary handling, clean derived state.

**Test cases:**
1. Page 1 shows items 1–10; Next shows 11–20.
2. Prev is disabled on page 1; Next is disabled on the last page.
3. Changing page size to 20 resets to page 1 and shows 20 items.
4. "Showing 11–20 of 50" is correct.
5. Last page shows the remaining items only.

<details>
<summary>Reference solution</summary>

```tsx
import { useState } from "react";

const ITEMS = Array.from({ length: 50 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }));

export default function Pagination() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const totalPages = Math.max(1, Math.ceil(ITEMS.length / pageSize));
  const start = (page - 1) * pageSize;
  const visible = ITEMS.slice(start, start + pageSize);

  const changeSize = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  return (
    <main className="mx-auto max-w-xl p-6">
      <ul className="space-y-1">
        {visible.map((item) => (
          <li key={item.id} className="rounded border px-3 py-2">{item.name}</li>
        ))}
      </ul>

      <p className="my-3 text-sm text-gray-500">
        Showing {start + 1}–{Math.min(start + pageSize, ITEMS.length)} of {ITEMS.length}
      </p>

      <div className="flex items-center gap-2">
        <button onClick={() => setPage((p) => p - 1)} disabled={page === 1} className="rounded border px-3 py-1 disabled:opacity-40">Prev</button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button key={p} onClick={() => setPage(p)} aria-current={p === page ? "page" : undefined} className={`rounded px-3 py-1 ${p === page ? "bg-gray-900 text-white" : "border"}`}>
            {p}
          </button>
        ))}
        <button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages} className="rounded border px-3 py-1 disabled:opacity-40">Next</button>

        <select value={pageSize} onChange={(e) => changeSize(Number(e.target.value))} aria-label="Items per page" className="ml-auto rounded border px-2 py-1">
          {[5, 10, 20].map((s) => <option key={s} value={s}>{s} / page</option>)}
        </select>
      </div>
    </main>
  );
}
```
</details>

---

### 19.5 Form Validation — 45 minutes

**Requirements:** fields: full name (required, ≥2 words), email (valid format), password (≥8 chars, upper, lower, number, special), confirm password (must match), terms checkbox (required) · inline errors on blur and submit · disable submit until valid · show password toggle · success message on submit.

**Evaluation criteria:** validation logic, error UX, accessibility (`aria-invalid`, `aria-describedby`, `role="alert"`), no validation on first render before interaction.

**Test cases:**
1. Submitting empty form shows errors for every field.
2. Typing a valid email clears the email error on blur.
3. Password "abc" shows the strength requirements.
4. Mismatched confirm password shows an error.
5. Submit is disabled until all fields are valid.
6. Successful submit shows a success message and resets the form.

<details>
<summary>Reference solution (with React Hook Form + Zod)</summary>

```tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z
  .object({
    name: z.string().refine((v) => v.trim().split(/\s+/).length >= 2, "Enter your full name"),
    email: z.string().email("Enter a valid email"),
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "One uppercase letter")
      .regex(/[a-z]/, "One lowercase letter")
      .regex(/\d/, "One number")
      .regex(/[^A-Za-z0-9]/, "One special character"),
    confirm: z.string(),
    terms: z.literal(true, { errorMap: () => ({ message: "You must accept the terms" }) }),
  })
  .refine((d) => d.password === d.confirm, { message: "Passwords do not match", path: ["confirm"] });

type Values = z.infer<typeof schema>;

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isValid, isSubmitted } } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = (values: Values) => {
    console.log(values);
    setSubmitted(true);
    reset();
  };

  const fieldError = (name: keyof Values) =>
    errors[name] ? <p id={`${name}-error`} role="alert" className="text-sm text-red-600">{errors[name]?.message}</p> : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto max-w-md space-y-4 p-6">
      {submitted && <p role="status" className="rounded bg-green-50 p-3 text-green-700">Account created!</p>}

      <div>
        <label htmlFor="name">Full name</label>
        <input id="name" {...register("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="w-full rounded border px-3 py-2" />
        {fieldError("name")}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" {...register("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="w-full rounded border px-3 py-2" />
        {fieldError("email")}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <div className="flex gap-2">
          <input id="password" type={showPassword ? "text" : "password"} {...register("password")} aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} className="w-full rounded border px-3 py-2" />
          <button type="button" onClick={() => setShowPassword((s) => !s)} className="rounded border px-3">{showPassword ? "Hide" : "Show"}</button>
        </div>
        {fieldError("password")}
      </div>

      <div>
        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" type={showPassword ? "text" : "password"} {...register("confirm")} aria-invalid={!!errors.confirm} aria-describedby={errors.confirm ? "confirm-error" : undefined} className="w-full rounded border px-3 py-2" />
        {fieldError("confirm")}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("terms")} /> I accept the terms
      </label>
      {fieldError("terms")}

      <button type="submit" disabled={isSubmitted && !isValid} className="w-full rounded bg-blue-600 py-2 text-white disabled:opacity-50">
        Create account
      </button>
    </form>
  );
}
```
</details>

---

### 19.6 Shopping Cart — 60 minutes

**Requirements:** product grid with add-to-cart · cart drawer/panel with items, quantity +/−, remove · subtotal, tax (10%), total · quantity cannot go below 1 (or 0 removes) · empty cart state · cart count badge in header · persist cart in localStorage.

**Evaluation criteria:** state shape, reducer or context, derived totals, immutable updates, component split.

**Test cases:**
1. Adding the same product twice shows quantity 2, not two rows.
2. Increasing quantity updates line total and grand total.
3. Removing the last item shows the empty state and badge 0.
4. Tax is 10% of subtotal, rounded to 2 decimals.
5. Reloading restores the cart.

<details>
<summary>Reference solution</summary>

Use the `useReducer` + Context cart from §6.3. Add a `CartDrawer` component:

```tsx
function CartDrawer() {
  const { items, total, count, dispatch } = useCart();
  const tax = Math.round(total * 0.1 * 100) / 100;

  return (
    <aside aria-label="Shopping cart" className="w-80 border-l p-4">
      <h2 className="mb-3 font-semibold">Cart ({count})</h2>
      {items.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-2">
                <span className="flex-1">{item.name}</span>
                <div className="flex items-center gap-1">
                  <button aria-label={`Decrease ${item.name}`} onClick={() => dispatch({ type: "setQty", id: item.id, quantity: item.quantity - 1 })} className="rounded border px-2">−</button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button aria-label={`Increase ${item.name}`} onClick={() => dispatch({ type: "setQty", id: item.id, quantity: item.quantity + 1 })} className="rounded border px-2">+</button>
                </div>
                <span className="w-16 text-right">${(item.price * item.quantity).toFixed(2)}</span>
                <button aria-label={`Remove ${item.name}`} onClick={() => dispatch({ type: "remove", id: item.id })} className="text-red-600">×</button>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1 border-t pt-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>${total.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt>Tax (10%)</dt><dd>${tax.toFixed(2)}</dd></div>
            <div className="flex justify-between font-semibold"><dt>Total</dt><dd>${(total + tax).toFixed(2)}</dd></div>
          </dl>
        </>
      )}
    </aside>
  );
}
```
</details>

---

### 19.7 Data Table — 60 minutes

**Requirements:** columns: name, email, role, status, joined date · sortable columns (asc/desc toggle) · search by name/email · filter by role and status · pagination (10 per page) · row selection with select-all checkbox · bulk delete action · loading skeleton and empty state.

**Evaluation criteria:** derived state composition, sort correctness (dates and strings), selection state, accessibility (`aria-sort`, checkbox labels).

**Test cases:**
1. Clicking "Name" sorts A–Z; clicking again sorts Z–A.
2. Sorting by "Joined" compares dates, not strings.
3. Search "ali" filters rows and resets to page 1.
4. Select-all selects only the current page's rows.
5. Bulk delete removes selected rows and clears selection.
6. Empty result shows the empty state.

<details>
<summary>Reference solution (core logic)</summary>

```tsx
import { useMemo, useState } from "react";

type User = { id: number; name: string; email: string; role: "admin" | "user"; status: "active" | "inactive"; joined: string };
type SortKey = "name" | "email" | "joined";

export function UsersTable({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [dir, setDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const pageSize = 10;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users
      .filter((u) => (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)))
      .filter((u) => role === "all" || u.role === role)
      .filter((u) => status === "all" || u.status === status)
      .sort((a, b) => {
        const cmp = sortKey === "joined"
          ? new Date(a.joined).getTime() - new Date(b.joined).getTime()
          : String(a[sortKey]).localeCompare(String(b[sortKey]));
        return dir === "asc" ? cmp : -cmp;
      });
  }, [users, query, role, status, sortKey, dir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setDir("asc"); }
  };

  const allOnPageSelected = rows.length > 0 && rows.every((r) => selected.has(r.id));
  const toggleAll = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) rows.forEach((r) => next.delete(r.id));
      else rows.forEach((r) => next.add(r.id));
      return next;
    });
  };
  const toggleRow = (id: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search name or email" aria-label="Search users" className="rounded border px-3 py-1" />
        <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} aria-label="Filter by role" className="rounded border px-2 py-1">
          <option value="all">All roles</option><option value="admin">Admin</option><option value="user">User</option>
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Filter by status" className="rounded border px-2 py-1">
          <option value="all">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option>
        </select>
        <button disabled={selected.size === 0} className="ml-auto rounded bg-red-600 px-3 py-1 text-white disabled:opacity-40">
          Delete selected ({selected.size})
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="py-8 text-center text-gray-500">No users found.</p>
      ) : (
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="p-2"><input type="checkbox" checked={allOnPageSelected} onChange={toggleAll} aria-label="Select all rows on this page" /></th>
              {(["name", "email", "joined"] as SortKey[]).map((key) => (
                <th key={key} className="p-2" aria-sort={sortKey === key ? (dir === "asc" ? "ascending" : "descending") : "none"}>
                  <button onClick={() => toggleSort(key)}>{key[0].toUpperCase() + key.slice(1)} {sortKey === key ? (dir === "asc" ? "▲" : "▼") : ""}</button>
                </th>
              ))}
              <th className="p-2">Role</th><th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2"><input type="checkbox" checked={selected.has(u.id)} onChange={() => toggleRow(u.id)} aria-label={`Select ${u.name}`} /></td>
                <td className="p-2">{u.name}</td><td className="p-2">{u.email}</td>
                <td className="p-2">{new Date(u.joined).toLocaleDateString()}</td>
                <td className="p-2">{u.role}</td><td className="p-2">{u.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="mt-3 flex items-center gap-2">
        <button onClick={() => setPage((p) => p - 1)} disabled={currentPage === 1} className="rounded border px-3 py-1 disabled:opacity-40">Prev</button>
        <span className="text-sm">Page {currentPage} of {totalPages}</span>
        <button onClick={() => setPage((p) => p + 1)} disabled={currentPage === totalPages} className="rounded border px-3 py-1 disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}
```
</details>

---

### 19.8 Authentication UI — 60 minutes

**Requirements:** login and register tabs · email/password fields with validation · show/hide password · loading state on submit · error banner for failed login · success redirect to a protected dashboard · logout button · persist session across reload · protected route redirects to login.

**Evaluation criteria:** form handling, loading/error states, route protection, context usage, accessibility.

**Test cases:**
1. Invalid email shows an inline error.
2. Wrong credentials show an error banner and keep the form values.
3. Submit button shows a spinner and is disabled while loading.
4. After login, the dashboard is visible and the login page redirects away.
5. Reloading keeps the user logged in.
6. Logout returns to login and protected routes redirect.

<details>
<summary>Reference solution</summary>

Use the `AuthProvider`, `useAuth`, `LoginPage`, and `ProtectedRoute` from §10.12 and §5.18. Add a register tab that calls `register()` from the context and a `Dashboard` with a logout button:

```tsx
function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <main className="p-6">
      <h1>Welcome, {user?.name}</h1>
      <button onClick={async () => { await logout(); navigate("/login"); }}>Log out</button>
    </main>
  );
}
```
</details>

---

### 19.9 Dashboard — 90 minutes

**Requirements:** sidebar navigation (Overview, Analytics, Settings) · topbar with search and user menu · 4 KPI cards (revenue, users, orders, conversion) with trend indicators · line chart of revenue over 12 months · recent orders table · responsive: sidebar collapses to icons on tablet, drawer on mobile · dark mode toggle.

**Evaluation criteria:** layout composition, component reuse, responsive behavior, chart integration, clean data flow.

**Test cases:**
1. Sidebar navigation switches the active section.
2. KPI cards render values and positive/negative trends correctly.
3. Chart renders all 12 months.
4. On mobile width, the sidebar becomes a drawer toggled by a menu button.
5. Dark mode persists across reload.

<details>
<summary>Reference solution (structure)</summary>

```tsx
// Layout
function DashboardLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid min-h-dvh grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-20 w-60 bg-gray-900 text-white transition-transform md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <nav className="p-4">
          <ul className="space-y-1">
            {["Overview", "Analytics", "Settings"].map((item) => (
              <li key={item}><a href={`#${item.toLowerCase()}`} className="block rounded px-3 py-2 hover:bg-gray-800">{item}</a></li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="flex flex-col">
        <header className="flex items-center gap-3 border-b p-4">
          <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle sidebar">☰</button>
          <h1 className="font-semibold">Dashboard</h1>
        </header>
        <main className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="Revenue" value="$48,200" trend={12.5} />
          <KpiCard label="Users" value="2,340" trend={8.1} />
          <KpiCard label="Orders" value="1,120" trend={-2.3} />
          <KpiCard label="Conversion" value="3.4%" trend={0.6} />
          <div className="sm:col-span-2 xl:col-span-4"><RevenueChart /></div>
          <div className="sm:col-span-2 xl:col-span-4"><RecentOrders /></div>
        </main>
      </div>
    </div>
  );
}

function KpiCard({ label, value, trend }: { label: string; value: string; trend: number }) {
  const positive = trend >= 0;
  return (
    <article className="rounded-xl border p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
      <p className={positive ? "text-sm text-green-600" : "text-sm text-red-600"}>
        {positive ? "▲" : "▼"} {Math.abs(trend)}% vs last month
      </p>
    </article>
  );
}
```
Use Recharts for `RevenueChart` (see the `charts` skill / shadcn charts).
</details>

---

### 19.10 Full-Stack CRUD Application — 2–3 hours

**Requirements:** a complete "Notes" app: register/login (JWT) · create, read, update, delete notes · search notes · pin/unpin · tags · pagination · loading/error/empty states · validation on client and server · protected routes · deployed or runnable with one command.

**Evaluation criteria:** end-to-end correctness, API design, validation, auth, error handling, code organization, README.

**Test cases:**
1. Unauthenticated users are redirected to login and get 401 from the API.
2. A user cannot read, update, or delete another user's notes (404).
3. Creating a note with an empty title returns 400 with a field error.
4. Search filters notes by title and content.
5. Pinned notes appear first.
6. Refreshing the page keeps the session and data.
7. Logout clears the session and blocks protected routes.

<details>
<summary>Reference solution outline</summary>

**Backend**

```ts
// models/note.model.ts
const noteSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  content: { type: String, default: "", maxlength: 10000 },
  tags: [{ type: String, lowercase: true, trim: true }],
  pinned: { type: Boolean, default: false },
  owner: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
}, { timestamps: true });
noteSchema.index({ owner: 1, pinned: -1, updatedAt: -1 });

// routes/note.routes.ts
router.use(requireAuth);
router.get("/", listNotes);          // ?page&limit&search&tag
router.post("/", validate(createNoteSchema), createNote);
router.get("/:id", getNote);
router.patch("/:id", validate(updateNoteSchema), updateNote);
router.delete("/:id", deleteNote);
```

```ts
// services/note.service.ts (key parts)
export async function listNotes(query: any, userId: string) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Number(query.limit) || 10);
  const filter: any = { owner: userId };
  if (query.search) filter.$or = [
    { title: { $regex: escapeRegex(query.search), $options: "i" } },
    { content: { $regex: escapeRegex(query.search), $options: "i" } },
  ];
  if (query.tag) filter.tags = query.tag;
  const [data, total] = await Promise.all([
    NoteModel.find(filter).sort({ pinned: -1, updatedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    NoteModel.countDocuments(filter),
  ]);
  return { data, meta: { page, limit, total, pages: Math.ceil(total / limit) } };
}

export async function updateNote(id: string, input: any, userId: string) {
  const note = await NoteModel.findOneAndUpdate({ _id: id, owner: userId }, input, { new: true, runValidators: true });
  if (!note) throw new AppError("Note not found", 404);
  return note;
}
```

**Frontend:** `NotesPage` with `NoteForm`, `NoteCard`, `NoteFilters`, `Pagination`; `useNotes` hook using RTK Query or TanStack Query with invalidation after mutations; `ProtectedRoute` around `/notes`.

**Validation (shared):**

```ts
export const createNoteSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  content: z.string().max(10000).optional(),
  tags: z.array(z.string().trim().min(1)).max(10).optional(),
  pinned: z.boolean().optional(),
});
```
</details>

### 🛠 Machine Coding Practice Plan

1. Do one challenge per week with a timer and no AI assistance.
2. After each, write down: what you finished, what you missed, and one thing to improve.
3. Re-do the ones you failed after one week.
4. Record your screen and review your narration — interviewers score communication.

---

## 20. 90-Day & 120-Day Study Plans + Trackers

### 20.1 Daily study schedule (realistic, 4–6 hours/day)

| Time | Activity | Duration |
| --- | --- | --- |
| Morning | **Learn** — read the topic, type every example | 90 min |
| Morning | **Practice** — exercises / coding challenges | 60 min |
| Afternoon | **Build** — work on the current project | 90–120 min |
| Evening | **DSA** — 1–2 problems | 45 min |
| Evening | **Revise** — flashcards / interview Q&A from previous days | 20 min |
| Night | **Log** — update trackers, commit code, note questions | 10 min |

**If you only have 2 hours/day:** 45 min learn, 45 min build, 30 min DSA. Consistency beats intensity.

### 20.2 Weekly revision schedule

| Day | Focus |
| --- | --- |
| Monday | New topic + exercises |
| Tuesday | New topic + exercises |
| Wednesday | New topic + project work |
| Thursday | New topic + project work |
| Friday | Project work + code review of your own code |
| Saturday | **Deep practice:** machine coding challenge or DSA set + project |
| Sunday | **Revision:** re-read notes, re-solve 2 old problems, answer 10 interview questions out loud, plan next week |

### 20.3 90-Day Roadmap (Beginner → Job-Ready)

**Phase 1 — Foundations (Days 1–21)**

| Days | Topics | Deliverable |
| --- | --- | --- |
| 1–2 | Setup, terminal, VS Code, Git basics | GitHub account, first repo |
| 3–7 | JavaScript fundamentals (§2.1–2.14) | 15 JS challenges solved |
| 8–11 | Closures, event loop, `this`, prototypes, classes, modules | 10 more challenges + notes |
| 12–14 | Async JS: callbacks, promises, async/await, fetch | Weather app (vanilla JS) |
| 15–17 | DOM, events, storage, error handling | Todo app (vanilla JS) |
| 18–21 | HTML & CSS, Flexbox, Grid, responsive, Tailwind | Responsive landing page + dashboard shell |

**Phase 2 — React (Days 22–42)**

| Days | Topics | Deliverable |
| --- | --- | --- |
| 22–25 | JSX, components, props, state, lists, events, forms | Counter, Todo, Profile card |
| 26–30 | Hooks: useState, useEffect, useRef, useContext, useReducer, useMemo, useCallback | Search filter, Modal, Tabs, Accordion |
| 31–34 | Custom hooks, Context, React Router, protected routes | Multi-page app with theme + auth UI |
| 35–38 | Redux Toolkit, RTK Query, API integration, RHF + Zod | Task manager frontend with mock API |
| 39–42 | TypeScript with React, Vitest + RTL, performance | Convert task manager to TS + tests |

**Phase 3 — Backend (Days 43–63)**

| Days | Topics | Deliverable |
| --- | --- | --- |
| 43–46 | Node.js: modules, fs, streams, events, event loop | CLI tool + raw HTTP server |
| 47–51 | Express: routing, middleware, controllers, services, errors | REST API for tasks |
| 52–56 | MongoDB & Mongoose: CRUD, schema, indexes, aggregation, populate | Tasks API with MongoDB |
| 57–60 | Auth: bcrypt, JWT, refresh tokens, cookies, RBAC, reset password | Complete auth system |
| 61–63 | Validation (Zod), security (helmet, CORS, rate limit), Swagger | Hardened, documented API |

**Phase 4 — Full Stack & Advanced (Days 64–80)**

| Days | Topics | Deliverable |
| --- | --- | --- |
| 64–68 | Connect React + Express, axios interceptors, protected routes | Full-stack Task Manager deployed |
| 69–72 | Redis caching, rate limiting, BullMQ queues | Cached API + email queue |
| 73–76 | Socket.IO real-time chat | Real-time chat app |
| 77–80 | Testing: Vitest, Supertest, RTL, Playwright | Tests for Task Manager + Chat |

**Phase 5 — DevOps, DSA & Interviews (Days 81–90)**

| Days | Topics | Deliverable |
| --- | --- | --- |
| 81–83 | Docker, Docker Compose, GitHub Actions | Dockerized app + CI workflow |
| 84–85 | AWS EC2, Nginx, PM2, Atlas, SSL, domain | Deployed production app |
| 86–88 | DSA patterns + 30 problems | Problem tracker filled |
| 89–90 | Interview Q&A, mock interviews, resume, portfolio README | Portfolio ready, apply to jobs |

### 20.4 120-Day Advanced Roadmap (adds depth & scale)

After the 90-day plan, add 30 days:

| Days | Topics | Deliverable |
| --- | --- | --- |
| 91–96 | TypeScript advanced: generics, utility types, shared types package | Fully typed monorepo |
| 97–102 | System design: caching, queues, scaling, rate limiting, observability | Design docs for 3 systems |
| 103–108 | Advanced project: SaaS subscription app with Stripe | Deployed SaaS starter |
| 109–114 | Advanced project: Project management platform with real-time | Deployed flagship project |
| 115–118 | DSA: trees, graphs, DP — 40 more problems | 100 problems total |
| 119–120 | Mock interviews (5 rounds), resume polish, portfolio site | Job applications sent |

### 20.5 Coding practice tracker

Copy this table into a spreadsheet or Notion page.

| Date | Problem | Pattern | Difficulty | Solved alone? | Time | Re-solve date | Confidence (1–5) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | Two Sum | Hash map | Easy | ✅ | 8m | +2d | 5 |
| | Longest Substring | Sliding window | Medium | ❌ hint | 25m | +2d | 3 |

### 20.6 Project completion tracker

| Project | Started | Core done | Auth | Tests | Deployed | README | Demo video | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Task Manager | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Blog App | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Auth System | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| E-commerce | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Admin Dashboard | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Real-Time Chat | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Inventory System | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Employee System | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| SaaS App | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| Project Platform | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |

### 20.7 Interview preparation tracker

| Area | Questions practiced | Mock interviews | Confidence (1–5) | Notes |
| --- | --- | --- | --- | --- |
| JavaScript | | | | |
| HTML & CSS | | | | |
| React | | | | |
| Node.js | | | | |
| Express | | | | |
| MongoDB & Mongoose | | | | |
| TypeScript | | | | |
| REST & System Design | | | | |
| Authentication | | | | |
| Git | | | | |
| Docker | | | | |
| AWS | | | | |
| DSA | | | | |
| Behavioral / HR | | | | |
| Machine coding | | | | |

### 20.8 Weekly review questions

1. What did I build this week, and can I demo it?
2. Which concept can I explain clearly now that I couldn't last week?
3. What did I struggle with, and what's my plan to fix it?
4. Did I commit code every day?
5. What's the one thing I'll do differently next week?

---

## 21. Resources & Official Documentation

### JavaScript

- MDN Web Docs — https://developer.mozilla.org/en-US/docs/Web/JavaScript
- JavaScript.info — https://javascript.info
- ECMAScript spec (reference) — https://tc39.es/ecma262/
- You Don't Know JS Yet (book series) — https://github.com/getify/You-Dont-Know-JS

### HTML & CSS

- MDN HTML — https://developer.mozilla.org/en-US/docs/Web/HTML
- MDN CSS — https://developer.mozilla.org/en-US/docs/Web/CSS
- web.dev Learn CSS — https://web.dev/learn/css
- Flexbox Froggy — https://flexboxfroggy.com
- Grid Garden — https://cssgridgarden.com
- Tailwind CSS Docs — https://tailwindcss.com/docs
- WAI-ARIA Practices — https://www.w3.org/WAI/ARIA/apg/

### React

- React Docs — https://react.dev
- React Router — https://reactrouter.com
- Redux Toolkit — https://redux-toolkit.js.org
- TanStack Query — https://tanstack.com/query
- React Hook Form — https://react-hook-form.com
- Zod — https://zod.dev
- Testing Library — https://testing-library.com/docs/react-testing-library/intro
- Vitest — https://vitest.dev

### Node.js & Express

- Node.js Docs — https://nodejs.org/docs/latest/api/
- Node.js Learn — https://nodejs.org/en/learn
- Express Docs — https://expressjs.com
- Express Security Best Practices — https://expressjs.com/en/advanced/best-practice-security.html
- Pino — https://getpino.io
- Socket.IO — https://socket.io/docs/v4
- BullMQ — https://docs.bullmq.io

### MongoDB & Mongoose

- MongoDB Manual — https://www.mongodb.com/docs/manual/
- MongoDB University (free courses) — https://learn.mongodb.com
- Mongoose Docs — https://mongoosejs.com/docs/
- MongoDB Atlas — https://www.mongodb.com/atlas
- MongoDB Compass — https://www.mongodb.com/products/compass

### TypeScript

- TypeScript Handbook — https://www.typescriptlang.org/docs/handbook/intro.html
- TypeScript Playground — https://www.typescriptlang.org/play
- Total TypeScript (free tutorials) — https://www.totaltypescript.com/tutorials

### Git & GitHub

- Pro Git Book — https://git-scm.com/book/en/v2
- GitHub Docs — https://docs.github.com
- Learn Git Branching (interactive) — https://learngitbranching.js.org
- Conventional Commits — https://www.conventionalcommits.org

### Redis, Docker, AWS

- Redis Docs — https://redis.io/docs/latest/
- Docker Docs — https://docs.docker.com
- Docker Compose — https://docs.docker.com/compose/
- AWS EC2 Docs — https://docs.aws.amazon.com/ec2/
- AWS S3 Docs — https://docs.aws.amazon.com/s3/
- AWS IAM Best Practices — https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- Nginx Docs — https://nginx.org/en/docs/
- PM2 Docs — https://pm2.keymetrics.io/docs/
- Let's Encrypt / Certbot — https://certbot.eff.org

### Testing

- Vitest Docs — https://vitest.dev/guide/
- Supertest — https://github.com/ladjs/supertest
- Playwright — https://playwright.dev/docs/intro
- Postman Learning Center — https://learning.postman.com

### DSA

- NeetCode Roadmap — https://neetcode.io/roadmap
- LeetCode — https://leetcode.com
- Big-O Cheat Sheet — https://www.bigocheatsheet.com
- VisuAlgo — https://visualgo.net

### Interview & Career

- Tech Interview Handbook — https://www.techinterviewhandbook.org
- System Design Primer — https://github.com/donnemartin/system-design-primer
- Frontend Interview Handbook — https://www.frontendinterviewhandbook.com
- Roadmap.sh MERN — https://roadmap.sh/full-stack

---

## 22. Master Progress Checklist

### JavaScript

- [ ] Variables, data types, type conversion
- [ ] Operators, conditionals, loops
- [ ] Functions, arrow functions, scope, hoisting
- [ ] Closures
- [ ] Arrays, objects, array methods
- [ ] Destructuring, spread/rest, template literals
- [ ] Optional chaining, nullish coalescing
- [ ] ES6+ features
- [ ] Callbacks, promises, async/await
- [ ] Event loop, microtasks, macrotasks
- [ ] Execution context, call stack
- [ ] `this`, prototypes, classes
- [ ] Modules (CommonJS & ESM)
- [ ] Error handling
- [ ] DOM, events, bubbling, delegation
- [ ] Fetch API
- [ ] LocalStorage & SessionStorage
- [ ] 50 JS coding challenges completed

### HTML & CSS

- [ ] Semantic HTML
- [ ] Forms & validation
- [ ] Tables
- [ ] Accessibility
- [ ] SEO basics
- [ ] HTML5 features
- [ ] Selectors & specificity
- [ ] Box model
- [ ] Display & positioning
- [ ] Flexbox
- [ ] CSS Grid
- [ ] Responsive design & media queries
- [ ] Animations & transitions
- [ ] Pseudo-classes & pseudo-elements
- [ ] CSS variables
- [ ] Tailwind CSS
- [ ] Component styling patterns
- [ ] UI building challenges completed

### React

- [ ] JSX, components, props, state
- [ ] Conditional rendering, lists & keys
- [ ] Event handling, forms, controlled components
- [ ] Lifting state up
- [ ] `useState`, `useEffect`, `useRef`
- [ ] `useContext`, `useReducer`
- [ ] `useMemo`, `useCallback`, `useId`, `useTransition`
- [ ] Custom hooks
- [ ] Context API
- [ ] React Router & protected routes
- [ ] Lazy loading & Suspense
- [ ] Error boundaries
- [ ] Performance optimization & `React.memo`
- [ ] Redux Toolkit
- [ ] RTK Query
- [ ] API integration (axios)
- [ ] React Hook Form + Zod
- [ ] TypeScript with React
- [ ] Component architecture & reusable components
- [ ] Testing with Vitest + RTL
- [ ] 60 React challenges completed

### Node.js & Express

- [ ] Node architecture, V8, event loop
- [ ] Modules, npm, package.json
- [ ] fs, path, os, events, streams, buffers, http, crypto
- [ ] Environment variables & process
- [ ] Error handling & async patterns
- [ ] Worker threads & clustering
- [ ] Node security & performance
- [ ] Express server, routing, middleware
- [ ] Request/response, params, query, body
- [ ] REST API design
- [ ] Controllers & services
- [ ] Error-handling middleware
- [ ] Auth & role middleware
- [ ] File uploads (Multer)
- [ ] CORS, rate limiting, Helmet, cookies
- [ ] API versioning
- [ ] Pagination, sorting, filtering
- [ ] MVC architecture
- [ ] Swagger documentation

### MongoDB & Mongoose

- [ ] NoSQL concepts, documents, collections, BSON
- [ ] CRUD operations
- [ ] Query & update operators
- [ ] Aggregation pipeline
- [ ] Indexing & compound indexes
- [ ] Text search
- [ ] Transactions
- [ ] Replication & sharding
- [ ] Schema design: embedding vs referencing
- [ ] Performance & Atlas / Compass
- [ ] Mongoose schemas, models, validation
- [ ] Middleware/hooks
- [ ] Population
- [ ] Virtuals, instance & static methods
- [ ] Aggregation & transactions in Mongoose
- [ ] Relationships

### Authentication & Authorization

- [ ] Registration & login
- [ ] bcrypt password hashing
- [ ] JWT access tokens
- [ ] Refresh tokens & rotation
- [ ] HTTP-only cookies
- [ ] Logout & logout-all
- [ ] Forgot & reset password
- [ ] Email verification
- [ ] Google OAuth
- [ ] RBAC & permission-based access
- [ ] Protected routes (client + server)
- [ ] Session management & token expiration
- [ ] Auth security checklist
- [ ] Complete auth system built

### TypeScript

- [ ] Type annotations & primitives
- [ ] Arrays & tuples
- [ ] Interfaces & types
- [ ] Unions & intersections
- [ ] Enums
- [ ] Functions & generics
- [ ] Type narrowing & type guards
- [ ] Utility types
- [ ] Classes & modules
- [ ] Async function types
- [ ] React with TypeScript
- [ ] Express with TypeScript
- [ ] Mongoose with TypeScript
- [ ] API response & error typing
- [ ] tsconfig.json

### Git & GitHub

- [ ] Git fundamentals & repo creation
- [ ] Clone & fork
- [ ] Add, commit, push, pull
- [ ] Branches
- [ ] Merge & rebase
- [ ] Merge conflicts
- [ ] Pull requests
- [ ] Stash, reset, revert, cherry-pick
- [ ] Git workflows
- [ ] Conventional commits
- [ ] `.gitignore`
- [ ] GitHub collaboration

### Redis & Advanced Backend

- [ ] Redis fundamentals & data types
- [ ] Caching & invalidation
- [ ] Session storage
- [ ] Rate limiting with Redis
- [ ] Redis with Node.js
- [ ] Background jobs & BullMQ
- [ ] Message queues
- [ ] WebSockets & Socket.IO
- [ ] Real-time application patterns
- [ ] Database optimization
- [ ] Logging & monitoring

### Testing

- [ ] Unit testing (Vitest)
- [ ] Integration testing (Supertest)
- [ ] API testing (Postman)
- [ ] Component testing (RTL)
- [ ] End-to-end testing (Playwright)
- [ ] TDD
- [ ] Mocking
- [ ] Test coverage

### Deployment & DevOps

- [ ] Linux & Ubuntu commands
- [ ] SSH
- [ ] Environment variables in production
- [ ] Nginx
- [ ] PM2
- [ ] Docker & Dockerfile
- [ ] Docker Compose
- [ ] AWS fundamentals (EC2, S3, IAM, VPC)
- [ ] Cloud deployment
- [ ] CI/CD with GitHub Actions
- [ ] SSL certificates
- [ ] Domain configuration
- [ ] Production logging & monitoring
- [ ] Deployment troubleshooting
- [ ] Complete MERN app deployed to AWS

### Projects

- [ ] Task Management Application
- [ ] Blog Application
- [ ] Authentication System
- [ ] E-commerce Application
- [ ] Admin Dashboard
- [ ] Real-Time Chat Application
- [ ] Inventory Management System
- [ ] Employee Management System
- [ ] SaaS Subscription Application
- [ ] Full-Stack Project Management Platform

### DSA & Interviews

- [ ] Time & space complexity
- [ ] Arrays, strings, hash maps
- [ ] Two pointers & sliding window
- [ ] Stack & queue
- [ ] Linked lists
- [ ] Recursion & backtracking
- [ ] Binary search
- [ ] Sorting
- [ ] Trees
- [ ] Graphs
- [ ] Dynamic programming
- [ ] 100 DSA problems completed
- [ ] JavaScript interview questions
- [ ] HTML/CSS interview questions
- [ ] React interview questions
- [ ] Node/Express interview questions
- [ ] MongoDB/Mongoose interview questions
- [ ] TypeScript interview questions
- [ ] REST & system design questions
- [ ] Auth interview questions
- [ ] Git, Docker, AWS questions
- [ ] HR & behavioral questions
- [ ] Project explanation prepared
- [ ] Debugging scenarios practiced
- [ ] Machine coding challenges (all 10)
- [ ] Mock interviews completed

---

## Final Goal

By completing this roadmap you will be able to:

1. ✅ Develop complete MERN stack applications independently.
2. ✅ Design and build scalable REST APIs.
3. ✅ Implement secure authentication and authorization.
4. ✅ Work with MongoDB and Redis.
5. ✅ Build responsive React applications using TypeScript.
6. ✅ Debug real-world frontend and backend issues.
7. ✅ Deploy production-ready applications.
8. ✅ Solve frontend machine coding challenges.
9. ✅ Answer MERN stack technical interview questions confidently.
10. ✅ Apply for Junior and Mid-Level Full Stack Developer positions.

---

**Built with ❤️ for developers who finish what they start.**

> *"The best time to start was yesterday. The second best time is now."* — Start with Day 1, Section 1. Commit something today.

