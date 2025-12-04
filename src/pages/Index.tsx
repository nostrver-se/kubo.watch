import { Layout } from "@/components/Layout";
import { Prose } from "@/components/Prose";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/Hero";
import { ExternalLink } from "lucide-react";

const Index = () => {
  return (
    <>
      <Hero />
      <Layout>
        <Prose>
        <h1>Content Wind</h1>
        <p>
          A lightweight theme to build a Markdown driven website, based on{" "}
          <a href="https://content.nuxt.com" target="_blank" rel="noopener noreferrer">
            Nuxt Content
          </a>
          ,{" "}
          <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer">
            TailwindCSS
          </a>{" "}
          and{" "}
          <a href="https://iconify.design" target="_blank" rel="noopener noreferrer">
            Iconify
          </a>{" "}
          ✨
        </p>

        <h2 id="features">Features</h2>
        <ul>
          <li>Write pages in Markdown</li>
          <li>Use layouts in Markdown pages</li>
          <li>Enjoy meta tag generation</li>
          <li>Generated navigation from pages</li>
          <li>Leverage TailwindCSS Typography</li>
          <li>Switch between light &amp; dark mode</li>
          <li>Access 100,000 icons from 100+ icon sets</li>
          <li>Highlight code blocks with Shiki</li>
          <li>Create Vue components and use them in Markdown</li>
          <li>Deploy on any Node or Static hosting: GH Pages, Vercel, Netlify, Heroku, etc.</li>
          <li>Live edit on Nuxt Studio</li>
        </ul>

        <h2 id="setup">Setup</h2>
        <div className="not-prose mb-4">
          <Button
            asChild
            className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-950 hover:bg-gray-700 dark:hover:bg-gray-300"
          >
            <a
              href="https://stackblitz.com/github/Atinux/content-wind"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Play online on Stackblitz
            </a>
          </Button>
        </div>
        <p>Open a terminal and run the following command:</p>
        <pre>
          <code>npx nuxi init -t github:atinux/content-wind my-website</code>
        </pre>
        <p>Follow the instructions in the terminal and you are ready to go 🚀</p>

        <h2 id="usage">
          <a href="#usage" className="group">
            Usage
          </a>
        </h2>
        <p>
          This template has some built-in features to make it as easy as possible to create a
          content-driven website.
        </p>

        <h3 id="pages">Pages</h3>
        <p>
          Create your Markdown pages in the <code>content/</code> directory:
        </p>
        <pre>
          <code>{`# My title

This first paragraph will be treated as the page meta description.`}</code>
        </pre>
        <p>You can overwrite meta tags by using front-matter:</p>
        <pre>
          <code>{`---
title: 'Custom title'
description: 'Custom meta description'
image: 'Custom image injected as \`og:image\`'
---

# My title

This first paragraph will be treated as the page meta description.`}</code>
        </pre>

        <h3 id="navigation">Navigation</h3>
        <p>
          The navigation is generated from your pages, you can take a look at the{" "}
          <code>app.config.ts</code> to see all available options.
        </p>

        <h3 id="icons">Icons</h3>
        <p>
          Use any icon from{" "}
          <a href="https://icones.js.org" target="_blank" rel="noopener noreferrer">
            icones.js.org
          </a>{" "}
          with the <code>&lt;Icon&gt;</code> component:
        </p>
        <pre>
          <code>{`<Icon name="ph:sun-duotone" />`}</code>
        </pre>

        <h2 id="about">About</h2>
        <p>
          This is a React-inspired version of Content Wind, showcasing the beautiful typography and
          clean design that makes content the star of your website. The minimal interface with
          carefully crafted spacing and typography creates an enjoyable reading experience.
        </p>
      </Prose>
      </Layout>
    </>
  );
};

export default Index;
