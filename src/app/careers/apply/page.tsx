"use client";

import { useState } from "react";

export default function ApplyPage() {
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
          Application Submitted 🎉
        </h1>

        <p
          className="
mt-4
text-gray-600
"
        >
          Thank you for your interest. We will contact you soon.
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
space-y-6
border
"
      >
        <h1
          className="
text-4xl
font-bold
"
        >
          Join The Team
        </h1>

        <input
          placeholder="Full Name"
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
          placeholder="LinkedIn URL"
          className="
w-full
border
rounded-xl
p-4
"
        />

        <input
          placeholder="Portfolio / GitHub"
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
          <option>Select Position</option>

          <option>Gameplay Developer</option>

          <option>Mobile Developer</option>

          <option>Community Manager</option>
        </select>

        <textarea
          placeholder="Tell us about yourself"
          className="
w-full
border
rounded-xl
p-4
h-40
"
        />

        <textarea
          placeholder="Why do you want to work with us?"
          className="
w-full
border
rounded-xl
p-4
h-40
"
        />

        <button
          className="
bg-[#1234E3]
text-white
rounded-full
px-8
py-4
"
        >
          Submit Application
        </button>
      </form>
    </main>
  );
}
