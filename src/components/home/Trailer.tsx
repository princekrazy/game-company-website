"use client";

import { useState } from "react";

export default function Trailer() {
  const [open, setOpen] = useState(false);

  return (
    <section
      className="
py-24
bg-[#F8FAFC]
"
    >
      <div
        className="
max-w-5xl
mx-auto
px-6
text-center
"
      >
        <h2
          className="
text-4xl
font-bold
"
        >
          Watch The Trailer
        </h2>

        <p
          className="
mt-4
text-gray-600
"
        >
          See how your next life begins.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="
mt-8
bg-[#1234E3]
text-white
px-8
py-4
rounded-full
"
        >
          ▶ Play Trailer
        </button>

        {open && (
          <div
            className="
fixed
inset-0
bg-black/70
flex
items-center
justify-center
z-50
p-6
"
          >
            <div
              className="
bg-white
rounded-3xl
overflow-hidden
w-full
max-w-4xl
"
            >
              <iframe
                className="w-full aspect-video"
                src="https://www.youtube.com/embed/l8poRLgl6dM"
                title="Game Trailer"
                allowFullScreen
              />

              <button
                onClick={() => setOpen(false)}
                className="
w-full
py-4
bg-[#1234E3]
text-white
"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
