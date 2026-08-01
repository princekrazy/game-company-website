import Link from "next/link";

export default function DownloadPage() {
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
max-w-5xl
mx-auto
px-6
text-center
"
      >
        <h1
          className="
text-5xl
font-bold
"
        >
          Start Your Journey Today
        </h1>

        <p
          className="
mt-6
text-gray-600
text-lg
"
        >
          Download the game and begin creating your own story.
        </p>

        <div
          className="
mt-12
grid
md:grid-cols-2
gap-8
"
        >
          <div
            className="
bg-white
rounded-3xl
p-10
border
"
          >
            <h2
              className="
text-2xl
font-bold
"
            >
              Android
            </h2>

            <p
              className="
mt-3
text-gray-600
"
            >
              Available on Google Play
            </p>

            <button
              className="
mt-6
bg-[#1234E3]
text-white
px-8
py-4
rounded-full
"
            >
              Google Play
            </button>
          </div>

          <div
            className="
bg-white
rounded-3xl
p-10
border
"
          >
            <h2
              className="
text-2xl
font-bold
"
            >
              iOS
            </h2>

            <p
              className="
mt-3
text-gray-600
"
            >
              Available on the App Store
            </p>

            <button
              className="
mt-6
bg-[#1234E3]
text-white
px-8
py-4
rounded-full
"
            >
              App Store
            </button>
          </div>
        </div>

        <div
          className="
mt-16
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
            Game Requirements
          </h2>

          <ul
            className="
mt-6
space-y-3
text-gray-700
"
          >
            <li>✓ Android 8.0+</li>

            <li>✓ iOS 14+</li>

            <li>✓ Internet connection required</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
