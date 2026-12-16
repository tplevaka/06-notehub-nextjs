import "modern-normalize";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import TanStackProvider from "../components/TanStackProvider/TanStackProvider";
export const metadata: Metadata = {
  title: "NoteHub",
  description: "Organize your personal notes",
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          <Header />
          {children}
          <div id="modal-root" />
          <Footer />
        </TanStackProvider>
      </body>
    </html>
  );
}
