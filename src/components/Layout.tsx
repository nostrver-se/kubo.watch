import { ReactNode } from "react";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 sm:pt-6 sm:pb-10">
      <Header />
      <main className="px-4 py-10 m-auto sm:px-8 sm:rounded-lg max-w-2xl sm:shadow bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700 transition-all duration-200">
        {children}
      </main>
      <footer className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm transition-colors duration-200">
        <p>
          Vibed with{" "}
          <a
            href="https://shakespeare.diy"
            className="hover:text-gray-700 dark:hover:text-gray-300 underline transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Shakespeare
          </a>
        </p>
      </footer>
    </div>
  );
};
