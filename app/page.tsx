// app/page.tsx (App Router) or pages/index.tsx (Pages Router)
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-teal-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-teal-700">
            One-time launch kits for TikTok, Instagram, Facebook, YouTube, and simple websites
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Stop blending in and start standing out. I’ll set up your social profiles or website, 
            create content designed to grab attention, <b>upload the videos for you</b>, 
            and hand off everything you need to keep growing — no ongoing posting or comment replying required. 
            Just a clean, professional launch for your brand.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Link
              href="/contact"
              className="rounded-2xl bg-teal-600 text-white px-6 py-3 font-medium hover:bg-teal-700"
            >
              Get a One-Time Quote
            </Link>
            <Link
              href="/services"
              className="rounded-2xl border px-6 py-3 font-medium hover:bg-gray-50"
            >
              See Packages
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center">What’s included</h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            Each launch kit is built to make your business look credible, polished, and ready for growth. 
            You’ll walk away with a complete toolkit designed for impact — no fluff, just results.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "⚙️ Account setup", d: "Full setup or cleanup of TikTok, Instagram, Facebook, or YouTube profiles. Includes bios, profile images, links, and covers that instantly build trust." },
              { t: "🎥 Short-form videos", d: "Engaging videos with strong hooks, captions, cover frames, and ready-to-post exports tailored to your brand’s message." },
              { t: "⬆️ Upload for you", d: "Delivered videos uploaded directly to your TikTok, Instagram, or YouTube — so you launch without stress." },
              { t: "🎨 Brand basics", d: "A mini branding guide with fonts, colors, and styles so your posts stay consistent." },
              { t: "📝 Content starter sheet", d: "5–6 easy-to-use video/post ideas built around your niche, so you never run out of inspiration." },
              { t: "📦 Handoff kit", d: "A complete package of all files and a simple guide so you can keep growing at your own pace." },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-2xl border p-6 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-lg mb-2">{item.t}</h3>
                <p className="text-gray-600">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 bg-teal-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-teal-700">Why Choose LaunchPad Media?</h2>
          <p className="mt-4 max-w-3xl mx-auto text-gray-700">
            Small businesses don’t need bloated marketing plans — they need a powerful start. 
            LaunchPad Media gives you professional-quality content and profiles that make 
            your business look established from day one. I focus on clarity, credibility, 
            and content that actually gets attention, so you can focus on running your business. 
            No subscriptions. No hassle. Just results.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS (Coming Soon) */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-teal-700">What Clients Say</h2>
          <p className="mt-3 text-gray-600">
            Real testimonials are coming soon! 🚀 <br />
            We’re excited to showcase the success stories of small businesses growing with LaunchPad Media.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border p-6 bg-white text-gray-400 italic"
              >
                <p>“Client feedback coming soon…”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-teal-600 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold">
            Ready to launch your brand with content that gets noticed?
          </h3>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-xl bg-white text-teal-700 px-6 py-3 font-medium hover:bg-gray-100"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}