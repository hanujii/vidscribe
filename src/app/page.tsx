import Link from "next/link";
import { Youtube, Instagram, Video, Mail, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 py-24 text-center lg:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#ffffff33_1px,transparent_1px)]"></div>
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-white dark:bg-black bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-7xl">
          Automate Your Short <br />
          <span className="text-blue-600">Video Content</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Generate, schedule, and publish viral shorts for YouTube, Instagram, and TikTok in minutes. powered by advanced AI.
        </p>
        <div className="mt-10 flex items-center gap-x-6">
          <Link
            href="/signup"
            className="rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Start Creating for Free
          </Link>
          <Link href="#features" className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-50 flex items-center gap-1">
            Learn more <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Deploy Faster</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              Everything you need to go viral
            </p>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              VidScribe handles the heavy lifting of video production, so you can focus on strategy and growth.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              {[
                {
                  name: 'YouTube Shorts',
                  description:
                    'Automatically generate and upload optimized Shorts to your YouTube channel with proper tags and descriptions.',
                  icon: Youtube,
                },
                {
                  name: 'Instagram Reels',
                  description:
                    'Create engaging Reels that follow the latest trends and audio to maximize your reach on Instagram.',
                  icon: Instagram,
                },
                {
                  name: 'TikTok Automation',
                  description:
                    'Schedule and post directly to TikTok. Our AI understands what makes content tick on the platform.',
                  icon: Video,
                },
                {
                  name: 'Email Notifications',
                  description:
                    'Get notified via email whenever a new video is generated or published. Stay in the loop effortlessly.',
                  icon: Mail,
                },
              ].map((feature) => (
                <div key={feature.name} className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-zinc-900 dark:text-zinc-50">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                      <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              How VidScribe Works
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { title: "1. Connect", desc: "Link your social media accounts securely." },
              { title: "2. Generate", desc: "Describe your video idea or let AI suggest trends." },
              { title: "3. Publish", desc: "Review and schedule your content across platforms." }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-bold text-xl mb-4">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-zinc-50">{step.title}</h3>
                <p className="text-zinc-600 dark:text-zinc-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
