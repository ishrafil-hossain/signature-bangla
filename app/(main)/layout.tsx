import Nav from "@/components/custom/Nav/Nav";
import TopHeader from "@/components/custom/TopHeader";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="mb-3.5">
        <TopHeader/>
        <Nav />
      </div>
      <main>{children}</main>
      <div>{/* <Footer /> */}</div>
    </div>
  );
}
