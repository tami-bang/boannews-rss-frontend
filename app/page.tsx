// page.tsx
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { NewsList } from "@/components/news-list";

/**
 * 홈 페이지
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <NewsList />
      </main>
      <Footer />
    </div>
  );
}
