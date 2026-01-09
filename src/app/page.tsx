import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold mb-8">
          Scrollytelling Presentation
        </h1>
        <p className="text-lg mb-8 text-gray-600">
          An interactive scrolling presentation framework built with Next.js,
          TypeScript, and GSAP ScrollTrigger.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/demo"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Demo
          </Link>
          <Link
            href="/advanced"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Advanced Example
          </Link>
        </div>
      </div>
    </main>
  );
}
