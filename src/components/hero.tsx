import Link from "next/link";
import { ArrowUpRight, Check, Compass, BookOpen, Target } from "lucide-react";
import { createClient } from "../../supabase/server";

export default async function Hero() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const greeting = user
    ? `Welcome back, ${user.email?.split("@")[0]}!`
    : "Welcome to Pathly";

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Soft gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 opacity-80" />

      <div className="relative pt-24 pb-32 sm:pt-32 sm:pb-40">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            {/* Personalized greeting */}
            <div className="mb-6">
              <p className="text-lg text-purple-600 font-medium">{greeting}</p>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
              Discover Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                Perfect
              </span>{" "}
              College Major
            </h1>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Explore potential career paths through simple assessments,
              detailed roadmaps, and personalized guidance. Your academic
              journey starts here.
            </p>

            {/* Prominent Find Your Major CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link
                href="/assessment"
                className="inline-flex items-center px-10 py-5 text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Target className="mr-3 w-6 h-6" />
                Find Your Major
                <ArrowUpRight className="ml-2 w-5 h-5" />
              </Link>

              <Link
                href="/majors"
                className="inline-flex items-center px-8 py-4 text-purple-700 bg-white/80 backdrop-blur-sm rounded-xl hover:bg-white transition-all duration-300 text-lg font-medium border border-purple-200 hover:border-purple-300"
              >
                <BookOpen className="mr-2 w-5 h-5" />
                Browse Majors
              </Link>
            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="flex flex-col items-center p-6 bg-white/60 backdrop-blur-sm rounded-xl border border-purple-100">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Compass className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Simple Assessment
                </h3>
                <p className="text-sm text-gray-600 text-center">
                  Quick interest-based questions to discover your ideal major
                </p>
              </div>

              <div className="flex flex-col items-center p-6 bg-white/60 backdrop-blur-sm rounded-xl border border-blue-100">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Detailed Roadmaps
                </h3>
                <p className="text-sm text-gray-600 text-center">
                  Year-by-year guidance with skills and milestones
                </p>
              </div>

              <div className="flex flex-col items-center p-6 bg-white/60 backdrop-blur-sm rounded-xl border border-indigo-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Track Progress
                </h3>
                <p className="text-sm text-gray-600 text-center">
                  Monitor your exploration journey with achievements
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
