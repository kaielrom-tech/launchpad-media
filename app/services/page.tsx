import Link from "next/link";

export default function Services() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-center text-teal-700">
          Services & Bundles
        </h1>
        <p className="mt-3 text-center text-gray-600">
          One-time packages designed to help your business grow online.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {/* Quick Start Setup */}
          <div className="rounded-2xl shadow-md border p-6">
            <h2 className="text-2xl font-semibold text-teal-600">Quick Start Setup</h2>
            <p className="text-xl font-bold mt-2">$49</p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>Setup/cleanup of one platform (TikTok, Instagram, Facebook, or YouTube)</li>
              <li>Polished bio, profile photo, and cover design</li>
              <li>Link-in-bio setup</li>
              <li>Starter hashtags</li>
            </ul>
            <Link
              href="/contact?bundle=Quick%20Start%20Setup"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>

          {/* Dual Platform Setup */}
          <div className="rounded-2xl shadow-md border p-6">
            <h2 className="text-2xl font-semibold text-teal-600">Dual Platform Setup</h2>
            <p className="text-xl font-bold mt-2">$99</p>
            <p className="mt-3 font-medium text-gray-800">
              Everything in Quick Start Setup, and on top of that:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>Setup/cleanup of two platforms</li>
              <li>Consistent bios, profile photos, and covers across both</li>
              <li>Link-in-bio setup for each</li>
              <li>Starter hashtags for both</li>
              <li>1 short-form video created & uploaded</li>
            </ul>
            <Link
              href="/contact?bundle=Dual%20Platform%20Setup"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>

          {/* Video Starter Pack */}
          <div className="rounded-2xl shadow-md border p-6">
            <h2 className="text-2xl font-semibold text-teal-600">Video Starter Pack</h2>
            <p className="text-xl font-bold mt-2">$179</p>
            <p className="mt-3 font-medium text-gray-800">
              Everything in Dual Platform Setup, and on top of that:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>2 short-form videos created & uploaded</li>
              <li>Captions + covers for both videos</li>
              <li>Simple filming guide (angles, lighting, do’s/don’ts)</li>
              <li>Content starter sheet (5–6 post ideas)</li>
              <li>Basic performance tips (how to check video views and engagement)</li>
            </ul>
            <Link
              href="/contact?bundle=Video%20Starter%20Pack"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>

          {/* Social Launch Kit (Most Popular) */}
          <div className="rounded-2xl shadow-md border-2 border-teal-600 p-6 bg-teal-50 relative">
            <span className="absolute top-2 right-2 bg-teal-600 text-white text-xs px-3 py-1 rounded-full">
              Most Popular
            </span>
            <h2 className="text-2xl font-semibold text-teal-600">Social Launch Kit</h2>
            <p className="text-xl font-bold mt-2">$229</p>
            <p className="mt-3 font-medium text-gray-800">
              Everything in Video Starter Pack, and on top of that:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>3rd short-form video (total of 3)</li>
              <li>Custom titles written for each video</li>
              <li>Mini branding kit (fonts, colors, style reference)</li>
              <li>Improved content strategy guide (formats to use across platforms)</li>
            </ul>
            <Link
              href="/contact?bundle=Social%20Launch%20Kit"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>

          {/* Pro Creator Bundle */}
          <div className="rounded-2xl shadow-md border p-6">
            <h2 className="text-2xl font-semibold text-teal-600">Pro Creator Bundle</h2>
            <p className="text-xl font-bold mt-2">$279</p>
            <p className="mt-3 font-medium text-gray-800">
              Everything in Social Launch Kit, and on top of that:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>Setup/cleanup of two platforms (e.g., TikTok + Instagram, or TikTok + YouTube Shorts)</li>
              <li>3 short-form videos distributed across both platforms</li>
              <li>Cross-posting strategy (how to reuse videos effectively)</li>
              <li>Engagement checklist (how to respond to DMs, comments, do’s/don’ts)</li>
            </ul>
            <Link
              href="/contact?bundle=Pro%20Creator%20Bundle"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>

          {/* Video Boost Pack */}
          <div className="rounded-2xl shadow-md border p-6">
            <h2 className="text-2xl font-semibold text-teal-600">Video Boost Pack</h2>
            <p className="text-xl font-bold mt-2">$329</p>
            <p className="mt-3 font-medium text-gray-800">
              Everything in Pro Creator Bundle, and on top of that:
            </p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>5 short-form videos total</li>
              <li>Analytics walkthrough (reading insights, growth tracking)</li>
              <li>30-day posting roadmap (recommended schedule for 1 month)</li>
            </ul>
            <Link
              href="/contact?bundle=Video%20Boost%20Pack"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>

          {/* One-Pager Website */}
          <div className="rounded-2xl shadow-md border p-6">
            <h2 className="text-2xl font-semibold text-teal-600">One-Pager Website</h2>
            <p className="text-xl font-bold mt-2">$279</p>
            <ul className="mt-4 list-disc pl-6 space-y-1 text-gray-700">
              <li>Responsive single-page website</li>
              <li>Business info, services, and contact form</li>
              <li>Deployed to your domain</li>
              <li>Mini guide for editing text/images</li>
            </ul>
            <Link
              href="/contact?bundle=One-Pager%20Website"
              className="mt-6 inline-block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-teal-700"
            >
              Get This Bundle
            </Link>
          </div>
        </div>

        {/* Add-ons */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-teal-700">Add-On Options</h2>
          <ul className="mt-6 list-disc pl-6 space-y-2 text-gray-700 max-w-xl mx-auto">
            <li>Extra short-form video → <span className="font-semibold">$24 each</span></li>
            <li>Extra platform setup → <span className="font-semibold">$39 each</span></li>
            <li>Website extra section (FAQ, testimonials, gallery) → <span className="font-semibold">$29</span></li>
            <li>Script bank (5–10 video ideas/hooks) → <span className="font-semibold">$39</span></li>
          </ul>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-teal-700">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 max-w-3xl mx-auto space-y-6 text-gray-700">
            <div>
              <h3 className="font-semibold">Do you manage accounts monthly?</h3>
              <p>No — these are one-time packages. I set everything up so you’re ready to run on your own.</p>
            </div>
            <div>
              <h3 className="font-semibold">Can I request revisions?</h3>
              <p>Yes — minor revisions are included to make sure the final product fits your brand.</p>
            </div>
            <div>
              <h3 className="font-semibold">What if I need ongoing posting?</h3>
              <p>
                I focus on setup, video creation, and strategy. You’ll get guides so you can keep posting
                easily on your own.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}