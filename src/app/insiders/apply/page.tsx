"use client";

import { useState } from "react";

export default function InsiderApplyPage() {
  const [submitted, setSubmitted] = useState(false);

  function submitForm(e: React.FormEvent) {
    e.preventDefault();

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="
pt-40
text-center
"
      >
        <h1
          className="
text-4xl
font-bold
"
        >
          Welcome Insider 🎉
        </h1>

        <p
          className="
mt-4
text-gray-600
"
        >
          Thanks for joining. We will contact you when testing begins.
        </p>
      </div>
    );
  }

  return (
    <main
      className="
pt-32
pb-20
bg-[#F8FAFC]
"
    >
      <form
        onSubmit={submitForm}
        className="
max-w-3xl
mx-auto
bg-white
rounded-3xl
p-8
border
space-y-6
"
      >
        <h1
          className="
text-4xl
font-bold
"
        >
          Become an Insider
        </h1>

        <p
          className="
text-gray-600
"
        >
          Tell us about yourself and your gaming experience.
        </p>

        <input
          placeholder="Name"
          className="
w-full
border
rounded-xl
p-4
"
        />

        <input
          placeholder="Email"
          type="email"
          className="
w-full
border
rounded-xl
p-4
"
        />

        <input
          placeholder="Discord Username"
          className="
w-full
border
rounded-xl
p-4
"
        />

        <select
          className="
w-full
border
rounded-xl
p-4
"
        >
          <option>What device do you play on?</option>

          <option>Android</option>

          <option>iPhone</option>

          <option>Both</option>
        </select>

        <select
          className="
w-full
border
rounded-xl
p-4
"
        >
          <option>How often do you play mobile games?</option>

          <option>Daily</option>

          <option>Several times a week</option>

          <option>Occasionally</option>
        </select>

        <textarea
          placeholder="
What are your favorite mobile games?
"
          className="
w-full
border
rounded-xl
p-4
h-32
"
        />

        <textarea
          placeholder="
Why would you like to become an Insider?
"
          className="
w-full
border
rounded-xl
p-4
h-32
"
        />

        <textarea
          placeholder="
What feedback can you provide as a tester?
"
          className="
w-full
border
rounded-xl
p-4
h-32
"
        />

        <button
          className="
bg-[#1234E3]
text-white
px-8
py-4
rounded-full
"
        >
          Submit Application
        </button>
      </form>
    </main>
  );
}
