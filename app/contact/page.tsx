export default function Contact() {
  return (
    <div>
      <section className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-center text-teal-700">
          Request a One-Time Quote
        </h1>
        <p className="mt-3 text-center text-gray-600">
          Tell me your business, platform (TikTok / Instagram / Facebook / YouTube / Website), and goals.
        </p>
        <p className="mt-1 text-center text-sm text-gray-500">
          I’ll review your request and reply to your email within 24–48 hours.
        </p>

        {/* 👇 Connected Formspree form */}
        <form
          action="https://formspree.io/f/xeorqvqj" // ✅ your Formspree endpoint
          method="POST"
          className="mt-8 space-y-4"
        >
          <input
            type="text"
            name="name"
            className="w-full rounded-xl border px-4 py-3"
            placeholder="Your name"
            required
          />
          <input
            type="email"
            name="email"
            className="w-full rounded-xl border px-4 py-3"
            placeholder="Your email"
            required
          />
          <input
            type="text"
            name="business"
            className="w-full rounded-xl border px-4 py-3"
            placeholder="Business name"
          />
          <input
            type="text"
            name="platform"
            className="w-full rounded-xl border px-4 py-3"
            placeholder="Platform (TikTok / Instagram / Facebook / YouTube / Website)"
          />
          <textarea
            name="message"
            rows={5}
            className="w-full rounded-xl border px-4 py-3"
            placeholder="What do you want help with?"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full rounded-xl bg-teal-600 text-white px-4 py-3 font-medium hover:bg-teal-700"
          >
            Send Request
          </button>
        </form>

        {/* ✅ Success message placeholder */}
        <p className="mt-6 text-center text-green-600 hidden" id="successMessage">
          ✅ Thank you! Your request has been sent. I’ll reply to your email soon.
        </p>
      </section>
    </div>
  );
}