import TopNavbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AppLayout({ children }) {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <TopNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
