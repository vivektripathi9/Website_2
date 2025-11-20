import React from "react";
import Image from "next/image";

const stats = [
  {
    title: "Years of Mastery",
    value: "15",
    icon: "/k1.png",
  },
  {
    title: "Signature Salons",
    value: "6",
    icon: "/k3.png",
  },
  {
    title: "Lives Touched with Confidence",
    value: "10,000+",
    icon: "/k2.png",
  },
];

export default function BlackStats() {
  return (
    <section className="bg-black py-16 text-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 pl-20 pr-8 sm:pl-20 sm:pr-10 md:flex-row md:gap-0">
        {stats.map((stat, index) => (
          <React.Fragment key={stat.title}>
            <div className="flex flex-1 items-center gap-4">
              <div className="flex-shrink-0">
                <Image
                  src={stat.icon}
                  alt={stat.title}
                  width={44}
                  height={44}
                  className="h-11 w-11 object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <p className="text-4xl font-light tracking-wide">{stat.value}</p>
                <p className="text-xs font-medium text-gray-400">{stat.title}</p>
              </div>
            </div>
            {index < stats.length - 1 && (
              <span className="hidden h-20 w-px bg-white/30 md:block" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
