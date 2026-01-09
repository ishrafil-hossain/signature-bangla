import TopHeader from "@/components/headers/top-header";
import Sidebar from "@/components/headers/sidebar";
import Footer from "@/components/footer/footer";
import FloatingCart from "@/components/home/floating-cart";
import Nav from "@/components/headers/nav";
import ShoppingCart from "@/components/cards/shopping-cart";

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

      <div>
        <ShoppingCart />
        <FloatingCart />
      </div>

      <main className="grid grid-cols-1 lg:grid-cols-12">
        <div className="col-span-2 hidden lg:block">
          <Sidebar />
        </div>
        <div className="lg:col-span-10">
          <div className="lg:col-span-9">{children}</div>
          <div className="col-span-1 hidden lg:block"> </div>
          <div className="col-span-10">
            <Footer />
          </div>
        </div>
      </main>
      {/* <div id="footer-sentinel">
        <Footer />
      </div> */}
    </div>
  );
}
