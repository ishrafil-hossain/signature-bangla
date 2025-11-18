import TopHeader from "@/components/custom/headers/TopHeader";
import Nav from "@/components/custom/headers/Nav";
import Sidebar from "@/components/custom/headers/Sidebar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div>
        <TopHeader />
        <Nav />
      </div>
      <main className="grid grid-cols-1 lg:grid-cols-12">
        <div className="col-span-2 hidden lg:block">
          <Sidebar />
        </div>
        <div className="lg:col-span-9">{children}</div>
        <div className="col-span-1 hidden lg:block">cart </div>
      </main>
    </div>
  );
}
