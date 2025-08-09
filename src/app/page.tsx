import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import {
  ArrowUpRight,
  BookOpen,
  Users,
  TrendingUp,
  Award,
  Search,
  Map,
} from "lucide-react";
import { createClient } from "../../supabase/server";
import Link from "next/link";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50">
      <Navbar />
      <Hero />

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              How Pathly Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Three simple steps to discover your ideal college major and plan
              your academic journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-purple-600" />
                <span className="absolute -mt-8 -mr-8 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Take Assessment
              </h3>
              <p className="text-gray-600">
                Answer simple questions about your interests, strengths, and
                career goals to get personalized recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-blue-600" />
                <span className="absolute -mt-8 -mr-8 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Explore Majors
              </h3>
              <p className="text-gray-600">
                Browse our comprehensive directory of college majors with
                detailed information and career outcomes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Map className="w-8 h-8 text-indigo-600" />
                <span className="absolute -mt-8 -mr-8 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">
                Follow Roadmap
              </h3>
              <p className="text-gray-600">
                Get year-by-year guidance with skills to develop, courses to
                take, and milestones to achieve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-purple-100">College Majors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-purple-100">Students Helped</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-purple-100">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Everything You Need
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and resources to help you make informed
              decisions about your academic future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-6 h-6" />,
                title: "Smart Assessment",
                description:
                  "AI-powered questionnaire that matches your interests with suitable majors",
              },
              {
                icon: <BookOpen className="w-6 h-6" />,
                title: "Detailed Roadmaps",
                description:
                  "Year-by-year academic plans with courses, skills, and career preparation",
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Progress Tracking",
                description:
                  "Monitor your exploration journey and celebrate achievements",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Career Insights",
                description:
                  "Real-world career outcomes and salary expectations for each major",
              },
              {
                icon: <Award className="w-6 h-6" />,
                title: "Achievement System",
                description:
                  "Earn badges and rewards as you explore different academic paths",
              },
              {
                icon: <Map className="w-6 h-6" />,
                title: "Interactive Timeline",
                description:
                  "Visual timeline showing your academic journey from freshman to graduation",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-purple-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Start Your Journey Today
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of students who have discovered their perfect college
            major with Pathly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/assessment"
              className="inline-flex items-center px-8 py-4 text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl"
            >
              Take Assessment Now
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/majors"
              className="inline-flex items-center px-8 py-4 text-purple-700 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-lg font-medium"
            >
              Browse Majors
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
