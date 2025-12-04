import { Layout } from "@/components/Layout";
import { Prose } from "@/components/Prose";

const About = () => {
  return (
    <Layout>
      <Prose>
        <h1>About</h1>
        <p>
          This is a React-inspired recreation of{" "}
          <a href="https://content-wind.nuxt.space" target="_blank" rel="noopener noreferrer">
            Content Wind
          </a>
          , a beautiful and minimal theme for content-driven websites.
        </p>

        <h2>Design Philosophy</h2>
        <p>
          Content Wind focuses on making your content shine. With carefully crafted typography,
          generous spacing, and a clean interface, readers can focus on what matters most—your
          words.
        </p>

        <h2>Features</h2>
        <ul>
          <li>
            <strong>Beautiful Typography</strong> - Leveraging Tailwind Typography for prose that's
            a joy to read
          </li>
          <li>
            <strong>Dark Mode</strong> - Seamless switching between light and dark themes with
            persistent preferences
          </li>
          <li>
            <strong>Responsive Design</strong> - Looks great on all devices, from phones to
            desktops
          </li>
          <li>
            <strong>Fast &amp; Lightweight</strong> - Built with React and optimized for
            performance
          </li>
          <li>
            <strong>Accessible</strong> - Following best practices for web accessibility
          </li>
        </ul>

        <h2>Technology</h2>
        <p>This site is built with modern web technologies:</p>
        <ul>
          <li>React 18 with TypeScript</li>
          <li>TailwindCSS for styling</li>
          <li>Vite for lightning-fast builds</li>
          <li>shadcn/ui component library</li>
        </ul>

        <h2>Get Started</h2>
        <p>
          Want to create your own Content Wind-inspired site? Check out the{" "}
          <a href="https://github.com/atinux/content-wind" target="_blank" rel="noopener noreferrer">
            original repository
          </a>{" "}
          or use this React version as a starting point for your next project.
        </p>

        <blockquote>
          "The best design is the one you don't notice, because you're too busy enjoying the
          content."
        </blockquote>
      </Prose>
    </Layout>
  );
};

export default About;
