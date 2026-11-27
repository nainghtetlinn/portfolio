import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { siteConfig } from "@/config/site";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Navbar githubUrl={siteConfig.github} />
      {children}
      <Footer />
    </>
  );
};

export default Layout;
