import Link from "next/link";
import Image from "next/image";
export default function Hero() {
  return (
    <section
      className="
pt-32
min-h-screen
bg-gradient-to-b
from-[#CAF8FC]
to-white
"
    >
      <div
        className="
max-w-7xl
mx-auto
px-6
grid md:grid-cols-2
gap-10
items-center
"
      >
        <div>
          <h1
            className="
text-6xl
font-bold
text-slate-900
leading-tight
"
          >
            Live Your Story.
          </h1>

          <p
            className="
mt-6
text-xl
text-gray-600
"
          >
            Create a life. Make choices. Experience endless possibilities.
          </p>

          <div
            className="
mt-8 flex gap-4
"
          >
            <Link
              href="/download"
              className="
    bg-[#1234E3]
    text-white
    px-8 py-4
    rounded-full
    inline-block
  "
            >
              Download Game
            </Link>

            <button
              className="
border-2
border-[#1234E3]
text-[#1234E3]
px-8 py-4
rounded-full
"
            >
              Watch Trailer
            </button>
          </div>
        </div>

        <div
          className="
    h-86
    rounded-3xl
    bg-[#CAF8FC]
    flex
    items-center
    justify-center
    p-10
  "
        >
          <Image
            src="/game.jpg"
            alt="Game Logo"
            width={100}
            height={100}
            className="
    object-contain
  "
          />
        </div>
      </div>
    </section>
  );
}
