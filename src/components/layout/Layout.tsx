import { ReactNode, useSyncExternalStore } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const subscribeConnection = (notify: () => void) => {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
};

const Layout = ({ children }: LayoutProps) => {
  const online = useSyncExternalStore(subscribeConnection, () => navigator.onLine);
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {!online && <p role="status" className="bg-muted px-4 py-3 text-center text-sm text-muted-foreground">
          Sem ligação à internet. Os dados guardados podem estar desatualizados.
        </p>}
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
