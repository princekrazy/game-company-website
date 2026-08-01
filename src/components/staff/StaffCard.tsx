import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";

interface StaffCardProps {
  name: string;
  role: string;
  image: string;
  bio: string;
  linkedin: string;
}

export default function StaffCard({
  name,
  role,
  image,
  bio,
  linkedin,
}: StaffCardProps) {
  return (
    <div
      className="
bg-white
rounded-3xl
p-6
shadow-sm
border
hover:shadow-xl
transition
"
    >
      <div
        className="
relative
w-32
h-32
mx-auto
mb-6
"
      >
        <Image
          src={image}
          alt={name}
          fill
          className="
rounded-full
object-cover
"
        />
      </div>

      <h3
        className="
text-xl
font-bold
text-center
"
      >
        {name}
      </h3>

      <p
        className="
text-[#1234E3]
text-center
font-medium
"
      >
        {role}
      </p>

      <p
        className="
text-gray-600
text-center
mt-4
"
      >
        {bio}
      </p>

      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="
mt-6
flex
items-center
justify-center
gap-2
border
border-[#1234E3]
text-[#1234E3]
rounded-full
py-3
hover:bg-[#1234E3]
hover:text-white
transition
"
      >
        <FaLinkedin size={18} />
        LinkedIn
      </a>
    </div>
  );
}
