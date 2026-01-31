import Link from "next/link";
import { Github, Twitter, Linkedin, Video } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                                <Video size={20} />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                                VidScribe
                            </span>
                        </Link>
                        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                            Automate your short video content creation with the power of AI.
                        </p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
                                <span className="sr-only">Twitter</span>
                                <Twitter className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
                                <span className="sr-only">GitHub</span>
                                <Github className="h-6 w-6" aria-hidden="true" />
                            </a>
                            <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300">
                                <span className="sr-only">LinkedIn</span>
                                <Linkedin className="h-6 w-6" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-50">Product</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Features</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Pricing</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Integrations</a></li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-50">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">About</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Blog</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Careers</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-50">Resources</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Documentation</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Help Center</a></li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-50">Legal</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Privacy</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50">Terms</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-zinc-900/10 pt-8 dark:border-white/10 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400">&copy; 2024 VidScribe Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
