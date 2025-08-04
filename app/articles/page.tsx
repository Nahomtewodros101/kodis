import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function ArticlesPage() {
  const articles = [
    {
      title: "The Future of Logistics: AI and Automation",
      excerpt:
        "Explore how artificial intelligence and automation are revolutionizing the logistics industry.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      category: "Technology",
    },
    {
      title: "Sustainable Logistics: Green Transportation Solutions",
      excerpt:
        "Learn about eco-friendly transportation methods and their impact on the environment.",
      author: "Mike Chen",
      date: "March 10, 2024",
      category: "Sustainability",
    },
    {
      title: "Supply Chain Optimization in 2024",
      excerpt:
        "Best practices for optimizing your supply chain for maximum efficiency and cost savings.",
      author: "Emily Rodriguez",
      date: "March 5, 2024",
      category: "Strategy",
    },
    {
      title: "International Shipping: Navigating Global Trade",
      excerpt:
        "A comprehensive guide to international shipping regulations and best practices.",
      author: "David Kim",
      date: "February 28, 2024",
      category: "International",
    },
    {
      title: "Last-Mile Delivery Innovations",
      excerpt:
        "Discover the latest innovations in last-mile delivery and their impact on customer satisfaction.",
      author: "Lisa Wang",
      date: "February 20, 2024",
      category: "Innovation",
    },
    {
      title: "Risk Management in Logistics",
      excerpt:
        "Essential strategies for identifying and mitigating risks in your logistics operations.",
      author: "Robert Taylor",
      date: "February 15, 2024",
      category: "Risk Management",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Articles & Insights
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with the latest trends, insights, and best practices
              in logistics and transportation.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <AnimatedSection
              key={index}
              animation="fadeInUp"
              delay={index * 100}
            >
              <article className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-400"></div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                      {article.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-200">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {article.author}
                      </span>
                    </div>
                    <button className="flex items-center space-x-1 text-purple-600 hover:text-purple-700 transition-colors duration-200">
                      <span className="text-sm font-medium">Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fadeInUp" delay={600}>
          <div className="text-center mt-12">
            <button className="bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition-colors duration-200">
              Load More Articles
            </button>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </div>
  );
}
