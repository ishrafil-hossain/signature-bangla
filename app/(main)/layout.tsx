import TopHeader from "@/components/custom/headers/TopHeader";
import Nav from "@/components/custom/headers/Nav";
import Sidebar from "@/components/custom/headers/Sidebar";
import Footer from "@/components/custom/footer/footer";
import FloatingCart from "@/components/custom/home/FloatingCart";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="sticky top-0 h-[133px] z-50">
        <TopHeader />
        <Nav />
      </div>
       <FloatingCart/>
      <main className="grid grid-cols-1 lg:grid-cols-12">
        <div className="col-span-2 hidden lg:block">
          <Sidebar />
        </div>
        <div className="lg:col-span-9">{children}</div>
        <div className="col-span-1 hidden lg:block"> </div>
      </main>
      <div id="footer-sentinel">
        <Footer />
      </div>
    </div>
  );
}
