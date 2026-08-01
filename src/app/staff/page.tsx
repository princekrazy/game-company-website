import StaffCard from "@/components/staff/StaffCard";
import { staff } from "@/data/staff";

export default function StaffPage() {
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
max-w-7xl
mx-auto
px-6
"
      >
        <div
          className="
text-center
mb-16
"
        >
          <h1
            className="
text-5xl
font-bold
"
          >
            Meet The Team
          </h1>

          <p
            className="
mt-4
text-gray-600
text-lg
"
          >
            The people behind the game.
          </p>
        </div>

        <div
          className="
grid
md:grid-cols-3
gap-8
"
        >
          {staff.map((person) => (
            <StaffCard key={person.name} {...person} />
          ))}
        </div>
      </section>
    </main>
  );
}
