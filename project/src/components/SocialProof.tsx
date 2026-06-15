import { Icon } from "./roadmap/RoadmapPageShell";
import Link from "next/link";

export default async function SocialProof() {
  let stars = "500+";
  let forks = "100+";
  
  try {
    const res = await fetch("https://api.github.com/repos/Demon-Die/DemonTechRoadmap", {
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    if (res.ok) {
      const data = await res.json();
      if (data.stargazers_count) stars = `${data.stargazers_count}`;
      if (data.forks_count) forks = `${data.forks_count}`;
    }
  } catch (e) {
    // Ignore fetch errors during build
  }

  return (
    <section className="rounded-lg border border-zinc-800 bg-[#08090f]/90 p-6">
      <p className="text-[11px] font-black uppercase text-zinc-500">Community Impact</p>
      <h2 className="mt-3 text-2xl font-black text-white">Open source & community driven</h2>
      <p className="mt-2 text-sm text-zinc-400">We learn, build, and grow together.</p>
      <div className="mt-7 grid grid-cols-4 divide-x divide-zinc-800 text-center">
        {[
          ["20+", "Contributors"],
          [stars, "GitHub Stars"],
          [forks, "Forks"],
          ["50+", "Updates"],
        ].map(([value, label]) => (
          <div className="px-2" key={label as string}>
            <div className="text-2xl font-black text-white">{value}</div>
            <div className="mt-2 text-[11px] text-zinc-500">{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center">
        {["RS", "AK", "JD", "MP", "SN", "LV", "RT", "YU", "GH"].map((avatar, index) => (
          <span
            className="-ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-[#08090f] bg-gradient-to-br from-zinc-200 to-zinc-700 text-[10px] font-black text-black first:ml-0"
            key={avatar + index}
          >
            {avatar}
          </span>
        ))}
        <span className="-ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-[#08090f] bg-zinc-900 text-[11px] font-black text-white">
          +15
        </span>
      </div>
      <Link
        className="mt-6 inline-flex items-center gap-2 text-sm font-black text-zinc-500 hover:text-red-400"
        href="https://github.com/Demon-Die/DemonTechRoadmap"
      >
        View on GitHub <Icon className="h-4 w-4" name="arrow" />
      </Link>
    </section>
  );
}