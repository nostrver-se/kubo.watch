import { Layout } from "@/components/Layout";
import { Prose } from "@/components/Prose";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const Kubo = () => {
  return (
    <Layout>
      <Prose>
        <h1>Kubo</h1>
        <p>
          The Fisher-Price of Smartphone Apps. <strong>Safe Content for Kids</strong> with 
          revolutionary Web of Trust technology.
        </p>

        <h2>Our Mission</h2>
        <p>
          Give your children safe access to digital content with Kubo's revolutionary Web of Trust 
          technology. Parent-controlled content filtering that adapts to your family's values and 
          community connections.
        </p>

        <p>
          Kubo is initiated by the Web of Trust foundation and represents a new approach to 
          parental control—one where parents have full agency over what their children can access 
          online.
        </p>

        <h2>Why Kubo?</h2>
        <p>
          Traditional YouTube and streaming platforms use algorithmic recommendations that can expose 
          children to inappropriate content. Kubo flips the script by putting control back in the 
          hands of parents and trusted communities.
        </p>

        <h2>Key Features</h2>
        <ul>
          <li>
            <strong>Web of Trust Technology</strong> - Leverage your community's collective wisdom 
            to curate safe content
          </li>
          <li>
            <strong>Parent-Controlled Filtering</strong> - Define what's appropriate for your family 
            based on your values
          </li>
          <li>
            <strong>Family-First Design</strong> - Built with families in mind, not algorithms
          </li>
          <li>
            <strong>Community-Driven Curation</strong> - Connect with other parents who share your 
            values
          </li>
          <li>
            <strong>Full Agency</strong> - Complete transparency and control over your children's 
            digital experience
          </li>
        </ul>

        <h2>The Problem We Solve</h2>
        <p>
          YouTube Kids and similar platforms use algorithmic recommendations that can still expose 
          children to problematic content. Parents don't have true control—they're left hoping the 
          algorithm makes good choices.
        </p>

        <p>
          Kubo changes that. We believe parents should have full agency in deciding what content 
          is appropriate for their children. Using Web of Trust technology, you can:
        </p>

        <ul>
          <li>Create custom content libraries tailored to your family</li>
          <li>Connect with trusted parents in your community</li>
          <li>Share recommendations and warnings in real-time</li>
          <li>Build a truly safe digital environment</li>
        </ul>

        <h2>How It Works</h2>
        <p>
          Kubo uses decentralized Web of Trust technology to create a network of trusted content 
          curators. Parents can:
        </p>

        <ol>
          <li>
            <strong>Set Up Your Preferences</strong> - Define age-appropriate content guidelines 
            based on your family's values
          </li>
          <li>
            <strong>Connect With Your Community</strong> - Link with other parents you trust to 
            access their curated recommendations
          </li>
          <li>
            <strong>Curate Content</strong> - Build libraries of safe, engaging content for your 
            children
          </li>
          <li>
            <strong>Monitor & Adapt</strong> - Track what your kids watch and adjust preferences as 
            they grow
          </li>
        </ol>

        <h2>Built on Web of Trust</h2>
        <p>
          Kubo is powered by Web of Trust technology, a revolutionary approach to trust and 
          recommendation systems. Instead of relying on centralized algorithms, the Web of Trust 
          enables decentralized, community-driven curation.
        </p>

        <p>
          This means:
        </p>

        <ul>
          <li>No single company controls what's appropriate</li>
          <li>Communities define their own standards</li>
          <li>Trust relationships are transparent and verifiable</li>
          <li>Parents retain complete control and privacy</li>
        </ul>

        <h2>For Parents</h2>
        <p>
          If you're a parent concerned about your children's digital safety, Kubo gives you the 
          tools you need to:
        </p>

        <ul>
          <li>Filter content based on your family's values</li>
          <li>Connect with other trusted parents</li>
          <li>Make informed decisions about what your kids watch</li>
          <li>Maintain your family's privacy and autonomy</li>
        </ul>

        <h2>For Communities</h2>
        <p>
          Schools, religious organizations, and community groups can use Kubo to:
        </p>

        <ul>
          <li>Create shared content libraries aligned with community values</li>
          <li>Build trust networks with other communities</li>
          <li>Collectively define age-appropriate content standards</li>
          <li>Foster healthy digital environments</li>
        </ul>

        <h2>Open & Transparent</h2>
        <p>
          Kubo is built on open standards and transparent technology. We believe in:
        </p>

        <ul>
          <li>Open-source implementations</li>
          <li>Decentralized infrastructure</li>
          <li>User privacy and data ownership</li>
          <li>Community governance</li>
        </ul>

        <div className="not-prose mt-8 flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <a
              href="https://kubo.watch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              Visit Kubo.watch
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            className="border-2"
          >
            <a
              href="https://github.com/nostrver-se/kubo.watch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              View on GitHub
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>

        <h2>Learn More</h2>
        <p>
          To learn more about Kubo, Web of Trust technology, and how we're revolutionizing digital 
          safety for children, visit{" "}
          <a href="https://kubo.watch" target="_blank" rel="noopener noreferrer">
            kubo.watch
          </a>
          .
        </p>

        <p>
          Kubo is initiated and supported by the Web of Trust foundation, a non-profit organization 
          dedicated to building trustworthy, decentralized technologies that put users in control.
        </p>
      </Prose>
    </Layout>
  );
};

export default Kubo;
