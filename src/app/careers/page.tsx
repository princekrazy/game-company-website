import Link from "next/link";
import { jobs } from "@/data/jobs";

export default function CareersPage() {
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
            Join Our Team
          </h1>

          <p
            className="
mt-4
text-gray-600
text-lg
"
          >
            Help us create worlds where players write their own stories.
          </p>
        </div>

        <div
          className="
space-y-6
"
        >
          {jobs.map((job) => (
            <div
              key={job.title}
              className="
bg-white
rounded-3xl
p-8
border
shadow-sm
flex
flex-col
md:flex-row
justify-between
gap-6
"
            >
              <div>
                <h2
                  className="
text-2xl
font-bold
"
                >
                  {job.title}
                </h2>

                <div
                  className="
flex
gap-3
mt-3
"
                >
                  <span
                    className="
bg-[#CAF8FC]
px-4
py-1
rounded-full
text-sm
"
                  >
                    {job.type}
                  </span>

                  <span
                    className="
bg-gray-100
px-4
py-1
rounded-full
text-sm
"
                  >
                    {job.location}
                  </span>
                </div>

                <p
                  className="
mt-4
text-gray-600
"
                >
                  {job.description}
                </p>
              </div>

              <Link
                href="/careers/apply"
                className="
bg-[#1234E3]
text-white
px-6
py-3
rounded-full
h-fit
"
              >
                Apply Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
