import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  BookOpen,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react";
import Link from "next/link";

export default function MajorsPage() {
  const majors = [
    {
      id: 1,
      name: "Computer Science",
      category: "Technology",
      description: "Design and develop software, apps, and computer systems",
      avgSalary: "$95,000",
      jobGrowth: "22%",
      popularity: "High",
      icon: "💻",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      name: "Business Administration",
      category: "Business",
      description: "Learn management, finance, and entrepreneurship skills",
      avgSalary: "$75,000",
      jobGrowth: "8%",
      popularity: "Very High",
      icon: "📊",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      name: "Psychology",
      category: "Social Sciences",
      description: "Study human behavior and mental processes",
      avgSalary: "$65,000",
      jobGrowth: "14%",
      popularity: "High",
      icon: "🧠",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      name: "Mechanical Engineering",
      category: "Engineering",
      description: "Design and build machines, engines, and mechanical systems",
      avgSalary: "$88,000",
      jobGrowth: "7%",
      popularity: "Medium",
      icon: "⚙️",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 5,
      name: "Nursing",
      category: "Healthcare",
      description: "Provide patient care and support in healthcare settings",
      avgSalary: "$77,000",
      jobGrowth: "45%",
      popularity: "Very High",
      icon: "🏥",
      color: "from-teal-500 to-blue-500",
    },
    {
      id: 6,
      name: "Marketing",
      category: "Business",
      description:
        "Create campaigns and strategies to promote products and services",
      avgSalary: "$70,000",
      jobGrowth: "10%",
      popularity: "High",
      icon: "📢",
      color: "from-pink-500 to-rose-500",
    },
  ];

  const categories = [
    "All",
    "Technology",
    "Business",
    "Healthcare",
    "Engineering",
    "Social Sciences",
    "Arts",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Explore College Majors
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover detailed information about college majors, career
              outcomes, and academic roadmaps.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search majors..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center px-6 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Filter className="w-5 h-5 mr-2 text-gray-600" />
                Filter
              </button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === "All"
                      ? "bg-purple-600 text-white"
                      : "bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Majors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {majors.map((major) => (
              <div
                key={major.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${major.color}`} />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl">{major.icon}</div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {major.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {major.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {major.description}
                  </p>

                  {/* Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <DollarSign className="w-4 h-4 mr-1" />
                        Avg Salary
                      </div>
                      <span className="font-semibold text-gray-900">
                        {major.avgSalary}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        Job Growth
                      </div>
                      <span className="font-semibold text-green-600">
                        {major.jobGrowth}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <Users className="w-4 h-4 mr-1" />
                        Popularity
                      </div>
                      <span className="font-semibold text-gray-900">
                        {major.popularity}
                      </span>
                    </div>
                  </div>

                  <button className="w-full flex items-center justify-center px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                    View Roadmap
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              Load More Majors
            </button>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-semibold mb-4">
              Not Sure Where to Start?
            </h3>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Take our quick assessment to get personalized major
              recommendations based on your interests and goals.
            </p>
            <Link
              href="/assessment"
              className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-medium"
            >
              Take Assessment
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
