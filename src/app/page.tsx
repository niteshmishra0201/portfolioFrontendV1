import dynamic from "next/dynamic";

const HeroSection = dynamic(() => import("@/components/hero/HeroSection").then((m) => m.HeroSection), {
  ssr: false
});
const DeveloperStory = dynamic(
  () => import("@/components/developer-story/DeveloperStory").then((m) => m.DeveloperStory),
  { ssr: false }
);
const TechStack = dynamic(
  () => import("@/components/tech-stack/TechStack").then((m) => m.TechStack),
  { ssr: false }
);
const ProjectsSection = dynamic(
  () => import("@/components/projects/ProjectsSection").then((m) => m.ProjectsSection),
  { ssr: false }
);
const ArchitectureSection = dynamic(
  () => import("@/components/architecture/ArchitectureSection").then((m) => m.ArchitectureSection),
  { ssr: false }
);
const AISection = dynamic(
  () => import("@/components/ai-section/AISection").then((m) => m.AISection),
  { ssr: false }
);
const DSASection = dynamic(
  () => import("@/components/dsa-section/DSASection").then((m) => m.DSASection),
  { ssr: false }
);
const LeadershipSection = dynamic(
  () => import("@/components/leadership/LeadershipSection").then((m) => m.LeadershipSection),
  { ssr: false }
);
const BlogSection = dynamic(
  () => import("@/components/blog/BlogSection").then((m) => m.BlogSection),
  { ssr: false }
);
const ContactSection = dynamic(
  () => import("@/components/contact/ContactSection").then((m) => m.ContactSection),
  { ssr: false }
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DeveloperStory />
      <TechStack />
      <ProjectsSection />
      <ArchitectureSection />
      <AISection />
      <DSASection />
      <LeadershipSection />
      <BlogSection />
      <ContactSection />
    </>
  );
}

