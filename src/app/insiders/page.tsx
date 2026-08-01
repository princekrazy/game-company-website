import Link from "next/link";

export default function InsidersPage() {
  return (
    <main
      className="
pt-32
pb-20
bg-[#F8FAFC]
min-h-screen
"
    >
      <section
        className="
max-w-6xl
mx-auto
px-6
"
      >
        <div
          className="
bg-[#CAF8FC]
rounded-3xl
p-12
text-center
"
        >
          <h1
            className="
text-5xl
font-bold
text-slate-900
"
          >
            Become a Game Insider
          </h1>

          <p
            className="
mt-6
text-lg
text-gray-700
max-w-2xl
mx-auto
"
          >
            Be one of the first players to experience new features, share
            feedback, and help shape the future of the game.
          </p>

          <Link
            href="/insiders/apply"
            className="
inline-block
mt-8
bg-[#1234E3]
text-white
px-8
py-4
rounded-full
"
          >
            Join The Program
          </Link>
        </div>

        <section
          className="
mt-16
grid
md:grid-cols-3
gap-8
"
        >
          <div
            className="
bg-white
rounded-3xl
p-8
border
"
          >
            <div
              className="
text-4xl
"
            >
              🎮
            </div>

            <h2
              className="
text-xl
font-bold
mt-4
"
            >
              Early Access
            </h2>

            <p
              className="
mt-3
text-gray-600
"
            >
              Try upcoming features before everyone else.
            </p>
          </div>

          <div
            className="
bg-white
rounded-3xl
p-8
border
"
          >
            <div
              className="
text-4xl
"
            >
              💡
            </div>

            <h2
              className="
text-xl
font-bold
mt-4
"
            >
              Share Feedback
            </h2>

            <p
              className="
mt-3
text-gray-600
"
            >
              Your ideas help us improve the game.
            </p>
          </div>

          <div
            className="
bg-white
rounded-3xl
p-8
border
"
          >
            <div
              className="
text-4xl
"
            >
              🌟
            </div>

            <h2
              className="
text-xl
font-bold
mt-4
"
            >
              Exclusive Updates
            </h2>

            <p
              className="
mt-3
text-gray-600
"
            >
              Stay connected with the development journey.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
