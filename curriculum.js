// ─────────────────────────────────────────────────────────────────────────────
// JS MASTERCLASS — 10-WEEK CURRICULUM
// Each lesson has: id, title, icon, xp, intro, concept (code string), tip, tasks[]
// Each task has: q (question), desc, starter (code), check(code, output) → {pass, score, fb}
// ─────────────────────────────────────────────────────────────────────────────

const CURRICULUM = [
  // ─── WEEK 1 ───────────────────────────────────────────────────────────────
  {
    week: 1,
    title: "Absolute Beginnings",
    lessons: [
      {
        id: "w1l1",
        title: "What is JavaScript?",
        icon: "🌐",
        xp: 40,
        intro:
          "JavaScript is the programming language of the web. It runs in every browser and makes websites interactive — from button clicks to live searches. In this lesson you write your very first lines!",
        concept: `// Use console.log() to print things to the console
console.log("Hello, World!");
console.log(2 + 2);         // 4
console.log(typeof "hi");   // "string"
console.log(typeof 42);     // "number"
console.log(typeof true);   // "boolean"`,
        tip: "💡 JavaScript is case-sensitive. console.log works — Console.Log will crash with an error.",
        tasks: [
          {
            q: "Print your name to the console",
            desc: "Use console.log() with a string containing your name. The output must not be empty.",
            starter: `console.log("Your Name Here");`,
            check: (code, out) => {
              if (out.length > 0 && !out[0].includes("Error") && out[0].trim().length > 0)
                return { pass: true, score: 100, fb: "Great start! You ran your first JavaScript line successfully." };
              return { pass: false, score: 0, fb: 'Call console.log() with your name in quotes. Example: console.log("Alex");' };
            },
          },
          {
            q: "Print the result of 15 × 8",
            desc: "Use console.log() to calculate 15 multiplied by 8. Expected output: 120",
            starter: `console.log(15 * 8);`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "120"))
                return { pass: true, score: 100, fb: "Correct! 15 × 8 = 120. JavaScript works as a calculator." };
              return { pass: false, score: 30, fb: "Expected 120. Use the * symbol for multiplication: console.log(15 * 8);" };
            },
          },
          {
            q: "Use typeof to check the type of 42 — log the result",
            desc: "Use the typeof operator on the number 42 and log it. Expected output: the word 'number'",
            starter: `console.log(typeof 42);`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "number"))
                return { pass: true, score: 100, fb: "Perfect! typeof 42 returns 'number'. typeof is your type inspector." };
              return { pass: false, score: 20, fb: "Expected the word 'number'. Try: console.log(typeof 42);" };
            },
          },
        ],
      },
      {
        id: "w1l2",
        title: "Variables — let & const",
        icon: "📦",
        xp: 50,
        intro:
          "Variables are named containers for data. Use <b>const</b> for values that won't change, and <b>let</b> for values that will. Avoid the old <b>var</b> keyword in modern JavaScript.",
        concept: `const name  = "Alex";    // fixed — cannot be reassigned
let   score = 0;        // flexible — can be reassigned later

score = 10;              // ✅ OK with let
// name = "Sam";         ❌ TypeError: Assignment to constant variable

console.log(name, score); // Alex 10

// Naming rules: camelCase is the convention
const firstName = "Maya";
let currentScore = 42;`,
        tip: "💡 Always start with const. Only switch to let if you need to reassign the value later.",
        tasks: [
          {
            q: "Declare a const for your city and log it",
            desc: "Declare a constant called city with your city name assigned to it, then log it.",
            starter: `const city = "Lagos";
console.log(city);`,
            check: (code, out) => {
              if (/const\s+city\s*=/.test(code) && out.length > 0 && out[0].trim().length > 0)
                return { pass: true, score: 100, fb: "Nice! const city declared and logged successfully." };
              return { pass: false, score: 20, fb: "Declare: const city = 'YourCity'; then console.log(city);" };
            },
          },
          {
            q: "Declare let score = 0, reassign to 50, then log it",
            desc: "Use let to declare score at 0. On the next line change it to 50. Log the result. Expected: 50",
            starter: `let score = 0;
score = 50;
console.log(score);`,
            check: (code, out) => {
              if (/let\s+score/.test(code) && /score\s*=\s*50/.test(code) && out.some((l) => l.trim() === "50"))
                return { pass: true, score: 100, fb: "Excellent! let allows reassignment — score updated from 0 to 50." };
              return { pass: false, score: 30, fb: "let score = 0; then score = 50; then console.log(score);" };
            },
          },
          {
            q: "Declare three constants: firstName, lastName, age — log all three",
            desc: "Declare three const variables with real values. Log them all in one console.log call.",
            starter: `const firstName = "Amara";
const lastName  = "Okafor";
const age       = 22;
console.log(firstName, lastName, age);`,
            check: (code, out) => {
              const hasAll = /const\s+firstName/.test(code) && /const\s+lastName/.test(code) && /const\s+age/.test(code);
              if (hasAll && out.length > 0 && !out[0].includes("undefined"))
                return { pass: true, score: 100, fb: "Perfect! Three const variables declared and logged together." };
              return { pass: false, score: 40, fb: "Make sure all three const variables have real values (not empty)." };
            },
          },
        ],
      },
      {
        id: "w1l3",
        title: "Data Types",
        icon: "🔬",
        xp: 55,
        intro:
          "JavaScript has several data types. The main ones: <b>string</b> (text), <b>number</b>, <b>boolean</b> (true/false), <b>null</b> (intentionally empty), and <b>undefined</b> (not yet set).",
        concept: `const str   = "Hello";    // string
const num   = 42;         // number
const dec   = 3.14;       // also a number (no separate float)
const bool  = true;       // boolean
const empty = null;       // intentional empty value
let   unset;              // undefined (declared, not assigned)

// typeof reveals the type
console.log(typeof str);   // "string"
console.log(typeof num);   // "number"
console.log(typeof bool);  // "boolean"
console.log(typeof null);  // "object"  ← famous JS quirk!
console.log(typeof unset); // "undefined"`,
        tip: "💡 typeof null returns 'object' — this is a historic JavaScript bug that was never fixed to keep old websites working.",
        tasks: [
          {
            q: "Log typeof true and typeof 'hello' — expected: 'boolean' then 'string'",
            desc: "Use typeof on the boolean true and on any string. Log both results on separate lines.",
            starter: `console.log(typeof true);
console.log(typeof "hello");`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "boolean") && out.some((l) => l.trim() === "string"))
                return { pass: true, score: 100, fb: "Correct! typeof true = 'boolean', typeof 'hello' = 'string'." };
              return { pass: false, score: 20, fb: "Expected 'boolean' and 'string'. Check your typeof calls." };
            },
          },
          {
            q: "Declare one variable of each type: string, number, boolean, null — log all",
            desc: "Create four variables with different types. Log them all.",
            starter: `const myString  = "JavaScript";
const myNumber  = 100;
const myBoolean = false;
const myNull    = null;
console.log(myString, myNumber, myBoolean, myNull);`,
            check: (code, out) => {
              const hasTypes =
                /const\s+\w+\s*=\s*["'`]/.test(code) &&
                /const\s+\w+\s*=\s*\d/.test(code) &&
                /=\s*(true|false)/.test(code) &&
                /=\s*null/.test(code);
              if (hasTypes && out.length > 0)
                return { pass: true, score: 100, fb: "Excellent! You used all four core data types." };
              return { pass: false, score: 30, fb: "Declare a string, number, boolean, and null — all four." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 2 ───────────────────────────────────────────────────────────────
  {
    week: 2,
    title: "Strings & Numbers",
    lessons: [
      {
        id: "w2l1",
        title: "String Methods",
        icon: "🔤",
        xp: 60,
        intro:
          "Strings come with powerful built-in methods for measuring, transforming, searching, and slicing text. These are used constantly in real applications.",
        concept: `const msg = "Hello, World!";

msg.length                 // 13
msg.toUpperCase()          // "HELLO, WORLD!"
msg.toLowerCase()          // "hello, world!"
msg.includes("World")      // true
msg.startsWith("Hello")    // true
msg.endsWith("!")          // true
msg.slice(7, 12)           // "World"
msg.replace("World", "JS") // "Hello, JS!"
msg.split(", ")            // ["Hello", "World!"]
msg.indexOf("World")       // 7
"  hi  ".trim()            // "hi"
"ha".repeat(3)             // "hahaha"`,
        tip: "💡 .trim() is essential for cleaning user input — people accidentally add leading/trailing spaces all the time.",
        tasks: [
          {
            q: "Find the length of 'JavaScript is awesome'",
            desc: "Store that exact string and log its .length. Expected: 21",
            starter: `const str = "JavaScript is awesome";
console.log(str.length);`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "21"))
                return { pass: true, score: 100, fb: "Correct! 'JavaScript is awesome' has exactly 21 characters." };
              return { pass: false, score: 0, fb: "Expected 21. Make sure the string is exactly 'JavaScript is awesome'." };
            },
          },
          {
            q: "Convert 'lagos nigeria' to uppercase",
            desc: "Use .toUpperCase() on the string 'lagos nigeria' and log the result.",
            starter: `const city = "lagos nigeria";
console.log(city.toUpperCase());`,
            check: (code, out) => {
              if (out.some((l) => l.includes("LAGOS")))
                return { pass: true, score: 100, fb: "toUpperCase() transforms every character to uppercase." };
              return { pass: false, score: 0, fb: "Use .toUpperCase() on the string." };
            },
          },
          {
            q: "Extract 'World' from 'Hello, World!' using .slice(7, 12)",
            desc: "Use .slice() with the correct start and end index to extract just the word 'World'.",
            starter: `const str = "Hello, World!";
console.log(str.slice(7, 12));`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "World"))
                return { pass: true, score: 100, fb: "slice(7,12) extracts characters at indexes 7 through 11 = 'World'." };
              return { pass: false, score: 30, fb: "Expected 'World'. Use str.slice(7, 12)." };
            },
          },
          {
            q: "Split 'apple,banana,cherry' into an array by the comma",
            desc: "Use .split(',') to break the string into an array of fruit names. Log the result.",
            starter: `const fruits = "apple,banana,cherry";
console.log(JSON.stringify(fruits.split(",")));`,
            check: (code, out) => {
              if (/\.split/.test(code) && out.some((l) => l.includes("apple") && l.includes("banana") && l.includes("cherry")))
                return { pass: true, score: 100, fb: "Correct! split(',') breaks the string at every comma." };
              return { pass: false, score: 20, fb: "Use .split(',') on the string and log the result." };
            },
          },
        ],
      },
      {
        id: "w2l2",
        title: "Template Literals",
        icon: "💬",
        xp: 55,
        intro:
          "Template literals use backtick characters and let you embed variables using <b>${...}</b> syntax. Much cleaner than old-style string concatenation.",
        concept: `const name = "Fatima";
const age  = 24;

// Old way — messy concatenation
console.log("Hi, I'm " + name + " and I'm " + age);

// Template literal — clean!
console.log(\`Hi, I'm \${name} and I'm \${age}\`);

// Expressions work inside \${}
console.log(\`Next year I'll be \${age + 1}\`);  // 25
console.log(\`Is adult: \${age >= 18}\`);         // true

// Multi-line strings
const poem = \`Line one
Line two
Line three\`;`,
        tip: "💡 You can put any JavaScript expression inside ${} — math, function calls, ternaries, comparisons.",
        tasks: [
          {
            q: "Print: 'My name is [name] and I am [age] years old.' using a template literal",
            desc: "Declare name and age variables. Use backtick template literal with ${} to print the sentence.",
            starter: `const name = "Your Name";
const age = 20;
console.log(\`My name is \${name} and I am \${age} years old.\`);`,
            check: (code, out) => {
              if (/`/.test(code) && /\$\{/.test(code) && out.length > 0 && out[0].includes("years old"))
                return { pass: true, score: 100, fb: "Excellent! Template literal with both variables interpolated correctly." };
              return { pass: false, score: 20, fb: "Use backticks and ${variableName}. Make sure name and age have real values." };
            },
          },
          {
            q: "Calculate and display birth year inside a template literal",
            desc: "Given age and currentYear, use ${currentYear - age} inside a template literal to print the birth year.",
            starter: `const age = 25;
const currentYear = 2025;
console.log(\`I was born in \${currentYear - age}\`);`,
            check: (code, out) => {
              if (/\$\{.*-.*\}/.test(code) && out.some((l) => l.includes("born")))
                return { pass: true, score: 100, fb: "Great! You used a math expression inside the template literal." };
              return { pass: false, score: 30, fb: "Put the calculation inside ${}: e.g. ${currentYear - age}" };
            },
          },
        ],
      },
      {
        id: "w2l3",
        title: "Numbers & the Math Object",
        icon: "🔢",
        xp: 65,
        intro:
          "JavaScript has one <b>number</b> type covering integers and decimals. The built-in <b>Math</b> object provides rounding, random numbers, powers, square roots and more.",
        concept: `// Arithmetic operators
console.log(10 + 3);   // 13
console.log(10 - 3);   // 7
console.log(10 * 3);   // 30
console.log(10 / 3);   // 3.333...
console.log(10 % 3);   // 1  (remainder/modulo)
console.log(2 ** 10);  // 1024 (exponent)

// Math object
Math.round(4.7);       // 5  (nearest integer)
Math.floor(4.9);       // 4  (always rounds down)
Math.ceil(4.1);        // 5  (always rounds up)
Math.max(3, 9, 1);     // 9
Math.min(3, 9, 1);     // 1
Math.random();         // 0.0 to 0.999... (random)
Math.sqrt(25);         // 5
Math.abs(-7);          // 7  (absolute value)
Math.PI;               // 3.14159265...

// Number methods
(3.14159).toFixed(2);  // "3.14" (string)
Number("42");          // 42 (parse string to number)`,
        tip: "💡 Math.floor(Math.random() * 6) + 1 gives a random dice roll from 1 to 6.",
        tasks: [
          {
            q: "Calculate area of a circle with radius 7 using Math.PI — round to 2 decimals",
            desc: "Formula: π × r². Use Math.PI and ** operator, then .toFixed(2). Expected: 153.94",
            starter: `const r = 7;
const area = Math.PI * r ** 2;
console.log(area.toFixed(2));`,
            check: (code, out) => {
              if (out.some((l) => l.includes("153.94")))
                return { pass: true, score: 100, fb: "Perfect! π × 7² = 153.94 square units." };
              return { pass: false, score: 30, fb: "Expected 153.94. Use Math.PI * r ** 2 then .toFixed(2)." };
            },
          },
          {
            q: "Generate a random integer from 1 to 10 and log it",
            desc: "Use Math.random() and Math.floor() to get a whole number between 1 and 10 inclusive.",
            starter: `const n = Math.floor(Math.random() * 10) + 1;
console.log(n);`,
            check: (code, out) => {
              const n = parseInt(out[0]);
              if (/Math\.random/.test(code) && /Math\.floor/.test(code) && !isNaN(n) && n >= 1 && n <= 10)
                return { pass: true, score: 100, fb: `Got ${n}! Math.floor(Math.random()*10)+1 generates integers 1–10.` };
              return { pass: false, score: 20, fb: "Use Math.floor(Math.random() * 10) + 1" };
            },
          },
          {
            q: "Find the hypotenuse of a right triangle with sides 3 and 4",
            desc: "Use Math.sqrt() and ** operator. Formula: √(a² + b²). Expected: 5",
            starter: `const a = 3, b = 4;
const hypotenuse = Math.sqrt(a ** 2 + b ** 2);
console.log(hypotenuse);`,
            check: (code, out) => {
              if (/Math\.sqrt/.test(code) && out.some((l) => l.trim() === "5"))
                return { pass: true, score: 100, fb: "Correct! √(9+16) = √25 = 5. The 3-4-5 right triangle." };
              return { pass: false, score: 20, fb: "Expected 5. Use Math.sqrt(a**2 + b**2)." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 3 ───────────────────────────────────────────────────────────────
  {
    week: 3,
    title: "Logic & Control Flow",
    lessons: [
      {
        id: "w3l1",
        title: "Booleans & Comparisons",
        icon: "⚖️",
        xp: 65,
        intro:
          "Comparisons produce <b>true</b> or <b>false</b>. Always use <b>===</b> (strict equality) which checks both value AND type. The loose == causes subtle bugs.",
        concept: `console.log(5 > 3);            // true
console.log(5 < 3);            // false
console.log(5 >= 5);           // true
console.log(5 <= 4);           // false
console.log(10 === "10");      // false (strict — different types!)
console.log(10 == "10");       // true  (loose — avoid this!)
console.log(10 !== "10");      // true  (strict not-equal)

// Logical operators
const x = 15;
console.log(x >= 10 && x <= 20);  // true  (AND — both must be true)
console.log(x < 5  || x > 10);   // true  (OR  — at least one true)
console.log(!true);               // false (NOT — flips the boolean)

// Truthy and falsy
// Falsy: false, 0, "", null, undefined, NaN
// Everything else is truthy`,
        tip: "💡 Always use === not ==. It checks both value AND type, preventing subtle bugs.",
        tasks: [
          {
            q: "Check if 15 is between 10 and 20 using && — expected: true",
            desc: "Use a single console.log with && to verify 15 >= 10 AND 15 <= 20.",
            starter: `const n = 15;
console.log(n >= 10 && n <= 20);`,
            check: (code, out) => {
              if (/&&/.test(code) && out.some((l) => l.trim() === "true"))
                return { pass: true, score: 100, fb: "Perfect! && checks both conditions simultaneously." };
              return { pass: false, score: 20, fb: "Use &&: n >= 10 && n <= 20" };
            },
          },
          {
            q: "Check if role is 'admin' OR 'editor' using || — expected: true",
            desc: "Set role to 'editor'. Use || to check if it equals 'admin' or 'editor'.",
            starter: `const role = "editor";
console.log(role === "admin" || role === "editor");`,
            check: (code, out) => {
              if (/\|\|/.test(code) && out.some((l) => l.trim() === "true"))
                return { pass: true, score: 100, fb: "Correct! || returns true if at least one condition is true." };
              return { pass: false, score: 20, fb: 'Use: role === "admin" || role === "editor"' };
            },
          },
          {
            q: "Prove that 10 === '10' is false but 10 == '10' is true",
            desc: "Log both comparisons. This shows why === is safer than ==.",
            starter: `console.log(10 === "10");  // strict
console.log(10 == "10");   // loose`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "false") && out.some((l) => l.trim() === "true"))
                return { pass: true, score: 100, fb: "Exactly right! === checks type too, so 10 !== '10'. == coerces types, a source of bugs." };
              return { pass: false, score: 20, fb: "Expected false (===) then true (==). Check both lines." };
            },
          },
        ],
      },
      {
        id: "w3l2",
        title: "If / Else If / Else",
        icon: "🔀",
        xp: 70,
        intro:
          "Conditionals let your code make decisions. <b>if</b> runs when the condition is true, <b>else if</b> checks another condition, <b>else</b> is the final fallback.",
        concept: `const score = 78;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}
// Output: "Grade: C"

// Nested if
const isLoggedIn = true;
const isAdmin = false;

if (isLoggedIn) {
  if (isAdmin) {
    console.log("Admin dashboard");
  } else {
    console.log("User dashboard");
  }
}`,
        tip: "💡 Only ONE branch executes — as soon as JS finds a true condition, it runs that block and skips the rest.",
        tasks: [
          {
            q: "Write a grade calculator: A (90+), B (80+), C (70+), F (below 70)",
            desc: "Set score to any value. Use if/else if/else to log the correct letter grade.",
            starter: `const score = 85;
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else {
  console.log("F");
}`,
            check: (code, out) => {
              const s = parseInt(code.match(/score\s*=\s*(\d+)/)?.[1] || 0);
              const e = s >= 90 ? "A" : s >= 80 ? "B" : s >= 70 ? "C" : "F";
              if (/if\s*\(/.test(code) && /else/.test(code) && out.some((l) => l.trim() === e))
                return { pass: true, score: 100, fb: `Correct! Score ${s} = Grade ${e}.` };
              return { pass: false, score: 20, fb: "Build the full if/else if/else chain for A, B, C, and F grades." };
            },
          },
          {
            q: "Check if a number is positive, negative, or zero",
            desc: "Declare n and use if/else to log 'positive', 'negative', or 'zero'.",
            starter: `const n = -5;
if (n > 0) {
  console.log("positive");
} else if (n < 0) {
  console.log("negative");
} else {
  console.log("zero");
}`,
            check: (code, out) => {
              const n = parseFloat(code.match(/n\s*=\s*(-?\d+)/)?.[1] || 1);
              const e = n > 0 ? "positive" : n < 0 ? "negative" : "zero";
              if (out.some((l) => l.trim() === e))
                return { pass: true, score: 100, fb: `Correct! ${n} is ${e}.` };
              return { pass: false, score: 20, fb: "Negative: n < 0. Positive: n > 0. Zero: else." };
            },
          },
        ],
      },
      {
        id: "w3l3",
        title: "Switch & Ternary",
        icon: "❓",
        xp: 60,
        intro:
          "The <b>switch</b> statement is a clean alternative to long if/else chains. The <b>ternary operator</b> is a one-line shortcut for simple if/else.",
        concept: `// Switch statement
const day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of the week!");
    break;
  case "Friday":
    console.log("Weekend soon!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("It's the weekend!");
    break;
  default:
    console.log("Midweek");
}

// Ternary operator: condition ? valueIfTrue : valueIfFalse
const age = 20;
const status = age >= 18 ? "adult" : "minor";
console.log(status); // "adult"

// Ternary inside template literals
console.log(\`You are \${age >= 18 ? "an adult" : "a minor"}\`);`,
        tip: "💡 Don't forget break in switch cases — without it, execution 'falls through' to the next case.",
        tasks: [
          {
            q: "Use a ternary to check if a number is even or odd",
            desc: "Declare a number. Use the ternary operator to log 'even' or 'odd'.",
            starter: `const num = 7;
const result = num % 2 === 0 ? "even" : "odd";
console.log(result);`,
            check: (code, out) => {
              const n = parseInt(code.match(/num\s*=\s*(\d+)/)?.[1] || 7);
              const e = n % 2 === 0 ? "even" : "odd";
              if (/\?/.test(code) && out.some((l) => l.trim() === e))
                return { pass: true, score: 100, fb: `Correct! ${n} is ${e}. Ternary is perfect for this kind of check.` };
              return { pass: false, score: 20, fb: "Use: num % 2 === 0 ? 'even' : 'odd'" };
            },
          },
          {
            q: "Write a switch that maps day numbers 1–7 to day names",
            desc: "1='Monday', 2='Tuesday'...7='Sunday'. Set day to a number and log the name.",
            starter: `const day = 3;
switch(day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}`,
            check: (code, out) => {
              const days = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
              const n = parseInt(code.match(/day\s*=\s*(\d)/)?.[1] || 1);
              const expected = days[n] || "Invalid day";
              if (/switch/.test(code) && /break/.test(code) && out.some((l) => l.includes(expected)))
                return { pass: true, score: 100, fb: `Correct! Day ${n} = ${expected}.` };
              return { pass: false, score: 20, fb: "Make sure each case has a break statement." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 4 ───────────────────────────────────────────────────────────────
  {
    week: 4,
    title: "Functions",
    lessons: [
      {
        id: "w4l1",
        title: "Function Declarations",
        icon: "⚙️",
        xp: 75,
        intro:
          "Functions are reusable blocks of code. Define once, call many times. <b>Parameters</b> are the inputs, <b>return</b> sends the output back.",
        concept: `// Define a function
function greet(name) {
  return \`Hello, \${name}!\`;
}

// Call it multiple times
console.log(greet("Maya"));   // Hello, Maya!
console.log(greet("Tunde"));  // Hello, Tunde!

// Multiple parameters
function add(a, b) {
  return a + b;
}
console.log(add(3, 7)); // 10

// Default parameters (ES6+)
function welcome(name = "stranger") {
  return \`Welcome, \${name}!\`;
}
console.log(welcome());        // Welcome, stranger!
console.log(welcome("Amara")); // Welcome, Amara!

// Early return
function checkAge(age) {
  if (age < 0) return "Invalid age";
  if (age < 18) return "Minor";
  return "Adult";
}`,
        tip: "💡 A function without a return statement returns undefined. Always think about what your function should hand back.",
        tasks: [
          {
            q: "Write function double(n) — returns n * 2. Call with 5. Expected: 10",
            desc: "Define the function and call it with 5.",
            starter: `function double(n) {
  return n * 2;
}
console.log(double(5));`,
            check: (code, out) => {
              if (/function\s+double/.test(code) && out.some((l) => l.trim() === "10"))
                return { pass: true, score: 100, fb: "Correct! double(5) = 10." };
              return { pass: false, score: 20, fb: "function double(n){ return n * 2; } then console.log(double(5));" };
            },
          },
          {
            q: "Write perimeter(w, h) = 2*(w+h). Call with 5 and 3. Expected: 16",
            desc: "Create the function and test it.",
            starter: `function perimeter(w, h) {
  return 2 * (w + h);
}
console.log(perimeter(5, 3));`,
            check: (code, out) => {
              if (/function\s+perimeter/.test(code) && out.some((l) => l.trim() === "16"))
                return { pass: true, score: 100, fb: "Perfect! 2*(5+3) = 16." };
              return { pass: false, score: 20, fb: "Expected 16. Formula: 2 * (w + h)." };
            },
          },
          {
            q: "Write greet(name='World') with a default parameter — call with no argument",
            desc: "Expected output: 'Hello, World!'",
            starter: `function greet(name = "World") {
  return \`Hello, \${name}!\`;
}
console.log(greet());`,
            check: (code, out) => {
              if (/=\s*["'`]/.test(code) && out.some((l) => l.includes("Hello, World")))
                return { pass: true, score: 100, fb: "Correct! Default parameter used when no argument is provided." };
              return { pass: false, score: 20, fb: 'function greet(name = "World") { return `Hello, ${name}!`; }' };
            },
          },
        ],
      },
      {
        id: "w4l2",
        title: "Arrow Functions",
        icon: "➡️",
        xp: 70,
        intro:
          "Arrow functions are a shorter way to write functions introduced in ES6. For single-expression functions you can drop the braces and the return keyword.",
        concept: `// Regular function
function add(a, b) { return a + b; }

// Arrow function — identical result
const add = (a, b) => a + b;

// Single parameter — parentheses optional
const double = n => n * 2;

// No parameters
const greetWorld = () => "Hello, World!";

// Multi-line — needs curly braces AND return
const greet = (name) => {
  const msg = \`Hello, \${name}!\`;
  return msg;
};

console.log(add(3, 4));       // 7
console.log(double(6));       // 12
console.log(greetWorld());    // Hello, World!`,
        tip: "💡 Arrow functions don't have their own 'this' — important when working with objects and classes.",
        tasks: [
          {
            q: "Rewrite function square(n){return n*n;} as an arrow function. Call with 9. Expected: 81",
            desc: "Use const and => syntax. No function keyword.",
            starter: `const square = n => n * n;
console.log(square(9));`,
            check: (code, out) => {
              if (/=>/.test(code) && out.some((l) => l.trim() === "81"))
                return { pass: true, score: 100, fb: "Correct! Arrow function works and square(9) = 81." };
              return { pass: false, score: 20, fb: "const square = n => n * n; then console.log(square(9));" };
            },
          },
          {
            q: "Write arrow function isLong(str) — returns true if string length > 5",
            desc: "Test with 'Hello' (false) and 'JavaScript' (true).",
            starter: `const isLong = str => str.length > 5;
console.log(isLong("Hello"));
console.log(isLong("JavaScript"));`,
            check: (code, out) => {
              if (/=>/.test(code) && out.some((l) => l.trim() === "false") && out.some((l) => l.trim() === "true"))
                return { pass: true, score: 100, fb: "'Hello' (5 chars) = false, 'JavaScript' (10) = true. " };
              return { pass: false, score: 20, fb: "Expected false then true. Check str.length > 5." };
            },
          },
          {
            q: "Write a no-argument arrow function getYear() that returns 2025",
            desc: "Arrow function with no parameters that returns a number.",
            starter: `const getYear = () => 2025;
console.log(getYear());`,
            check: (code, out) => {
              if (/=>\s*2025/.test(code) && out.some((l) => l.trim() === "2025"))
                return { pass: true, score: 100, fb: "Correct! () => value is the arrow syntax for no-parameter functions." };
              return { pass: false, score: 20, fb: "const getYear = () => 2025; then call it." };
            },
          },
        ],
      },
      {
        id: "w4l3",
        title: "Scope & Closures",
        icon: "🔐",
        xp: 80,
        intro:
          "Scope determines where variables are accessible. Closures let inner functions remember outer variables even after the outer function finishes running.",
        concept: `// Global scope — accessible everywhere
const globalVar = "I'm everywhere";

function example() {
  // Function scope — only inside this function
  const local = "inside only";
  console.log(globalVar); // ✅
  console.log(local);     // ✅
}
// console.log(local);    // ❌ ReferenceError!

// Block scope — let/const live inside {}
if (true) {
  let blockVar = "block only";
  console.log(blockVar);  // ✅
}
// console.log(blockVar); // ❌ ReferenceError!

// Closure — inner function remembers outer variables
function makeCounter() {
  let count = 0;
  return () => ++count;  // count is "closed over"
}
const inc = makeCounter();
console.log(inc()); // 1
console.log(inc()); // 2
console.log(inc()); // 3`,
        tip: "💡 Closures are used everywhere in real JS — event handlers, React hooks, module patterns.",
        tasks: [
          {
            q: "Write makeCounter() — each call to the returned function gives 1, 2, 3...",
            desc: "The returned function should increment and return a private count each time.",
            starter: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const inc = makeCounter();
console.log(inc()); // 1
console.log(inc()); // 2
console.log(inc()); // 3`,
            check: (code, out) => {
              if (out.some((l) => l.trim() === "1") && out.some((l) => l.trim() === "2") && out.some((l) => l.trim() === "3"))
                return { pass: true, score: 100, fb: "Excellent! Closure keeps a private count between calls." };
              return { pass: false, score: 20, fb: "Expected 1, 2, 3. The inner function closes over the count variable." };
            },
          },
          {
            q: "Demonstrate block scope: let inside an if block is not accessible outside",
            desc: "Declare let inside {}, log it inside. Access outside with try/catch to show the error.",
            starter: `if (true) {
  let blockScoped = "I live inside this block";
  console.log(blockScoped);
}
try {
  console.log(blockScoped);
} catch(e) {
  console.log("Error: blockScoped is not accessible outside the block");
}`,
            check: (code, out) => {
              if (out.some((l) => l.includes("inside")) && out.some((l) => l.toLowerCase().includes("error") || l.includes("accessible")))
                return { pass: true, score: 100, fb: "Excellent! You demonstrated block scope — let is only alive inside its {}." };
              return { pass: false, score: 30, fb: "Declare let inside {}, log inside. Then try to access outside (use try/catch)." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 5 ───────────────────────────────────────────────────────────────
  {
    week: 5,
    title: "Arrays",
    lessons: [
      {
        id: "w5l1",
        title: "Array Fundamentals",
        icon: "📋",
        xp: 70,
        intro: "Arrays are ordered lists. Items are accessed by <b>index</b> starting at 0. They have many built-in methods for reading, adding, and removing items.",
        concept: `const fruits = ["apple", "banana", "cherry"];

// Access by index (starts at 0)
fruits[0]                  // "apple"
fruits[2]                  // "cherry"
fruits.length              // 3
fruits.at(-1)              // "cherry" (last item, modern!)

// Add / remove
fruits.push("mango")       // add to end → returns new length
fruits.pop()               // remove from end → returns item
fruits.unshift("grape")    // add to start
fruits.shift()             // remove from start

// Search
fruits.includes("banana")  // true
fruits.indexOf("cherry")   // 2 (index, or -1 if not found)

// Transform
fruits.join(" & ")         // "apple & banana & cherry"
fruits.reverse()           // reverses in place!
fruits.slice(0, 2)         // ["apple","banana"] (copy)`,
        tip: "💡 .at(-1) is the modern way to get the last element — much cleaner than arr[arr.length-1].",
        tasks: [
          {
            q: "Create an array of 5 countries — log the first and last",
            desc: "Declare array of 5 country strings. Log index 0 and the last index.",
            starter: `const countries = ["Nigeria","Ghana","Kenya","Egypt","Morocco"];
console.log(countries[0]);
console.log(countries[countries.length - 1]);`,
            check: (code, out) => {
              if (/\[/.test(code) && out.length >= 2 && !out.some((l) => l.includes("undefined")))
                return { pass: true, score: 100, fb: "Great! Accessed first and last element correctly." };
              return { pass: false, score: 20, fb: "array[0] for first, array[array.length-1] for last." };
            },
          },
          {
            q: "Start with ['a','b','c'] — push 'd', shift(), then log the array",
            desc: "push adds to end, shift removes from start. Log the final array as JSON.",
            starter: `const items = ["a","b","c"];
items.push("d");
items.shift();
console.log(JSON.stringify(items));`,
            check: (code, out) => {
              if (/push/.test(code) && /shift/.test(code) && out.length > 0)
                return { pass: true, score: 100, fb: "push adds to end, shift removes from start — result: ['b','c','d']." };
              return { pass: false, score: 20, fb: "Use .push('d') then .shift() then log the array." };
            },
          },
          {
            q: "Check if 'banana' is in your fruits array and log the index",
            desc: "Use .includes() to check if banana exists, and .indexOf() to find its position.",
            starter: `const fruits = ["apple", "banana", "cherry", "mango"];
console.log(fruits.includes("banana"));
console.log(fruits.indexOf("banana"));`,
            check: (code, out) => {
              if (/\.includes/.test(code) && /\.indexOf/.test(code) && out.some((l) => l.trim() === "true"))
                return { pass: true, score: 100, fb: "Correct! includes() for existence, indexOf() for position." };
              return { pass: false, score: 20, fb: "Use .includes('banana') and .indexOf('banana')." };
            },
          },
        ],
      },
      {
        id: "w5l2",
        title: "map, filter & reduce",
        icon: "🔧",
        xp: 90,
        intro:
          "<b>map()</b> transforms every element. <b>filter()</b> keeps matching elements. <b>reduce()</b> combines all into one value. The three most powerful array methods.",
        concept: `const nums = [1, 2, 3, 4, 5];

// map: transform every item → returns NEW array
const doubled = nums.map(n => n * 2);
// [2, 4, 6, 8, 10]

// filter: keep items that pass the test → returns NEW array
const evens = nums.filter(n => n % 2 === 0);
// [2, 4]

// reduce: combine all into one value
const total = nums.reduce((accumulator, n) => accumulator + n, 0);
// 15  (0+1+2+3+4+5)

// Chaining is very powerful!
const result = nums
  .filter(n => n > 2)   // [3, 4, 5]
  .map(n => n * 10);    // [30, 40, 50]

console.log(result);`,
        tip: "💡 map/filter/reduce never modify the original array — they always return new ones.",
        tasks: [
          {
            q: "Use map() to square every number in [1,2,3,4,5] — expected [1,4,9,16,25]",
            desc: "Apply .map(n => n * n) and log the result as JSON.",
            starter: `const nums = [1,2,3,4,5];
const squared = nums.map(n => n * n);
console.log(JSON.stringify(squared));`,
            check: (code, out) => {
              if (/\.map/.test(code) && out.some((l) => l.includes("1,4,9,16,25")))
                return { pass: true, score: 100, fb: "Correct! [1,4,9,16,25]" };
              return { pass: false, score: 20, fb: "nums.map(n => n * n) should give [1,4,9,16,25]." };
            },
          },
          {
            q: "Filter [3,14,7,22,8,19] to keep only numbers > 10 — expected [14,22,19]",
            desc: "Use .filter() and log the result as JSON.",
            starter: `const nums = [3,14,7,22,8,19];
const big = nums.filter(n => n > 10);
console.log(JSON.stringify(big));`,
            check: (code, out) => {
              if (/\.filter/.test(code) && out.some((l) => l.includes("14") && l.includes("22") && l.includes("19")))
                return { pass: true, score: 100, fb: "Correct! [14,22,19] all pass n > 10." };
              return { pass: false, score: 20, fb: "Use .filter(n => n > 10)" };
            },
          },
          {
            q: "Use reduce() to sum [5,10,15,20,25] — expected 75",
            desc: "Apply .reduce() with starting value 0. Log the total.",
            starter: `const nums = [5,10,15,20,25];
const total = nums.reduce((sum, n) => sum + n, 0);
console.log(total);`,
            check: (code, out) => {
              if (/\.reduce/.test(code) && out.some((l) => l.trim() === "75"))
                return { pass: true, score: 100, fb: "Correct! 5+10+15+20+25 = 75." };
              return { pass: false, score: 20, fb: "Expected 75. Use .reduce((acc, n) => acc + n, 0)." };
            },
          },
          {
            q: "Chain filter and map: from [1–10] get the squares of numbers > 5",
            desc: "Filter numbers > 5 from [1,2,3,4,5,6,7,8,9,10] then map to their squares.",
            starter: `const nums = [1,2,3,4,5,6,7,8,9,10];
const result = nums
  .filter(n => n > 5)
  .map(n => n * n);
console.log(JSON.stringify(result));`,
            check: (code, out) => {
              if (/\.filter/.test(code) && /\.map/.test(code) && out.some((l) => l.includes("36") && l.includes("49") && l.includes("100")))
                return { pass: true, score: 100, fb: "Excellent! [36,49,64,81,100] — chaining is powerful!" };
              return { pass: false, score: 20, fb: "Expected [36,49,64,81,100]. Chain .filter(n>5).map(n*n)." };
            },
          },
        ],
      },
      {
        id: "w5l3",
        title: "find, some, every & forEach",
        icon: "🔎",
        xp: 75,
        intro:
          "<b>find()</b> returns the first matching element. <b>some()</b> checks if at least one passes. <b>every()</b> checks if all pass. <b>forEach()</b> loops without returning.",
        concept: `const users = [
  { name: "Ali",   age: 25 },
  { name: "Sara",  age: 17 },
  { name: "James", age: 32 }
];

// find: returns first match (or undefined)
users.find(u => u.age >= 18);      // { name:"Ali", age:25 }

// findIndex: returns index of first match (or -1)
users.findIndex(u => u.age < 18); // 1 (Sara's index)

// some: true if AT LEAST ONE passes
users.some(u => u.age < 18);      // true (Sara is under 18)

// every: true only if ALL pass
users.every(u => u.age >= 18);    // false (Sara fails)

// forEach: runs for each item, returns nothing
users.forEach(u => {
  console.log(\`\${u.name} is \${u.age}\`);
});`,
        tip: "💡 find returns the item itself. findIndex returns the position number. Use the right one for your needs.",
        tasks: [
          {
            q: "Find the first even number in [7, 3, 14, 9, 6] — expected 14",
            desc: "Use .find() with n % 2 === 0 to get the first even number.",
            starter: `const nums = [7, 3, 14, 9, 6];
const firstEven = nums.find(n => n % 2 === 0);
console.log(firstEven);`,
            check: (code, out) => {
              if (/\.find/.test(code) && out.some((l) => l.trim() === "14"))
                return { pass: true, score: 100, fb: "Correct! 14 is the first even number in the array." };
              return { pass: false, score: 20, fb: "Expected 14. Use nums.find(n => n % 2 === 0)." };
            },
          },
          {
            q: "Check if any number in [1,3,5,7,8] is even — expected true",
            desc: "Use .some() to check if at least one number is even.",
            starter: `const nums = [1,3,5,7,8];
console.log(nums.some(n => n % 2 === 0));`,
            check: (code, out) => {
              if (/\.some/.test(code) && out.some((l) => l.trim() === "true"))
                return { pass: true, score: 100, fb: "Correct! 8 is even, so some() returns true." };
              return { pass: false, score: 20, fb: "Use .some(n => n % 2 === 0)." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 6 ───────────────────────────────────────────────────────────────
  {
    week: 6,
    title: "Objects",
    lessons: [
      {
        id: "w6l1",
        title: "Object Basics",
        icon: "🗃️",
        xp: 80,
        intro:
          "Objects store related data as key-value pairs. Functions inside objects are called <b>methods</b>. The keyword <b>this</b> refers to the object itself.",
        concept: `const person = {
  name: "Amara",
  age:  28,
  city: "Lagos",
  // Method — function inside an object
  greet() {
    return \`Hi, I'm \${this.name}!\`;
  }
};

// Accessing properties
person.name       // "Amara"  (dot notation — preferred)
person["age"]     // 28       (bracket notation — dynamic keys)
person.greet()    // "Hi, I'm Amara!"

// Modifying
person.country = "Nigeria";  // add new property
person.age = 29;             // update existing
delete person.city;          // remove property

// Utility methods
Object.keys(person)    // ["name","age","greet","country"]
Object.values(person)  // ["Amara",29,fn,"Nigeria"]
Object.entries(person) // [["name","Amara"],["age",29],...]`,
        tip: "💡 this inside a method refers to the object. Arrow functions don't have their own this — use regular functions for methods.",
        tasks: [
          {
            q: "Create a book object with title, author, year and getSummary() method",
            desc: "getSummary() should return a string using this.title and this.author. Call and log it.",
            starter: `const book = {
  title: "Things Fall Apart",
  author: "Chinua Achebe",
  year: 1958,
  getSummary() {
    return \`\${this.title} by \${this.author} (\${this.year})\`;
  }
};
console.log(book.getSummary());`,
            check: (code, out) => {
              if (/this\./.test(code) && out.length > 0 && out[0].length > 5)
                return { pass: true, score: 100, fb: "Excellent! Object with method using 'this' works perfectly." };
              return { pass: false, score: 20, fb: "Make sure getSummary() uses this.title and this.author." };
            },
          },
          {
            q: "Log Object.keys() and Object.values() of any object",
            desc: "Create an object with 3+ properties and log both keys and values.",
            starter: `const car = { make: "Toyota", model: "Camry", year: 2022 };
console.log(JSON.stringify(Object.keys(car)));
console.log(JSON.stringify(Object.values(car)));`,
            check: (code, out) => {
              if (/Object\.keys/.test(code) && /Object\.values/.test(code) && out.length >= 2)
                return { pass: true, score: 100, fb: "Correct! Object.keys gets property names, Object.values gets their data." };
              return { pass: false, score: 20, fb: "Use Object.keys(obj) and Object.values(obj)." };
            },
          },
        ],
      },
      {
        id: "w6l2",
        title: "Destructuring & Spread",
        icon: "📦",
        xp: 85,
        intro:
          "<b>Destructuring</b> unpacks values from objects/arrays into variables in one clean line. The <b>spread operator</b> (...) expands them. Both are used constantly in modern JS.",
        concept: `// Object destructuring
const user = { name:"Zara", age:22, city:"Abuja" };
const { name, age } = user;
console.log(name, age);   // "Zara" 22

// Rename while destructuring
const { city: hometown } = user;
console.log(hometown);    // "Abuja"

// Default value
const { country = "Nigeria" } = user;
console.log(country);     // "Nigeria" (default)

// Array destructuring + rest
const [first, second, ...remaining] = [10, 20, 30, 40];
console.log(first);       // 10
console.log(remaining);   // [30, 40]

// Spread: merge arrays / copy objects
const a = [1, 2, 3];
const b = [4, 5, 6];
const merged = [...a, ...b]; // [1,2,3,4,5,6]

const original = { x: 1, y: 2 };
const copy = { ...original, z: 3 };  // { x:1, y:2, z:3 }`,
        tip: "💡 Spread to update an object: {...original, updatedKey: newValue}. This creates a new object without mutating the original.",
        tasks: [
          {
            q: "Destructure name and age from a person object — log both",
            desc: "Create a person object and destructure name and age from it in one line.",
            starter: `const person = { name: "Emeka", age: 30, city: "Enugu" };
const { name, age } = person;
console.log(name, age);`,
            check: (code, out) => {
              if (/const\s*\{/.test(code) && out.length > 0 && !out[0].includes("undefined"))
                return { pass: true, score: 100, fb: "Correct! Destructuring extracts both properties in one line." };
              return { pass: false, score: 20, fb: "const { name, age } = person; then log them." };
            },
          },
          {
            q: "Merge [1,2,3] and [4,5,6] using spread — log the result",
            desc: "Use the ... spread operator to combine both arrays into one.",
            starter: `const a = [1,2,3], b = [4,5,6];
const merged = [...a, ...b];
console.log(JSON.stringify(merged));`,
            check: (code, out) => {
              if (/\.\.\.\w+/.test(code) && out.some((l) => l.includes("1,2,3,4,5,6")))
                return { pass: true, score: 100, fb: "Correct! Spread merges arrays cleanly." };
              return { pass: false, score: 20, fb: "const merged = [...arr1, ...arr2];" };
            },
          },
          {
            q: "Copy an object and update one property using spread",
            desc: "Given {name:'Dan', age:25}, create a copy with age updated to 26.",
            starter: `const user = { name: "Dan", age: 25 };
const updated = { ...user, age: 26 };
console.log(JSON.stringify(updated));
console.log(JSON.stringify(user)); // original unchanged`,
            check: (code, out) => {
              if (/\.\.\.\w+/.test(code) && out.some((l) => l.includes("26")) && out.some((l) => l.includes("25")))
                return { pass: true, score: 100, fb: "Correct! Spread creates a new object — the original is unchanged." };
              return { pass: false, score: 20, fb: "const updated = { ...user, age: 26 }; Then log both." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 7 ───────────────────────────────────────────────────────────────
  {
    week: 7,
    title: "Loops",
    lessons: [
      {
        id: "w7l1",
        title: "for & while Loops",
        icon: "🔄",
        xp: 75,
        intro:
          "Loops repeat code. The <b>for</b> loop is best when you know how many iterations. <b>while</b> continues as long as a condition stays true.",
        concept: `// for loop: init; condition; update
for (let i = 0; i < 5; i++) {
  console.log(i); // 0 1 2 3 4
}

// Count backwards
for (let i = 5; i > 0; i--) {
  console.log(i); // 5 4 3 2 1
}

// while loop
let count = 0;
while (count < 3) {
  console.log(\`Count: \${count}\`);
  count++;
}

// do...while — runs at least once
let x = 10;
do {
  console.log(x);
  x++;
} while (x < 10);
// prints 10 once even though 10 < 10 is false

// break and continue
for (let i = 0; i < 10; i++) {
  if (i === 5) break;        // stop the loop
  if (i % 2 === 0) continue; // skip even numbers
  console.log(i); // 1, 3
}`,
        tip: "💡 Always make sure while loop conditions eventually become false — infinite loops crash the page!",
        tasks: [
          {
            q: "Print all even numbers from 2 to 20 using a for loop",
            desc: "Loop should log 2, 4, 6, 8, 10, 12, 14, 16, 18, 20",
            starter: `for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}`,
            check: (code, out) => {
              const ns = out.map((l) => parseInt(l.trim())).filter((n) => !isNaN(n));
              if (ns.includes(2) && ns.includes(20) && ns.every((n) => n % 2 === 0) && ns.length === 10)
                return { pass: true, score: 100, fb: "Correct! All 10 even numbers from 2 to 20." };
              return { pass: false, score: 20, fb: "for(let i=2; i<=20; i+=2) increments by 2 to get evens." };
            },
          },
          {
            q: "Find the first number above 100 divisible by 7 — expected 105",
            desc: "Use a while loop starting from 101. Stop when n % 7 === 0.",
            starter: `let n = 101;
while (n % 7 !== 0) {
  n++;
}
console.log(n);`,
            check: (code, out) => {
              if (/while/.test(code) && out.some((l) => l.trim() === "105"))
                return { pass: true, score: 100, fb: "Correct! 105 is the first number above 100 divisible by 7." };
              return { pass: false, score: 20, fb: "Expected 105. Start n=101, loop while n%7!==0, increment n." };
            },
          },
          {
            q: "Use a for loop to build a multiplication table for 3 (3×1 to 3×10)",
            desc: "Print each line like: '3 × 1 = 3', '3 × 2 = 6', ..., '3 × 10 = 30'",
            starter: `for (let i = 1; i <= 10; i++) {
  console.log(\`3 × \${i} = \${3 * i}\`);
}`,
            check: (code, out) => {
              if (out.some((l) => l.includes("3") && l.includes("30")) && out.length === 10)
                return { pass: true, score: 100, fb: "Excellent! 10-line multiplication table for 3." };
              return { pass: false, score: 20, fb: "Expected 10 lines ending with '3 × 10 = 30'." };
            },
          },
        ],
      },
      {
        id: "w7l2",
        title: "for...of and for...in",
        icon: "🔁",
        xp: 70,
        intro:
          "<b>for...of</b> iterates over values in arrays or strings. <b>for...in</b> iterates over an object's keys. Both are cleaner than classic for loops for most use cases.",
        concept: `const fruits = ["apple", "banana", "cherry"];

// for...of — iterates VALUES
for (const fruit of fruits) {
  console.log(fruit); // apple, banana, cherry
}

// Works on strings too
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}

// for...in — iterates object KEYS
const user = { name:"Sam", age:25, city:"Abuja" };
for (const key in user) {
  console.log(\`\${key}: \${user[key]}\`);
}
// name: Sam
// age: 25
// city: Abuja

// entries() gives both key and value
for (const [key, value] of Object.entries(user)) {
  console.log(\`\${key} → \${value}\`);
}`,
        tip: "💡 Use for...of for arrays and strings. Use for...in for objects. Mixing them up is a common mistake.",
        tasks: [
          {
            q: "Use for...of to log each character in 'Code' on its own line",
            desc: "Expected output: C, o, d, e — each on a separate line",
            starter: `for (const char of "Code") {
  console.log(char);
}`,
            check: (code, out) => {
              if (/\sof\s/.test(code) && out.length === 4 && out.join("") === "Code")
                return { pass: true, score: 100, fb: "Correct! for...of iterates each character in the string." };
              return { pass: false, score: 20, fb: "Expected C, o, d, e each on own line." };
            },
          },
          {
            q: "Use for...in to print all key: value pairs of an object",
            desc: "Create a profile object with 3 properties. Loop through and log each.",
            starter: `const profile = { name: "Kemi", role: "Developer", city: "Lagos" };
for (const key in profile) {
  console.log(\`\${key}: \${profile[key]}\`);
}`,
            check: (code, out) => {
              if (/\sin\s/.test(code) && out.length >= 3)
                return { pass: true, score: 100, fb: "Correct! for...in loops through every key in the object." };
              return { pass: false, score: 20, fb: "for (const key in obj) { console.log(key, obj[key]); }" };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 8 ───────────────────────────────────────────────────────────────
  {
    week: 8,
    title: "Async JavaScript",
    lessons: [
      {
        id: "w8l1",
        title: "Callbacks & Event Loop",
        icon: "⏱️",
        xp: 85,
        intro:
          "JavaScript is single-threaded but non-blocking. The <b>event loop</b> lets it handle async tasks. <b>Callbacks</b> are functions that run later.",
        concept: `// Synchronous — runs in order
console.log("1");
console.log("2");
console.log("3");
// Output: 1 2 3

// Asynchronous — setTimeout defers execution
console.log("Start");

setTimeout(() => {
  console.log("I run after 1 second");
}, 1000);

console.log("End");
// Output: "Start" → "End" → "I run after 1 second"
// End prints BEFORE the timeout!

// Even 0ms delay runs AFTER sync code
setTimeout(() => console.log("async"), 0);
console.log("sync");
// Output: "sync" → "async"`,
        tip: "💡 Even setTimeout(fn, 0) runs AFTER all synchronous code. That's the event loop in action.",
        tasks: [
          {
            q: "Write Start → setTimeout('Delayed', 0ms) → End. Observe the order.",
            desc: "Expected output: 'Start', then 'End', then 'Delayed'",
            starter: `console.log("Start");
setTimeout(() => {
  console.log("Delayed");
}, 0);
console.log("End");`,
            check: (code, out) => {
              if (out[0] === "Start" && out[1] === "End")
                return { pass: true, score: 100, fb: "Perfect! Even 0ms delay runs after synchronous code — event loop at work." };
              return { pass: false, score: 40, fb: "Expected: Start → End → Delayed. setTimeout queues callbacks after sync code." };
            },
          },
        ],
      },
      {
        id: "w8l2",
        title: "Promises",
        icon: "🤝",
        xp: 100,
        intro:
          "A <b>Promise</b> represents a future value — it's pending, fulfilled, or rejected. Use <b>.then()</b> for success and <b>.catch()</b> for errors.",
        concept: `// Creating a Promise
const p = new Promise((resolve, reject) => {
  const success = true;
  if (success) resolve("Data loaded!");
  else         reject("Error loading!");
});

// Using a Promise
p.then(data => console.log(data))    // "Data loaded!"
 .catch(err => console.error(err));

// Shorthand
Promise.resolve(42).then(v => console.log(v));   // 42
Promise.reject("oops").catch(e => console.log(e));

// Promise.all — wait for multiple at once
const p1 = Promise.resolve("one");
const p2 = Promise.resolve("two");
Promise.all([p1, p2])
  .then(([r1, r2]) => console.log(r1, r2));
// "one" "two"`,
        tip: "💡 Promise.all runs multiple promises in parallel and waits for ALL to resolve — much faster than doing them sequentially.",
        tasks: [
          {
            q: "Create a Promise that resolves with 'Success!' — log it with .then()",
            desc: "Use new Promise with resolve. Chain .then() to log the value.",
            starter: `const p = new Promise((resolve) => {
  resolve("Success!");
});
p.then(val => console.log(val));`,
            check: (code, out) => {
              if (/new\s+Promise/.test(code) && /resolve/.test(code) && /\.then/.test(code) && out.some((l) => l.includes("Success")))
                return { pass: true, score: 100, fb: "Correct! Promise resolved and .then() received the value." };
              return { pass: false, score: 20, fb: 'new Promise((resolve) => resolve("Success!")).then(v => console.log(v))' };
            },
          },
          {
            q: "Create a Promise that rejects — catch the error with .catch()",
            desc: "Call reject() inside the Promise. Handle with .catch(err => ...).",
            starter: `const p = new Promise((resolve, reject) => {
  reject("Something went wrong!");
});
p.catch(err => console.log("Caught:", err));`,
            check: (code, out) => {
              if (/reject/.test(code) && /\.catch/.test(code) && out.some((l) => l.includes("Caught")))
                return { pass: true, score: 100, fb: "Correct! .catch() handles rejected promises." };
              return { pass: false, score: 20, fb: "reject('error') in Promise, .catch(err => ...) to handle it." };
            },
          },
        ],
      },
      {
        id: "w8l3",
        title: "Async / Await",
        icon: "⚡",
        xp: 110,
        intro:
          "<b>async/await</b> is syntactic sugar over Promises that makes async code read like synchronous code. An async function always returns a Promise.",
        concept: `// async function — always returns a Promise
async function getData() {
  try {
    // await pauses until Promise resolves
    const value = await Promise.resolve(42);
    console.log("Got:", value);  // Got: 42

    // Simulating an API call
    const user = await new Promise(res =>
      setTimeout(() => res({ name: "Alex" }), 500)
    );
    console.log(\`Hello, \${user.name}!\`);
  } catch(err) {
    console.error("Failed:", err);
  }
}

getData();

// You can await any Promise
async function main() {
  const result = await fetch("https://api.example.com/data");
  const json   = await result.json();
  console.log(json);
}`,
        tip: "💡 Always wrap await calls in try/catch. If the Promise rejects without a catch, you'll get an unhandled rejection error.",
        tasks: [
          {
            q: "Write an async function that awaits Promise.resolve(42) and logs 'Got: 42'",
            desc: "Define async function main(). Inside, await a resolved Promise and log the value.",
            starter: `async function main() {
  const num = await Promise.resolve(42);
  console.log("Got:", num);
}
main();`,
            check: (code, out) => {
              if (/async/.test(code) && /await/.test(code) && out.some((l) => l.includes("42")))
                return { pass: true, score: 100, fb: "Correct! async/await makes async code clean and readable." };
              return { pass: false, score: 20, fb: "async function main() { const val = await Promise.resolve(42); console.log(val); }" };
            },
          },
          {
            q: "Write an async function with try/catch that handles a rejected Promise",
            desc: "await a Promise that rejects. Log the error in catch.",
            starter: `async function main() {
  try {
    const val = await Promise.reject("Oops!");
    console.log(val);
  } catch(err) {
    console.log("Caught:", err);
  }
}
main();`,
            check: (code, out) => {
              if (/try/.test(code) && /catch/.test(code) && /await/.test(code) && out.some((l) => l.includes("Caught")))
                return { pass: true, score: 100, fb: "Excellent! try/catch inside async functions handles rejections cleanly." };
              return { pass: false, score: 20, fb: "Wrap the await in try/catch. Log the error in the catch block." };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 9 ───────────────────────────────────────────────────────────────
  {
    week: 9,
    title: "Error Handling & OOP",
    lessons: [
      {
        id: "w9l1",
        title: "try / catch / finally",
        icon: "🛡️",
        xp: 90,
        intro:
          "Errors happen. <b>try...catch</b> handles them gracefully instead of crashing the app. <b>finally</b> always runs. You can also <b>throw</b> custom errors.",
        concept: `try {
  // code that might fail
  JSON.parse("not valid json");
} catch (err) {
  // runs if try throws an error
  console.error(err.name);     // SyntaxError
  console.error(err.message);  // details about what went wrong
} finally {
  // ALWAYS runs, error or not — use for cleanup
  console.log("Always runs");
}

// Throwing custom errors
function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero!");
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch(e) {
  console.log("Caught:", e.message); // Caught: Cannot divide by zero!
}

// Error types
new Error("generic");
new TypeError("wrong type");
new RangeError("out of range");`,
        tip: "💡 Error objects have .name (type, e.g. 'TypeError') and .message (description). Log both when debugging.",
        tasks: [
          {
            q: "Wrap JSON.parse on invalid data in try/catch — log a friendly error message",
            desc: "Call JSON.parse on invalid JSON. In catch, log 'Parsing failed:' followed by e.message.",
            starter: `try {
  JSON.parse("not json");
} catch(e) {
  console.log("Parsing failed:", e.message);
} finally {
  console.log("Done");
}`,
            check: (code, out) => {
              if (/try/.test(code) && /catch/.test(code) && out.some((l) => l.toLowerCase().includes("fail") || l.includes("Error") || l.includes("token")))
                return { pass: true, score: 100, fb: "Correct! try/catch handles JSON.parse errors gracefully." };
              return { pass: false, score: 20, fb: "Wrap JSON.parse('not json') in try/catch. Log message in catch." };
            },
          },
          {
            q: "Write divide(a,b) that throws if b===0. Catch the error.",
            desc: "throw new Error('Cannot divide by zero'). Wrap call in try/catch and log e.message.",
            starter: `function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}
try {
  console.log(divide(10, 0));
} catch(e) {
  console.log("Error:", e.message);
}`,
            check: (code, out) => {
              if (/throw/.test(code) && /new\s+Error/.test(code) && out.some((l) => l.includes("Error") || l.includes("zero")))
                return { pass: true, score: 100, fb: "Correct! Custom errors give meaningful context when things go wrong." };
              return { pass: false, score: 20, fb: "if(b===0) throw new Error('message'); wrap call in try-catch." };
            },
          },
        ],
      },
      {
        id: "w9l2",
        title: "Classes & Inheritance",
        icon: "🏛️",
        xp: 120,
        intro:
          "Classes are blueprints for creating objects. <b>extends</b> inherits from another class. <b>super()</b> calls the parent constructor. This is Object-Oriented Programming.",
        concept: `class Animal {
  constructor(name, sound) {
    this.name  = name;
    this.sound = sound;
  }
  speak() {
    return \`\${this.name} says \${this.sound}!\`;
  }
  // Static method — called on class, not instance
  static create(name, sound) {
    return new Animal(name, sound);
  }
}

// Inheritance
class Dog extends Animal {
  constructor(name) {
    super(name, "Woof");  // must call super() first!
    this.tricks = [];
  }
  learn(trick) {
    this.tricks.push(trick);
  }
  fetch() {
    return \`\${this.name} fetches the ball!\`;
  }
}

const rex = new Dog("Rex");
console.log(rex.speak());    // Rex says Woof!
console.log(rex.fetch());    // Rex fetches the ball!
rex.learn("sit");
console.log(rex.tricks);     // ["sit"]`,
        tip: "💡 Always call super() as the FIRST line in a subclass constructor — it sets up the parent before adding your own properties.",
        tasks: [
          {
            q: "Create a Vehicle class with make, model and describe() method",
            desc: "constructor(make, model). describe() returns a string like 'Toyota Camry'. Instantiate and log.",
            starter: `class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }
  describe() {
    return \`\${this.make} \${this.model}\`;
  }
}
const car = new Vehicle("Toyota", "Camry");
console.log(car.describe());`,
            check: (code, out) => {
              if (/class\s+Vehicle/.test(code) && /constructor/.test(code) && out.some((l) => l.length > 3))
                return { pass: true, score: 100, fb: "Correct! Class with constructor and method works perfectly." };
              return { pass: false, score: 20, fb: "class Vehicle { constructor(make,model){...} describe(){ return ... } }" };
            },
          },
          {
            q: "Create ElectricCar extending Vehicle — add range, override describe()",
            desc: "extends Vehicle. super() in constructor. Add this.range. describe() includes range.",
            starter: `class Vehicle {
  constructor(make, model) { this.make=make; this.model=model; }
  describe() { return \`\${this.make} \${this.model}\`; }
}
class ElectricCar extends Vehicle {
  constructor(make, model, range) {
    super(make, model);
    this.range = range;
  }
  describe() {
    return \`\${this.make} \${this.model} — \${this.range}km range\`;
  }
}
console.log(new ElectricCar("Tesla", "Model 3", 500).describe());`,
            check: (code, out) => {
              if (/extends/.test(code) && /super/.test(code) && out.some((l) => l.includes("500") || l.includes("range")))
                return { pass: true, score: 100, fb: "Excellent! Inheritance with extends and super works correctly." };
              return { pass: false, score: 20, fb: "class ElectricCar extends Vehicle { super(make,model); this.range=range; }" };
            },
          },
        ],
      },
    ],
  },

  // ─── WEEK 10 ──────────────────────────────────────────────────────────────
  {
    week: 10,
    title: "Final Projects",
    lessons: [
      {
        id: "w10l1",
        title: "Advanced Patterns",
        icon: "🧩",
        xp: 110,
        intro:
          "Combining arrays, objects, map/filter/reduce, and destructuring is the backbone of real-world JavaScript. This lesson puts it all together.",
        concept: `const users = [
  { name:"Ali",   age:25, active:true,  score:88 },
  { name:"Sara",  age:17, active:false, score:92 },
  { name:"James", age:32, active:true,  score:75 },
  { name:"Kemi",  age:28, active:true,  score:95 },
];

// Get names of active adults, sorted by score (desc)
const topUsers = users
  .filter(u => u.active && u.age >= 18)
  .sort((a, b) => b.score - a.score)
  .map(({ name, score }) => \`\${name}: \${score}\`);

console.log(topUsers);
// ["Kemi: 95", "Ali: 88", "James: 75"]

// Group users by active status
const grouped = users.reduce((acc, user) => {
  const key = user.active ? "active" : "inactive";
  acc[key] = acc[key] || [];
  acc[key].push(user.name);
  return acc;
}, {});
// { active:["Ali","James","Kemi"], inactive:["Sara"] }`,
        tip: "💡 Chaining filter → sort → map is a very common real-world pattern for transforming data sets.",
        tasks: [
          {
            q: "From users array: filter active adults, map to names, log as JSON",
            desc: "Expected: ['Ali','James','Kemi'] — Sara is underage, only active users.",
            starter: `const users = [
  { name:"Ali",   age:25, active:true  },
  { name:"Sara",  age:17, active:false },
  { name:"James", age:32, active:true  },
  { name:"Kemi",  age:28, active:true  },
];
const result = users
  .filter(u => u.active && u.age >= 18)
  .map(u => u.name);
console.log(JSON.stringify(result));`,
            check: (code, out) => {
              if (/\.filter/.test(code) && /\.map/.test(code) && out.some((l) => l.includes("Ali") && l.includes("James") && !l.includes("Sara")))
                return { pass: true, score: 100, fb: "Perfect! filter kept active adults, map extracted their names." };
              return { pass: false, score: 20, fb: 'Expected ["Ali","James","Kemi"]. Filter active && age>=18, then .map(u => u.name).' };
            },
          },
          {
            q: "Use reduce() to group an array of items by category",
            desc: "Given products array, group by category into an object using reduce.",
            starter: `const products = [
  { name: "Phone",  category: "electronics" },
  { name: "Shirt",  category: "clothing" },
  { name: "Laptop", category: "electronics" },
  { name: "Jeans",  category: "clothing" },
];
const grouped = products.reduce((acc, item) => {
  acc[item.category] = acc[item.category] || [];
  acc[item.category].push(item.name);
  return acc;
}, {});
console.log(JSON.stringify(grouped));`,
            check: (code, out) => {
              if (/\.reduce/.test(code) && out.some((l) => l.includes("electronics") && l.includes("clothing")))
                return { pass: true, score: 100, fb: "Excellent! reduce() for grouping is an extremely common real-world pattern." };
              return { pass: false, score: 20, fb: "Use reduce() to build an object grouped by category." };
            },
          },
        ],
      },
      {
        id: "w10l2",
        title: "Modules & ES6+",
        icon: "📦",
        xp: 100,
        intro:
          "Modules split code into separate files. <b>export</b> shares things, <b>import</b> brings them in. Optional chaining (?.) and nullish coalescing (??) prevent crashes.",
        concept: `// ── math.js (exporting) ──
export const PI = 3.14159;
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// ── app.js (importing) ──
import multiply, { add, PI } from "./math.js";
console.log(add(2, 3));       // 5
console.log(multiply(4, 5));  // 20

// ── Modern JS features ──

// Optional chaining — safe deep access
const user = { address: { city: "Lagos" } };
console.log(user?.address?.city);  // "Lagos"
console.log(user?.phone?.number);  // undefined (no crash!)

// Nullish coalescing — fallback for null/undefined
const username = null;
console.log(username ?? "Guest");  // "Guest"

// Logical assignment
let count = null;
count ??= 0;  // assign 0 only if null/undefined
count++;
console.log(count); // 1`,
        tip: "💡 Optional chaining (?.) is a game-changer — it stops your app crashing when accessing deeply nested data that might not exist.",
        tasks: [
          {
            q: "Demonstrate optional chaining — safely access a nested property that doesn't exist",
            desc: "Create an object without a phone property. Use ?. to access it safely. Should log undefined, not crash.",
            starter: `const user = { name: "Alex", address: { city: "Lagos" } };
console.log(user?.address?.city);  // "Lagos"
console.log(user?.phone?.number);  // undefined (no error!)`,
            check: (code, out) => {
              if (/\?\./.test(code) && out.some((l) => l.includes("Lagos")) && out.some((l) => l.trim() === "undefined"))
                return { pass: true, score: 100, fb: "Correct! Optional chaining returns undefined instead of crashing." };
              return { pass: false, score: 20, fb: "Use ?. for safe access. user?.phone?.number should give undefined." };
            },
          },
          {
            q: "Use ?? to provide fallback values for null and undefined",
            desc: "Test ?? with null, undefined, and 0. Note: 0 is NOT nullish, so ?? won't replace it.",
            starter: `const a = null;
const b = undefined;
const c = 0;

console.log(a ?? "default A"); // "default A"
console.log(b ?? "default B"); // "default B"
console.log(c ?? "default C"); // 0 (0 is NOT null/undefined!)`,
            check: (code, out) => {
              if (/\?\?/.test(code) && out.some((l) => l.includes("default")) && out.some((l) => l.trim() === "0"))
                return { pass: true, score: 100, fb: "Correct! ?? only replaces null/undefined — 0 passes through." };
              return { pass: false, score: 20, fb: "Expected defaults for null/undefined, but 0 should stay as 0." };
            },
          },
        ],
      },
      {
        id: "w10l3",
        title: "Final Project: Todo App",
        icon: "✅",
        xp: 200,
        intro:
          "Build a complete Todo application from scratch. This combines everything you've learned: arrays, objects, functions, closures, and higher-order methods. Your graduation project!",
        concept: `// Complete Todo App — all in JavaScript
let todos = [];
let nextId = 1;

function addTodo(text) {
  todos.push({ id: nextId++, text, done: false, createdAt: new Date().toISOString() });
  console.log(\`Added: "\${text}"\`);
}
function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    console.log(\`"\${todo.text}" is now \${todo.done ? "done" : "undone"}\`);
  }
}
function removeTodo(id) {
  const before = todos.length;
  todos = todos.filter(t => t.id !== id);
  if (todos.length < before) console.log("Removed todo #" + id);
}
function getRemaining() {
  return todos.filter(t => !t.done).length;
}
function listTodos() {
  todos.forEach(t => {
    console.log(\`[\${t.done ? "x" : " "}] \${t.id}. \${t.text}\`);
  });
}`,
        tip: "💡 Once it works, try: edit todo text, filter by done/undone, sort by creation date, count completed vs remaining.",
        tasks: [
          {
            q: "Build the full Todo app: add 3 tasks, toggle one, remove one, log remaining count",
            desc: "Implement addTodo, toggleTodo, removeTodo, getRemaining. Add 3 todos, toggle id 1 done, remove id 2, log remaining count and remaining names.",
            starter: `let todos = [];
let nextId = 1;

function addTodo(text) {
  todos.push({ id: nextId++, text, done: false });
}
function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) todo.done = !todo.done;
}
function removeTodo(id) {
  todos = todos.filter(t => t.id !== id);
}
function getRemaining() {
  return todos.filter(t => !t.done).length;
}

// ── Use the app ──
addTodo("Learn JavaScript");
addTodo("Build a project");
addTodo("Get a job");

toggleTodo(1);  // mark #1 as done
removeTodo(2);  // delete #2

console.log("Remaining:", getRemaining());
console.log("Todos:", todos.map(t => t.text).join(", "));`,
            check: (code, out) => {
              const hasAll =
                /addTodo/.test(code) && /toggleTodo/.test(code) && /removeTodo/.test(code) && /getRemaining/.test(code);
              const hasOut = out.some((l) => l.includes("Remaining")) && out.some((l) => l.includes("Todos") || l.includes("job") || l.includes("Get"));
              if (hasAll && hasOut)
                return {
                  pass: true,
                  score: 100,
                  fb: "🎉 INCREDIBLE! You built a complete Todo app and finished the full 10-week JS Masterclass! You are ready to build real projects. Next steps: React, Node.js, or a personal project!",
                };
              return { pass: false, score: 20, fb: "Implement all 4 functions. Add 3 todos, toggle 1, remove 1, log remaining count and names." };
            },
          },
        ],
      },
    ],
  },
];

export default CURRICULUM;