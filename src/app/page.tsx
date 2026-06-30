import GeneratorPage from "@/components/GeneratorPage";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <GeneratorPage />
      </main>
      <Footer />
    </>
  );
}
