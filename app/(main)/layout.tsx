import TopHeader from "@/components/custom/headers/TopHeader";
import Nav from "@/components/custom/headers/Nav";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div>
        <TopHeader/>
        <Nav />
      </div>
      <main>{children}</main>
      <div>{/* <Footer /> */}</div>
    </div>
  );
}
