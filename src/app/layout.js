import Navbar from "./Component/navbar";
import Topbar from "./Component/topbar";
import "./globals.css";

export const metadata = {
  title: "DevBangla",
  description: "Learn programming in Bangla like W3Schools",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Topbar */}
        <Topbar />

        {/* Navbar */}
        <Navbar />

        {/* Sidebar + Main Content */}
        <div className="flex">
          <main className="flex-1 bg-white text-black">{children}</main>
        </div>
      </body>
    </html>
  );
}
