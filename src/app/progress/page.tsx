import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Target,
  Award,
  TrendingUp,
  BookOpen,
  CheckCircle,
  Clock,
  Star,
} from "lucide-react";
import Link from "next/link";

export default function ProgressPage() {
  const achievements = [
    {
      id: 1,
      title: "First Assessment",
      description: "Completed your first career assessment",
      icon: Target,
      earned: true,
      date: "2 days ago",
    },
    {
      id: 2,
      title: "Major Explorer",
      description: "Explored 5 different college majors",
      icon: BookOpen,
      earned: true,
      date: "1 day ago",
    },
    {
      id: 3,
      title: "Roadmap Viewer",
      description: "Viewed detailed roadmaps for 3 majors",
      icon: TrendingUp,
      earned: false,
      progress: 67,
    },
    {
      id: 4,
      title: "Decision Maker",
      description: "Shortlisted your top 3 favorite majors",
      icon: Star,
      earned: false,
      progress: 0,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Viewed Computer Science roadmap",
      time: "2 hours ago",
      type: "roadmap",
    },
    {
      id: 2,
      action: "Completed Interest Assessment",
      time: "2 days ago",
      type: "assessment",
    },
    {
      id: 3,
      action: "Explored Business Administration",
      time: "3 days ago",
      type: "major",
    },
    {
      id: 4,
      action: "Joined Pathly",
      time: "1 week ago",
      type: "milestone",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Your Progress
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Track your career exploration journey and celebrate your
              achievements along the way.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Progress Overview */}
              <div className="lg:col-span-2 space-y-8">
                {/* Overall Progress */}
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                    Exploration Progress
                  </h2>

                  <div className="flex items-center justify-center mb-8">
                    <div className="relative w-32 h-32">
                      <svg
                        className="w-32 h-32 transform -rotate-90"
                        viewBox="0 0 120 120"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 50}`}
                          strokeDashoffset={`${2 * Math.PI * 50 * (1 - 0.65)}`}
                          className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                          <linearGradient
                            id="gradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#3b82f6" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gray-900">
                            65%
                          </div>
                          <div className="text-sm text-gray-600">Complete</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-purple-50 rounded-xl">
                      <div className="text-2xl font-bold text-purple-600">
                        5
                      </div>
                      <div className="text-sm text-gray-600">
                        Majors Explored
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl">
                      <div className="text-2xl font-bold text-blue-600">2</div>
                      <div className="text-sm text-gray-600">
                        Roadmaps Viewed
                      </div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-xl">
                      <div className="text-2xl font-bold text-green-600">1</div>
                      <div className="text-sm text-gray-600">
                        Assessment Taken
                      </div>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                    Achievements
                  </h2>

                  <div className="grid md:grid-cols-2 gap-4">
                    {achievements.map((achievement) => {
                      const IconComponent = achievement.icon;
                      return (
                        <div
                          key={achievement.id}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            achievement.earned
                              ? "border-green-200 bg-green-50"
                              : "border-gray-200 bg-gray-50"
                          }`}
                        >
                          <div className="flex items-start">
                            <div
                              className={`p-2 rounded-lg mr-3 ${
                                achievement.earned
                                  ? "bg-green-100 text-green-600"
                                  : "bg-gray-100 text-gray-400"
                              }`}
                            >
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <h3
                                className={`font-semibold mb-1 ${
                                  achievement.earned
                                    ? "text-gray-900"
                                    : "text-gray-500"
                                }`}
                              >
                                {achievement.title}
                              </h3>
                              <p
                                className={`text-sm mb-2 ${
                                  achievement.earned
                                    ? "text-gray-600"
                                    : "text-gray-400"
                                }`}
                              >
                                {achievement.description}
                              </p>
                              {achievement.earned ? (
                                <div className="flex items-center text-xs text-green-600">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Earned {achievement.date}
                                </div>
                              ) : (
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                                    style={{
                                      width: `${achievement.progress || 0}%`,
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Recent Activity
                  </h3>

                  <div className="space-y-3">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 font-medium">
                            {activity.action}
                          </p>
                          <p className="text-xs text-gray-500 flex items-center mt-1">
                            <Clock className="w-3 h-3 mr-1" />
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Steps */}
                <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
                  <h3 className="text-lg font-semibold mb-4">
                    Continue Your Journey
                  </h3>
                  <p className="text-purple-100 text-sm mb-4">
                    Keep exploring to unlock more achievements and get closer to
                    finding your perfect major.
                  </p>
                  <div className="space-y-2">
                    <Link
                      href="/majors"
                      className="block w-full px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors text-center text-sm font-medium"
                    >
                      Explore More Majors
                    </Link>
                    <Link
                      href="/assessment"
                      className="block w-full px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors text-center text-sm font-medium"
                    >
                      Retake Assessment
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
