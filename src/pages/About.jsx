export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 text-slate-800">
      <h2 className="text-3xl font-bold mb-6">Experience & Skills</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold text-lg mb-2">Our Expertise</h3>
          <p>
            Boundless Moments is a creative team of professional photographers with expertise in
            weddings, fashion, and commercial photography.
          </p>
          <ul className="mt-3 list-disc ml-5 space-y-1 text-slate-600">
            <li>Weddings & Events — 200+ shoots</li>
            <li>Commercial & Branding Campaigns</li>
            <li>Editorial & Lifestyle Shoots</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-2">Tools & Achievements</h3>
          <p>
            We work with Adobe Photoshop, Lightroom, Capture One, and professional lighting gear.
          </p>
          <p className="mt-3 italic">
            Recognized by local exhibitions and photography communities.
          </p>
        </div>
      </div>
    </main>
  );
}
