import TopHeader from "@/components/custom/headers/TopHeader";
import Nav from "@/components/custom/headers/Nav";
import SideNav from "@/components/custom/headers/SideNav";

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
      <main className="grid grid-cols-[1.5fr_9.5fr_1fr]">
        <SideNav />
        <div>{children}</div>
        <div>cart </div>
      </main>
    </div>
  );
}
