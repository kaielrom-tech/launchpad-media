export default function About() {
  return (
    <div>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-4xl font-bold text-teal-700">About LaunchPad Media</h1>
        <p className="mt-4 text-lg text-gray-700">
          Hi, I’m Kai — the creator of LaunchPad Media. I started this because I saw too many amazing
          small businesses struggling to get noticed online. Big brands have entire marketing teams,
          while small businesses are left trying to do everything themselves. My mission is to close
          that gap by giving you professional-quality content and websites — without the high agency
          fees or long-term contracts.
        </p>

        <div className="mt-12 text-left space-y-10">
          <div>
            <h2 className="text-2xl font-semibold mb-2">🎥 What I Do</h2>
            <p className="text-gray-700">
              I create high-quality short-form videos built to stop the scroll, design clean and modern
              websites that highlight your services, and optimize your social profiles so they instantly
              look trustworthy. Whether it’s TikTok, Instagram, Facebook, YouTube, or your website,
              I’ll make sure your online presence is professional, polished, and impossible to ignore.
            </p>
            <p className="mt-3 text-gray-700">
              Every detail matters — from writing captions that hook viewers to picking the right hashtags
              that actually drive discovery. I don’t just hand you content; I give you tools and strategies
              that set you up for long-term success.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">📈 Why It Matters</h2>
            <p className="text-gray-700">
              Today, the first impression of your business happens online. When potential customers look you
              up, they’re judging your credibility within seconds. A sloppy profile or outdated website can
              turn them away, while a professional, consistent presence makes them trust you instantly.
            </p>
            <p className="mt-3 text-gray-700">
              Social media isn’t just entertainment anymore — it’s the new storefront. LaunchPad Media makes
              sure your storefront stands out, attracts the right audience, and builds the trust you need to
              grow your business.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">🚀 Why Choose LaunchPad Media</h2>
            <p className="text-gray-700">
              I’m not an agency trying to lock you into endless monthly fees. Instead, I give you powerful,
              one-time solutions: launch kits that include videos, setup, and strategies you can actually use.
              You pay once, and you own everything — your content, your website, your presence.
            </p>
            <p className="mt-3 text-gray-700">
              My focus is on helping you grow smarter, not adding more stress to your already busy schedule.
              If you want professional-quality results, affordable pricing, and a process that’s simple and
              effective, LaunchPad Media is here to make it happen.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-teal-700">
            Ready to take your business to the next level?
          </h3>
          <a
            href="/services"
            className="mt-6 inline-block rounded-xl bg-teal-600 text-white px-6 py-3 font-medium hover:bg-teal-700"
          >
            Explore Packages
          </a>
        </div>
      </section>
    </div>
  );
}