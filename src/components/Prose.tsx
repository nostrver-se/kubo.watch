import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ProseProps {
  children: ReactNode;
  className?: string;
}

export const Prose = ({ children, className }: ProseProps) => {
  return (
    <div
      className={cn(
        "prose prose-gray dark:prose-invert max-w-none",
        "prose-headings:font-bold prose-headings:tracking-tight",
        "prose-h1:text-4xl prose-h1:mb-6",
        "prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4",
        "prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3",
        "prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-7",
        "prose-a:text-gray-900 dark:prose-a:text-gray-100 prose-a:no-underline hover:prose-a:underline",
        "prose-strong:text-gray-900 dark:prose-strong:text-gray-100 prose-strong:font-semibold",
        "prose-code:text-gray-900 dark:prose-code:text-gray-100 prose-code:bg-gray-100 dark:prose-code:bg-gray-900 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none",
        "prose-pre:bg-gray-100 dark:prose-pre:bg-gray-900 prose-pre:text-gray-800 dark:prose-pre:text-gray-200 prose-pre:rounded-lg prose-pre:shadow-sm",
        "prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2",
        "prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-2",
        "prose-li:text-gray-600 dark:prose-li:text-gray-300",
        "prose-blockquote:border-l-4 prose-blockquote:border-gray-300 dark:prose-blockquote:border-gray-600 prose-blockquote:pl-4 prose-blockquote:italic",
        className
      )}
    >
      {children}
    </div>
  );
};
