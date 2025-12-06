import { useEffect, useState } from "react";
import CyberpunkTheme from "./themes/CyberpunkTheme";
import AnimatedLoader from "./common/AnimatedLoader";
import type { PortfolioData } from "../types";
import { MOCK_PORTFOLIO_DATA } from "../constants";

interface PortfolioRendererProps {
  username: string;
  theme?: string;
  initialData?: PortfolioData | null;
}

const PortfolioRenderer = ({
  username,
  theme = "cyberpunk",
  initialData,
}: PortfolioRendererProps) => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (initialData) {
      setData(initialData);
      setLoading(false);
    } else {
      // Fallback to mock data if no initialData provided (or implement fetch here)
      setData({
        ...MOCK_PORTFOLIO_DATA,
        username,
        theme,
      });
      setLoading(false);
    }
  }, [username, theme, initialData]);

  if (loading) {
    return <AnimatedLoader />;
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <div className="text-xl">Portfolio not found</div>
      </div>
    );
  }

  // Render Specific Theme Component
  if (theme === "cyberpunk") {
    return <CyberpunkTheme data={data} />;
  }

  // Fallback / Other Themes (Legacy Renderer for now)
  const themeStyles = {
    minimalist: {
      bg: "bg-slate-50",
      text: "text-slate-900",
      primary: "text-slate-800",
      secondary: "text-slate-600",
      card: "bg-white shadow-sm border border-slate-200",
      skill: "bg-slate-200 text-slate-800",
    },
    professional: {
      bg: "bg-white",
      text: "text-gray-900",
      primary: "text-blue-700",
      secondary: "text-gray-600",
      card: "bg-gray-50 border-l-4 border-blue-700 shadow-sm",
      skill: "bg-blue-100 text-blue-800",
    },
  };

  const currentStyle =
    themeStyles[theme as keyof typeof themeStyles] || themeStyles.minimalist;

  return (
    <div
      className={`min-h-screen p-8 transition-colors duration-500 ${currentStyle.bg} ${currentStyle.text}`}
    >
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className={`text-5xl font-bold mb-4 ${currentStyle.primary}`}>
            {data.username}
          </h1>
          <p className={`text-xl max-w-2xl mx-auto ${currentStyle.secondary}`}>
            {data.about}
          </p>
        </header>

        <section className="mb-12">
          <h2
            className={`text-2xl font-bold mb-6 border-b pb-2 ${currentStyle.primary} border-current opacity-50`}
          >
            Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {data.skills?.map((skill, index) => (
              <span
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-transform hover:scale-105 ${currentStyle.skill}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2
            className={`text-2xl font-bold mb-6 border-b pb-2 ${currentStyle.primary} border-current opacity-50`}
          >
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.projects?.map((project, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl transition-all hover:-translate-y-1 ${currentStyle.card}`}
              >
                <h3
                  className={`text-xl font-bold mb-3 ${currentStyle.primary}`}
                >
                  {project.title}
                </h3>
                <p className={currentStyle.secondary}>{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center opacity-30 text-xs mt-20">
          Rendered by ShowCaseMe Portfolio Microfrontend
        </footer>
      </div>
    </div>
  );
};

export default PortfolioRenderer;
