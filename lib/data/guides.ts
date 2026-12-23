export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; code: string }
  | { type: "tip"; title: string; text: string };

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  tag: string;
  readMinutes: number;
  content: GuideBlock[];
}

export const guides: Guide[] = [
  {
    slug: "html-css-responsive-page-layout",
    title: "HTML & CSS: build a responsive page layout",
    excerpt: "Start here if you are new to web development",
    topic: "HTML & CSS",
    tag: "Guide",
    readMinutes: 6,
    content: [
      {
        type: "p",
        text: "A web page is two things: HTML gives the meaning, and CSS gives the look. When both are written well, the page works on a phone, a tablet, and a laptop without extra fixes. This guide shows the parts you will use on almost every project.",
      },
      { type: "h2", text: "1. Start with semantic HTML" },
      {
        type: "p",
        text: "Semantic tags tell the browser and screen readers what each part of the page is. Do not use a div for everything. Use the tag that matches the job.",
      },
      {
        type: "code",
        language: "html",
        code: `<header>
  <nav>
    <a href="/">Home</a>
    <a href="/courses">Courses</a>
  </nav>
</header>

<main>
  <article>
    <h1>Learn CSS layout</h1>
    <p>Short and clear introduction.</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 Waleed Afzal</p>
</footer>`,
      },
      {
        type: "tip",
        title: "Quick rule",
        text: "One h1 per page. Headings go in order: h1, then h2, then h3. Never skip a level just to make text smaller.",
      },
      { type: "h2", text: "2. Understand the box model" },
      {
        type: "p",
        text: "Every element is a box. The box has content, padding, a border, and margin. By default, width means only the content. That makes layouts hard to size. Fix it once at the top of your CSS.",
      },
      {
        type: "code",
        language: "css",
        code: `*, *::before, *::after {
  box-sizing: border-box;
}

.card {
  width: 100%;
  padding: 1.5rem;
  border: 1px solid #16181d;
  margin-bottom: 1rem;
}`,
      },
      {
        type: "p",
        text: "With border-box, width includes padding and border. Padding never makes your card wider than the space you gave it.",
      },
      { type: "h2", text: "3. Write mobile-first CSS" },
      {
        type: "p",
        text: "Design for the small screen first. Then add rules for wider screens with min-width media queries. One column on a phone is easy. Three columns on a laptop is also easy when you start from one column.",
      },
      {
        type: "code",
        language: "css",
        code: `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
      },
      { type: "h2", text: "4. Choose flex or grid on purpose" },
      {
        type: "list",
        items: [
          "Use flex for one direction: a navbar, a row of buttons, a card footer.",
          "Use grid for two directions: page layouts, galleries, dashboards.",
          "Add gap instead of margins between items. It is cleaner and easier to change.",
          "Use clamp() for text that should scale with the screen: font-size: clamp(1.5rem, 4vw, 2.5rem).",
        ],
      },
      { type: "h2", text: "5. Make images and text behave" },
      {
        type: "code",
        language: "css",
        code: `img {
  max-width: 100%;
  height: auto;
  display: block;
}

body {
  line-height: 1.6;
  max-width: 72ch;
  margin-inline: auto;
}`,
      },
      { type: "h2", text: "Practice task" },
      {
        type: "p",
        text: "Build a profile card with a photo, a name, a short bio, and two buttons. On a phone it should be one column. On a screen wider than 768px, the photo should sit on the left and the text on the right. Use flex with flex-wrap and one media query.",
      },
      {
        type: "tip",
        title: "Next step",
        text: "When this feels easy, move on to the JavaScript guide. Layout skills grow fast when you can also make the page respond to clicks.",
      },
    ],
  },
  {
    slug: "javascript-closures-async-event-loop",
    title: "JavaScript: closures, async, and the event loop",
    excerpt: "The concepts interviewers ask about most",
    topic: "JavaScript",
    tag: "Guide",
    readMinutes: 8,
    content: [
      {
        type: "p",
        text: "Three JavaScript topics come up in almost every interview: closures, async code, and the event loop. They are not hard once you see the mental model. This guide builds that model with small examples.",
      },
      { type: "h2", text: "1. Closures" },
      {
        type: "p",
        text: "A closure is a function that remembers the variables from the place where it was created, even after that place has finished running. Every time you return a function from another function, you create a closure.",
      },
      {
        type: "code",
        language: "js",
        code: `function createCounter(start) {
  let count = start;

  return {
    increment() {
      count += 1;
      return count;
    },
    value() {
      return count;
    },
  };
}

const counter = createCounter(10);
counter.increment(); // 11
counter.increment(); // 12
counter.value();     // 12`,
      },
      {
        type: "p",
        text: "The variable count is private. Nothing outside createCounter can change it directly. Closures are how you build private state, memoization, and factories in plain JavaScript.",
      },
      {
        type: "tip",
        title: "Classic trap",
        text: "A var inside a for loop is shared by all callbacks. Use let, or copy the value into a local const inside the loop.",
      },
      { type: "h2", text: "2. Promises and async/await" },
      {
        type: "p",
        text: "A promise is a box for a value that will arrive later. It can be pending, fulfilled, or rejected. async/await is syntax that lets you write promise code that reads like normal code.",
      },
      {
        type: "code",
        language: "js",
        code: `async function getUser(id) {
  try {
    const res = await fetch("/api/users/" + id);
    if (!res.ok) throw new Error("Request failed");
    const user = await res.json();
    return user;
  } catch (error) {
    console.error("Could not load user:", error);
    return null;
  }
}`,
      },
      {
        type: "list",
        items: [
          "await pauses only the current async function. It never blocks the whole page.",
          "Use Promise.all when two requests do not depend on each other: const [a, b] = await Promise.all([getA(), getB()]).",
          "Always handle errors with try/catch, or with .catch() if you use .then().",
          "A function marked async always returns a promise, even when you return a plain value.",
        ],
      },
      { type: "h2", text: "3. The event loop" },
      {
        type: "p",
        text: "JavaScript runs on one thread. That thread has a call stack for running functions, a task queue for timers and events, and a microtask queue for promise callbacks. The loop does this: run the stack until it is empty, run all microtasks, take one task, and repeat.",
      },
      {
        type: "code",
        language: "js",
        code: `console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve().then(() => console.log("3"));

console.log("4");

// Output: 1, 4, 3, 2`,
      },
      {
        type: "p",
        text: "Why this order? Synchronous code runs first: 1 and 4. Then the microtask queue runs the promise callback: 3. Then the task queue runs the timer: 2. Promise callbacks always jump ahead of timers.",
      },
      { type: "h2", text: "Interview questions to prepare" },
      {
        type: "list",
        items: [
          "What is a closure? Give one real use for it.",
          "What is the difference between == and ===?",
          "Explain the output of the event loop example above.",
          "What happens if you forget to await a promise?",
          "How does Promise.all differ from running awaits one by one?",
        ],
      },
      {
        type: "tip",
        title: "Next step",
        text: "Read the React hooks guide next. Hooks depend on closures and async patterns, so this knowledge pays off right away.",
      },
    ],
  },
  {
    slug: "react-hooks-real-examples",
    title: "React hooks explained with real examples",
    excerpt: "State, effects, and refs without the confusion",
    topic: "React",
    tag: "Guide",
    readMinutes: 8,
    content: [
      {
        type: "p",
        text: "Hooks let a function component keep state, react to changes, and reach the browser. There are only a few hooks you use every day. Learn these and the rest become easy to read.",
      },
      { type: "h2", text: "1. useState: data that changes on screen" },
      {
        type: "p",
        text: "useState gives you a value and a setter. Call the setter when data changes. React redraws the component with the new value. Never change the state variable directly.",
      },
      {
        type: "code",
        language: "jsx",
        code: `import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button onClick={() => setLikes(likes + 1)}>
      Likes: {likes}
    </button>
  );
}`,
      },
      {
        type: "p",
        text: "If the next value depends on the old one, pass a function: setLikes(prev => prev + 1). This is safe when updates happen fast.",
      },
      { type: "h2", text: "2. useEffect: work outside of rendering" },
      {
        type: "p",
        text: "Rendering should be pure. Use useEffect for things the browser must do after the screen updates: fetch data, start a timer, listen to an event, or change the page title.",
      },
      {
        type: "code",
        language: "jsx",
        code: `import { useEffect, useState } from "react";

function UserCard({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      const res = await fetch("/api/users/" + userId);
      const data = await res.json();
      if (!ignore) setUser(data);
    }

    load();

    return () => {
      ignore = true;
    };
  }, [userId]);

  if (!user) return <p>Loading...</p>;
  return <h2>{user.name}</h2>;
}`,
      },
      {
        type: "list",
        items: [
          "The dependency array controls when the effect runs again. Empty array means once after mount.",
          "The function you return is the cleanup. It runs before the next effect and when the component unmounts.",
          "Do not fetch on every render. Keep the list of values the effect truly depends on.",
          "You often do not need an effect at all. If a value can be computed during render, compute it during render.",
        ],
      },
      { type: "h2", text: "3. useRef: a value that does not redraw" },
      {
        type: "p",
        text: "useRef stores a value between renders, but changing it does not redraw the component. Use it for timers, DOM nodes, and previous values.",
      },
      {
        type: "code",
        language: "jsx",
        code: `import { useRef } from "react";

function SearchBox() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} placeholder="Search" />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}`,
      },
      { type: "h2", text: "4. Build a custom hook" },
      {
        type: "p",
        text: "A custom hook is just a function that starts with use and calls other hooks. It lets you reuse logic without repeating code.",
      },
      {
        type: "code",
        language: "jsx",
        code: `import { useEffect, useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}`,
      },
      {
        type: "tip",
        title: "Rules of hooks",
        text: "Call hooks only at the top level of a component or custom hook. Never inside if statements, loops, or nested functions. React depends on the same hook order on every render.",
      },
      { type: "h2", text: "Practice task" },
      {
        type: "p",
        text: "Build a small search box. It fetches a list of notes when the text changes, shows a loading line, and cancels old requests. Use useState, useEffect with cleanup, and a custom hook called useDebounce.",
      },
    ],
  },
  {
    slug: "nextjs-app-router-routing-data-fetching",
    title: "Next.js App Router: routing and data fetching",
    excerpt: "Build full-stack pages the modern way",
    topic: "Next.js",
    tag: "Guide",
    readMinutes: 8,
    content: [
      {
        type: "p",
        text: "The App Router is the current routing system in Next.js. Folders become routes, files decide what renders, and server components fetch data directly. This guide gives you the full picture in five short parts.",
      },
      { type: "h2", text: "1. Folders are routes" },
      {
        type: "p",
        text: "Inside the app folder, each folder with a page.tsx becomes a URL. A folder name in square brackets becomes a dynamic segment.",
      },
      {
        type: "code",
        language: "text",
        code: `app/
  page.tsx              -> /
  courses/
    page.tsx            -> /courses
    [slug]/
      page.tsx          -> /courses/my-course
  layout.tsx            -> shared shell for all routes`,
      },
      {
        type: "p",
        text: "layout.tsx wraps every page in its folder. It keeps its state between page changes, so put the navbar and footer there.",
      },
      { type: "h2", text: "2. Server components by default" },
      {
        type: "p",
        text: "Every component in the App Router is a server component unless you add use client. Server components run on the server and can read the database directly. Keep them as the default. Add use client only when you need state, effects, event handlers, or browser APIs.",
      },
      {
        type: "list",
        items: [
          "Server component: fetch data, render pages, use secrets safely.",
          "Client component: buttons with onClick, forms with state, useState and useEffect.",
          "A client component cannot import a server-only function. A server component can render a client component.",
        ],
      },
      { type: "h2", text: "3. Fetch data in an async component" },
      {
        type: "code",
        language: "tsx",
        code: `// app/courses/[slug]/page.tsx
export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) notFound();

  return (
    <article>
      <h1>{course.title}</h1>
      <p>{course.summary}</p>
    </article>
  );
}`,
      },
      {
        type: "p",
        text: "In this version of Next.js, params is a promise. Always await it. The same is true for searchParams.",
      },
      { type: "h2", text: "4. Use the special files" },
      {
        type: "list",
        items: [
          "loading.tsx shows a fallback while the page loads.",
          "error.tsx catches errors in that route segment. It must be a client component.",
          "not-found.tsx renders when you call notFound().",
          "route.ts creates an API endpoint, for example app/api/orders/route.ts.",
        ],
      },
      {
        type: "code",
        language: "ts",
        code: `// app/api/health/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true });
}`,
      },
      { type: "h2", text: "5. Pass data to client parts" },
      {
        type: "p",
        text: "Fetch on the server, then pass plain values as props to client components. Keep the client part small. For example, fetch the product list on the server and pass it to a small client search box that filters it.",
      },
      {
        type: "tip",
        title: "Common mistake",
        text: "Do not add use client to the whole page just to make one button work. Move the button into its own client component instead.",
      },
    ],
  },
  {
    slug: "mongodb-mongoose-model-your-data",
    title: "MongoDB & Mongoose: model your data",
    excerpt: "Schemas, queries, and relations step by step",
    topic: "MongoDB",
    tag: "Guide",
    readMinutes: 7,
    content: [
      {
        type: "p",
        text: "MongoDB stores data as flexible documents. Mongoose adds schemas, validation, and helpful queries on top. This guide shows how to model a small app with users, courses, and orders.",
      },
      { type: "h2", text: "1. Documents and collections" },
      {
        type: "p",
        text: "A document is one JSON-like record. A collection is a group of documents, like a table in SQL. There is no fixed column list, but you should still keep each collection consistent.",
      },
      { type: "h2", text: "2. Write a schema and a model" },
      {
        type: "code",
        language: "ts",
        code: `import mongoose, { Schema, Model } from "mongoose";

export interface ICourse {
  title: string;
  slug: string;
  price: number;
  tags: string[];
  status: "draft" | "published";
}

const CourseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true },
    price: { type: Number, required: true, min: 0 },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
  },
  { timestamps: true }
);

export const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);`,
      },
      {
        type: "p",
        text: "The mongoose.models check matters in Next.js. Hot reload runs the file many times. Without the check, Mongoose throws an error about the model already existing.",
      },
      { type: "h2", text: "3. Create, read, update, delete" },
      {
        type: "code",
        language: "ts",
        code: `// Create
const course = await Course.create({ title: "React Basics", slug: "react-basics", price: 1500 });

// Read with a filter and sort
const published = await Course.find({ status: "published" }).sort({ createdAt: -1 }).lean();

// Update
await Course.findByIdAndUpdate(course._id, { price: 1200 }, { new: true });

// Delete
await Course.findByIdAndDelete(course._id);`,
      },
      {
        type: "p",
        text: "Use .lean() for read-only queries. It returns plain objects instead of Mongoose documents, so it is faster and easier to pass to React.",
      },
      { type: "h2", text: "4. Connect documents with ref and populate" },
      {
        type: "code",
        language: "ts",
        code: `const OrderSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  status: { type: String, enum: ["pending", "paid", "cancelled"], default: "pending" },
});

const orders = await Order.find({ userId: user.id })
  .populate("courseId", "title slug price")
  .lean();`,
      },
      {
        type: "list",
        items: [
          "Embed small data that always travels with the parent, like order items.",
          "Reference data that changes often or is shared, like users and courses.",
          "Add an index to fields you filter or sort on: CourseSchema.index({ status: 1, createdAt: -1 }).",
          "Validate input with a schema library like Zod before it reaches Mongoose. Users can send anything.",
        ],
      },
      { type: "h2", text: "5. A safe connection helper" },
      {
        type: "code",
        language: "ts",
        code: `import mongoose from "mongoose";

let cached = global.mongoose ?? { conn: null, promise: null };
global.mongoose = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI as string);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}`,
      },
      {
        type: "tip",
        title: "Keep secrets on the server",
        text: "Never print MONGODB_URI to logs or send it to the browser. Only use it in server code and API routes.",
      },
      { type: "h2", text: "Practice task" },
      {
        type: "p",
        text: "Model a notes app with User, Note, and Tag collections. A note belongs to one user and can have many tags. Write queries to list a user's notes newest first, then add an index for that query.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
