import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-8 bg-white/10 text-white border-white/20 backdrop-blur-sm"
          >
            Citation-First
          </Badge>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl text-balance">
            Your friendly{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              tender assistant
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-300 text-pretty max-w-xl mx-auto">
            Find exact clauses, track corrigenda, and price BoQs — with
            source-level citations.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/app">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-8 py-3 text-base shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                Get Started — Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white font-semibold px-8 py-3 text-base bg-transparent backdrop-blur-sm"
            >
              <Play className="mr-2 h-4 w-4" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Hero mockup */}
        <div className="mt-16 flow-root sm:mt-24">
          <div className="relative rounded-xl bg-white/10 backdrop-blur-sm p-2 ring-1 ring-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-[1.02]">
            <div className="rounded-lg bg-gray-900/90 shadow-lg backdrop-blur-sm">
              <div className="flex items-center gap-x-4 px-6 py-4 border-b border-gray-700">
                <div className="flex gap-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="text-sm text-gray-400">
                  Citation-First Dashboard
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-cyan-500/20 p-4 border border-cyan-500/30">
                    <div className="text-2xl font-bold text-cyan-400">24</div>
                    <div className="text-sm text-gray-400">Tenders Watched</div>
                  </div>
                  <div className="rounded-lg bg-blue-500/20 p-4 border border-blue-500/30">
                    <div className="text-2xl font-bold text-blue-400">3</div>
                    <div className="text-sm text-gray-400">
                      Alerts This Week
                    </div>
                  </div>
                  <div className="rounded-lg bg-purple-500/20 p-4 border border-purple-500/30">
                    <div className="text-2xl font-bold text-purple-400">
                      98%
                    </div>
                    <div className="text-sm text-gray-400">
                      Extraction Accuracy
                    </div>
                  </div>
                </div>

                {/* Citation example floating card */}
                <div className="mt-6 relative">
                  <div className="absolute -right-4 -top-2 z-10 rounded-lg bg-gray-800/90 border border-gray-600 shadow-lg p-3 max-w-xs backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-green-400 font-medium">
                        Eligibility: PASS
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 mt-1 font-mono">
                      clause found (doc123|p5|char:120-180)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
