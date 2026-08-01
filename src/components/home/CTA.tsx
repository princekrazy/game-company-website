"use client";

import { useRouter } from "next/navigation";
export default function CTA() {
  const router = useRouter();
  return (
    <section
      className="
py-24
"
    >
      <div
        className="
max-w-6xl
mx-auto
px-6
grid
md:grid-cols-2
gap-8
"
      >
        <div
          className="
bg-[#1234E3]
text-white
rounded-3xl
p-10
"
        >
          <h2
            className="
text-3xl
font-bold
"
          >
            Download The Game
          </h2>

          <p
            className="
mt-4
"
          >
            Start creating your story today.
          </p>

          <button
            onClick={() => router.push("/download")}
            className="
    mt-6
    bg-white
    text-[#1234E3]
    px-6
    py-3
    rounded-full
  "
          >
            Download
          </button>
        </div>

        <div
          className="
bg-[#CAF8FC]
rounded-3xl
p-10
"
        >
          <h2
            className="
text-3xl
font-bold
"
          >
            Become An Insider
          </h2>

          <p
            className="
mt-4
"
          >
            Help us shape future updates.
          </p>

          <button
            onClick={() => router.push("/insiders")}
            className="
mt-6
bg-[#1234E3]
text-white
px-6
py-3
rounded-full
"
          >
            Join
          </button>
        </div>
      </div>
    </section>
  );
}
