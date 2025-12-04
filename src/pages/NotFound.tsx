import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Prose } from "@/components/Prose";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <Layout>
      <Prose>
        <div className="text-center py-12">
          <h1 className="text-6xl font-bold mb-4 text-gray-900 dark:text-gray-100">404</h1>
          <p className="text-xl mb-8">Oops! This page doesn't exist.</p>
          <Button asChild className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-950 hover:bg-gray-700 dark:hover:bg-gray-300">
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </Prose>
    </Layout>
  );
};

export default NotFound;
