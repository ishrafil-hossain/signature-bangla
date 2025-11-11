import TopHeader from "@/components/custom/TopHeader";
import Nav from "@/components/custom/Nav/Nav";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="mb-3.5">
        {/* <Nav /> */}
        <TopHeader/>
      </div>
      <main>{children}</main>
      <div>{/* <Footer /> */}</div>
    </div>
  );
}
