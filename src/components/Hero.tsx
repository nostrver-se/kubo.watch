import { Button } from "@/components/ui/button";
import { ChevronDown, Github, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  const scrollToContent = () => {
    const content = document.querySelector('main');
    content?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Full-width background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3727509/pexels-photo-3727509.jpeg?auto=compress&cs=tinysrgb&w=1600")',
        }}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900/30 dark:to-gray-950/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg leading-tight">
          Content Wind
        </h1>

        <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
          A lightweight theme to build a Markdown driven website, based on React, TailwindCSS and modern web technologies
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6 h-auto font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            <a
              href="https://github.com/atinux/content-wind"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              <Github className="w-5 h-5 mr-2" />
              View Source
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            className="bg-gray-800 text-white hover:bg-gray-700 border-2 border-white text-lg px-8 py-6 h-auto font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Link to="/about">
              Learn More
            </Link>
          </Button>
        </div>

        {/* Features preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
          <div className="p-4 bg-white/10 dark:bg-gray-900/40 backdrop-blur-md rounded-lg border border-white/20 shadow-xl hover:bg-white/15 dark:hover:bg-gray-900/60 transition-all">
            <div className="text-3xl mb-2">📝</div>
            <h3 className="font-semibold text-white mb-1">Markdown</h3>
            <p className="text-sm text-gray-100">Write content with ease</p>
          </div>
          <div className="p-4 bg-white/10 dark:bg-gray-900/40 backdrop-blur-md rounded-lg border border-white/20 shadow-xl hover:bg-white/15 dark:hover:bg-gray-900/60 transition-all">
            <div className="text-3xl mb-2">🌓</div>
            <h3 className="font-semibold text-white mb-1">Dark Mode</h3>
            <p className="text-sm text-gray-100">Comfortable reading everywhere</p>
          </div>
          <div className="p-4 bg-white/10 dark:bg-gray-900/40 backdrop-blur-md rounded-lg border border-white/20 shadow-xl hover:bg-white/15 dark:hover:bg-gray-900/60 transition-all">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold text-white mb-1">Fast</h3>
            <p className="text-sm text-gray-100">Lightning fast performance</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToContent}
          className="mx-auto flex flex-col items-center text-gray-200 hover:text-white transition-colors animate-bounce mt-8"
          aria-label="Scroll to content"
        >
          <span className="text-sm mb-2 drop-shadow-md">Scroll for more</span>
          <ChevronDown className="w-6 h-6 drop-shadow-md" />
        </button>
      </div>

      {/* Floating accent elements - enhanced visibility */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-2xl opacity-20 animate-pulse" />
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-2xl opacity-20 animate-pulse" />
    </section>
  );
};