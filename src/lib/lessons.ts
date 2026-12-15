export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Topic = "Variables" | "If / else" | "Loops" | "Methods";
export type Question = {
  type:
    | "Multiple choice"
    | "True / false"
    | "Predict the value"
    | "Find the mistake";
  prompt: string;
  options?: string[];
  answer: string;
  hint: string;
  explanation: string;
};
export type Step = {
  line: number;
  title: string;
  explanation: string;
  state: Record<string, string | number>;
  output?: string;
  question: Question;
};
export type Lesson = {
  id: string;
  title: string;
  topic: Topic;
  level: Level;
  goal: string;
  intro: string;
  code: string[];
  steps: Step[];
  minutes: number;
  points: number;
  summary: string;
};
const q = (
  type: Question["type"],
  prompt: string,
  answer: string,
  hint: string,
  explanation: string,
  options?: string[],
): Question => ({ type, prompt, answer, hint, explanation, options });
export function variables(initial = 5): Lesson {
  if (![3, 5, 8].includes(initial)) throw new Error("Choose 3, 5, or 8.");
  return {
    id: "variables",
    title: "A little change goes a long way",
    topic: "Variables",
    level: "Beginner",
    goal: "Follow a value as it changes, one assignment at a time.",
    intro:
      "You are saving up for something special. Let’s keep track of your coins.",
    minutes: 5,
    points: 100,
    summary:
      "Assignment replaces a variable’s value. Copying a number into another variable does not link them.",
    code: [
      `int coins = ${initial};`,
      "int saved = coins;",
      "coins = coins + 2;",
      "saved = saved + coins;",
      "System.out.println(saved);",
    ],
    steps: [
      {
        line: 1,
        title: "Meet your first variable",
        explanation: `coins is a named box for a whole number. This statement puts ${initial} in that box.`,
        state: { coins: initial },
        question: q(
          "Predict the value",
          "What value is stored in coins now?",
          `${initial}`,
          "Look at the number to the right of the equals sign.",
          `coins starts at ${initial}.`,
        ),
      },
      {
        line: 2,
        title: "Make a copy",
        explanation:
          "saved gets a copy of the number in coins. Each variable has its own value.",
        state: { coins: initial, saved: initial },
        question: q(
          "True / false",
          "If coins changes later, saved automatically changes too.",
          "False",
          "Two boxes can hold the same number without being connected.",
          "A primitive int assignment copies a value, not a connection.",
          ["True", "False"],
        ),
      },
      {
        line: 3,
        title: "Add a little more",
        explanation: `Java reads the old value, adds 2, then replaces coins with ${initial + 2}.`,
        state: { coins: initial + 2, saved: initial },
        question: q(
          "Predict the value",
          "What is the value of saved at this step?",
          `${initial}`,
          "Only coins appears on the left side of this assignment.",
          `saved is still ${initial}; only coins changed.`,
        ),
      },
      {
        line: 4,
        title: "Bring the values together",
        explanation: `saved becomes ${initial} + ${initial + 2}, which is ${initial * 2 + 2}.`,
        state: { coins: initial + 2, saved: initial * 2 + 2 },
        question: q(
          "Find the mistake",
          "Which statement would accidentally replace saved with just 2?",
          "saved = 2;",
          "Assignment replaces whatever was in the box.",
          "saved = 2; discards the previous value.",
          ["saved = saved + 2;", "saved = 2;", "saved += 2;"],
        ),
      },
      {
        line: 5,
        title: "See the result",
        explanation:
          "println displays the current value of saved. It does not change the variables.",
        state: { coins: initial + 2, saved: initial * 2 + 2 },
        output: `${initial * 2 + 2}`,
        question: q(
          "Multiple choice",
          "What does println do here?",
          "Displays saved",
          "Think of the console as the program’s message board.",
          "println prints the value and leaves the variables unchanged.",
          ["Resets saved", "Displays saved", "Adds one to saved"],
        ),
      },
    ],
  };
}
const decisions: Lesson = {
  id: "decisions",
  title: "Take the right turn",
  topic: "If / else",
  level: "Beginner",
  goal: "See how a condition chooses one path through a program.",
  intro: "A small ticket booth decides whether a visitor gets a discount.",
  minutes: 4,
  points: 100,
  summary: "An if/else statement runs exactly one of its two branches.",
  code: [
    "int age = 16;",
    "int price = 12;",
    "if (age < 18) {",
    "    price = 8;",
    "} else {",
    "    price = 12;",
    "}",
    "System.out.println(price);",
  ],
  steps: [
    {
      line: 1,
      title: "A visitor arrives",
      explanation: "The visitor’s age is stored as 16.",
      state: { age: 16 },
      question: q(
        "Predict the value",
        "What is age?",
        "16",
        "Read the assigned number.",
        "The assignment stores 16.",
      ),
    },
    {
      line: 2,
      title: "Set the regular price",
      explanation: "The regular price is 12 before checking for a discount.",
      state: { age: 16, price: 12 },
      question: q(
        "Predict the value",
        "What is price before the condition?",
        "12",
        "The discount has not happened yet.",
        "price starts at 12.",
      ),
    },
    {
      line: 3,
      title: "Check the condition",
      explanation: "16 is less than 18, so the condition is true.",
      state: { age: 16, price: 12 },
      question: q(
        "True / false",
        "Does age < 18 evaluate to true?",
        "True",
        "Compare 16 with 18.",
        "16 < 18 is true.",
        ["True", "False"],
      ),
    },
    {
      line: 4,
      title: "Apply the discount",
      explanation:
        "Java runs the if branch and sets price to 8. The else branch is skipped.",
      state: { age: 16, price: 8 },
      question: q(
        "Multiple choice",
        "Which branch runs next: the else branch or neither?",
        "Neither",
        "Only one branch of if/else runs.",
        "After the if branch, execution continues after the entire if/else.",
        ["The else branch", "Neither"],
      ),
    },
    {
      line: 8,
      title: "Print the ticket price",
      explanation: "The visitor pays the discounted price of 8.",
      state: { age: 16, price: 8 },
      output: "8",
      question: q(
        "Predict the value",
        "What number is printed?",
        "8",
        "Use the most recent value of price.",
        "The discount changed price to 8.",
      ),
    },
  ],
};
const loops: Lesson = {
  id: "loops",
  title: "Small steps, on repeat",
  topic: "Loops",
  level: "Intermediate",
  goal: "Track a loop counter and a running total.",
  intro: "Add the numbers 1 and 2, watching every check and update.",
  minutes: 6,
  points: 100,
  summary:
    "A for loop checks its condition before every iteration, then updates its counter after the body.",
  code: [
    "int total = 0;",
    "for (int i = 1; i <= 2; i++) {",
    "    total = total + i;",
    "}",
    "System.out.println(total);",
  ],
  steps: [
    {
      line: 1,
      title: "Start with an empty total",
      explanation: "The running total begins at zero.",
      state: { total: 0 },
      question: q(
        "Predict the value",
        "What is total?",
        "0",
        "No numbers have been added yet.",
        "total starts at 0.",
      ),
    },
    {
      line: 2,
      title: "First condition check",
      explanation: "i starts at 1. Since 1 <= 2, the loop body runs.",
      state: { total: 0, i: 1 },
      question: q(
        "True / false",
        "Will the loop body run for i = 1?",
        "True",
        "Check 1 <= 2.",
        "The condition is true.",
        ["True", "False"],
      ),
    },
    {
      line: 3,
      title: "Add the first number",
      explanation: "Add i, which is 1, to total. The total is now 1.",
      state: { total: 1, i: 1 },
      question: q(
        "Predict the value",
        "What is total now?",
        "1",
        "Calculate 0 + 1.",
        "0 + 1 = 1.",
      ),
    },
    {
      line: 2,
      title: "Update, then check again",
      explanation: "i++ changes i to 2. The condition 2 <= 2 is still true.",
      state: { total: 1, i: 2 },
      question: q(
        "Multiple choice",
        "What does i++ do?",
        "Adds 1 to i",
        "The counter moves up one at a time.",
        "i++ increments i by one.",
        ["Adds 1 to i", "Doubles i", "Resets i"],
      ),
    },
    {
      line: 3,
      title: "Add the second number",
      explanation: "Add 2 to the previous total of 1, giving 3.",
      state: { total: 3, i: 2 },
      question: q(
        "Predict the value",
        "What is total now?",
        "3",
        "Calculate 1 + 2.",
        "The running total is 3.",
      ),
    },
    {
      line: 2,
      title: "Know when to stop",
      explanation: "i becomes 3. Now 3 <= 2 is false, so the loop ends.",
      state: { total: 3, i: 3 },
      question: q(
        "True / false",
        "Will the body run with i = 3?",
        "False",
        "3 is greater than the limit 2.",
        "The condition is false, so the body is skipped.",
        ["True", "False"],
      ),
    },
    {
      line: 5,
      title: "Print the final total",
      explanation: "The program prints 3. i is out of scope outside the loop.",
      state: { total: 3 },
      output: "3",
      question: q(
        "Find the mistake",
        "Which change would include 3 in the sum?",
        "Change i <= 2 to i <= 3",
        "The condition controls the last included number.",
        "A limit of 3 adds an extra iteration.",
        ["Change i <= 2 to i <= 3", "Change total to -1", "Remove println"],
      ),
    },
  ],
};
const methods: Lesson = {
  id: "methods",
  title: "A helpful little method",
  topic: "Methods",
  level: "Advanced",
  goal: "Follow an argument into a method and a return value back out.",
  intro: "Separate a calculation into a reusable method and trace the call.",
  minutes: 5,
  points: 100,
  summary:
    "Arguments supply values to parameters. return sends a result to the caller; local variables have their own scope.",
  code: [
    "static int doubleIt(int number) {",
    "    int result = number * 2;",
    "    return result;",
    "}",
    "",
    "public static void main(String[] args) {",
    "    int coins = 4;",
    "    int bonus = doubleIt(coins);",
    "    System.out.println(bonus);",
    "}",
  ],
  steps: [
    {
      line: 7,
      title: "Begin in main",
      explanation:
        "Java enters main and assigns 4 to coins. The method definition does not run until called.",
      state: { coins: 4 },
      question: q(
        "Predict the value",
        "What is coins?",
        "4",
        "Look inside main.",
        "coins is initialized to 4.",
      ),
    },
    {
      line: 8,
      title: "Call the helper",
      explanation:
        "doubleIt receives a copy of coins. Its parameter number is 4. bonus is waiting for a result.",
      state: { coins: 4, number: 4 },
      question: q(
        "Multiple choice",
        "Which parameter receives the argument?",
        "number",
        "Read the method’s parentheses.",
        "number is the parameter in doubleIt(int number).",
        ["coins", "number", "bonus"],
      ),
    },
    {
      line: 2,
      title: "Do the calculation",
      explanation: "Inside doubleIt, result becomes 4 × 2, or 8.",
      state: { number: 4, result: 8 },
      question: q(
        "Predict the value",
        "What is result?",
        "8",
        "Multiply number by 2.",
        "4 × 2 = 8.",
      ),
    },
    {
      line: 3,
      title: "Send the result back",
      explanation: "return sends 8 back to the waiting assignment in main.",
      state: { result: 8 },
      question: q(
        "True / false",
        "return result prints the value to the console.",
        "False",
        "Returning and printing serve different purposes.",
        "return passes a value to the caller; println displays it.",
        ["True", "False"],
      ),
    },
    {
      line: 8,
      title: "Finish the assignment",
      explanation:
        "The returned value is stored in bonus. coins is unchanged; method locals are out of scope.",
      state: { coins: 4, bonus: 8 },
      question: q(
        "Predict the value",
        "What is coins after the method call?",
        "4",
        "The argument was copied.",
        "coins remains 4.",
      ),
    },
    {
      line: 9,
      title: "Show the bonus",
      explanation: "println displays bonus: 8.",
      state: { coins: 4, bonus: 8 },
      output: "8",
      question: q(
        "Find the mistake",
        "Which variable cannot be used directly inside main?",
        "result",
        "A local variable belongs to the method that declares it.",
        "result is local to doubleIt.",
        ["coins", "bonus", "result"],
      ),
    },
  ],
};
export const lessons: Lesson[] = [variables(), decisions, loops, methods];
export const topics: Topic[] = ["Variables", "If / else", "Loops", "Methods"];
export const levels: Level[] = ["Beginner", "Intermediate", "Advanced"];
