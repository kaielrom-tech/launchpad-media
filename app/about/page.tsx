import Link from "next/link";

export default function About() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-4xl font-bold text-teal-700">About LaunchPad Media</h1>
        <p className="mt-4 text-lg text-gray-700">
          Hi, I’m Kai — the creator of <span className="font-semibold">LaunchPad Media</span>.
          I started this because too many incredible small businesses were getting overlooked online. 
          Big brands have entire teams and huge budgets, while small businesses are often left trying 
          to do everything themselves. My mission is to change that. With LaunchPad Media, you get 
          the same polished, professional online presence — without the agency price tag or contracts 
          that never end.
        </p>

        <div className="mt-12 text-left space-y-10">
          <div>
            <h2 className="text-2xl font-semibold mb-2">🎥 What I Do</h2>
            <p className="text-gray-700">
              I produce scroll-stopping short-form videos, design clean and modern websites, and 
              optimize your social profiles so they instantly feel trustworthy. Whether it’s TikTok, 
              Instagram, Facebook, YouTube, or your website, I make sure your brand looks sharp, 
              credible, and ready to grow.
            </p>
            <p className="mt-3 text-gray-700">
              It’s not just about looks — it’s about results. I write captions that hook, choose 
              hashtags that actually drive discovery, and deliver strategies you can keep using 
              long after the project is done.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">📈 Why It Matters</h2>
            <p className="text-gray-700">
              First impressions happen online. When someone searches for your business, they’re 
              deciding whether to trust you in the first 5 seconds. A sloppy profile or outdated 
              site turns customers away. A consistent, professional presence makes them feel confident 
              about choosing you.
            </p>
            <p className="mt-3 text-gray-700">
              Social media isn’t just entertainment anymore — it’s today’s storefront. LaunchPad Media 
              makes sure your storefront grabs attention, brings in the right audience, and builds the 
              trust you need to grow.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">🚀 Why Choose LaunchPad Media</h2>
            <p className="text-gray-700">
              I’m not here to tie you into endless monthly contracts. I build one-time, affordable 
              launch kits that give you everything you need to succeed: videos, strategy, and a 
              professional online presence you own. No strings attached.
            </p>
            <p className="mt-3 text-gray-700">
              My goal is simple: make your business stand out, earn trust, and grow — all while 
              keeping things practical, stress-free, and budget-friendly.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-teal-700">
            Ready to take your business to the next level?
          </h3>
          <Link
            href="/services"
            className="mt-6 inline-block rounded-xl bg-teal-600 text-white px-6 py-3 font-medium hover:bg-teal-700"
          >
            Explore Packages
          </Link>
        </div>
      </section>
    </div>
  );
}