const features = [
  {
    icon: "🌎",
    title: "Create Your Story",
    description:
      "Make choices that shape your character's journey and experience countless possibilities.",
  },
  {
    icon: "💼",
    title: "Live Any Life",
    description:
      "Explore careers, relationships, adventures, and unexpected moments.",
  },
  {
    icon: "🎯",
    title: "Endless Possibilities",
    description: "Every decision creates a unique story waiting to unfold.",
  },
  {
    icon: "🏆",
    title: "Share Your Journey",
    description: "Discover new experiences and compare your achievements.",
  },
];

export default function Features() {
  return (
    <section
      className="
py-24
bg-white
"
    >
      <div
        className="
max-w-7xl
mx-auto
px-6
"
      >
        <div
          className="
text-center
mb-14
"
        >
          <h2
            className="
text-4xl
font-bold
text-slate-900
"
          >
            One Game. Millions of Stories.
          </h2>

          <p
            className="
mt-4
text-gray-600
"
          >
            Every choice creates a different path.
          </p>
        </div>

        <div
          className="
grid
md:grid-cols-4
gap-6
"
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="
p-8
rounded-3xl
bg-[#CAF8FC]/40
hover:shadow-xl
transition
"
            >
              <div
                className="
text-4xl
mb-5
"
              >
                {feature.icon}
              </div>

              <h3
                className="
font-bold
text-xl
mb-3
"
              >
                {feature.title}
              </h3>

              <p
                className="
text-gray-600
"
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
