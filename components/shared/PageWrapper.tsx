import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

interface PageWrapperProps {
  children: React.ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col pt-16" id="main-content">
        {children}
      </main>
      <Footer />
    </>
  );
}
