import { Header } from "@/components/header";
import { ProjectList } from "@/components/project-list";
import { SocialList } from "@/components/social-list";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-112.5 space-y-8">
        <Header />
        <ProjectList />
        <SocialList />
      </div>
    </main>
  );
}
