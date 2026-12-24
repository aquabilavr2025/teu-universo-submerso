import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { CartProvider } from "@/contexts/CartContext";
import { sheetOptions } from "@/lib/sheetInventory";
import { useQueryClient } from "@tanstack/react-query";
import { isSlowConnection, restoreCatalogCache, persistCatalogCache } from "@/lib/catalogCache";
import { homepageImageOptions } from "@/hooks/useHomepageImages";
import { useEffect } from "react";
import CartDrawer from "@/components/cart/CartDrawer";


const queryClient = new QueryClient();
try {
  restoreCatalogCache(queryClient, localStorage);
  persistCatalogCache(queryClient, localStorage);
} catch {
  // Storage may be disabled.
}

const AppShell = () => {
  const client = useQueryClient();
  useEffect(() => {
    if (isSlowConnection() || !navigator.onLine) return;
    const preload = () => {
      void import("./pages/Index");
      void import("./pages/Peixes");
      void client.prefetchQuery(homepageImageOptions);
      void client.prefetchQuery(sheetOptions("peixes"));
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(preload, 1500);
    return () => window.clearTimeout(id);
  }, [client]);

  return (
    <>
      <CartDrawer />

      <Outlet />

      <ScrollRestoration />
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("./pages/Index")).default }),
      },
      {
        path: "peixes",
        lazy: async () => ({ Component: (await import("./pages/Peixes")).default }),
      },
      {
        path: "plantas",
        lazy: async () => ({ Component: (await import("./pages/Plantas")).default }),
      },
      {
        path: "plantas/:slug",
        lazy: async () => ({ Component: (await import("./pages/PlantaSubcategoria")).default }),
      },
      {
        path: "filtragem",
        lazy: async () => ({ Component: (await import("./pages/Filtragem")).default }),
      },
      {
        path: "jix-sobo",
        lazy: async () => ({ Component: (await import("./pages/JixSobo")).default }),
      },
      {
        path: "alimentacao",
        lazy: async () => ({ Component: (await import("./pages/Alimentacao")).default }),
      },
      {
        path: "condicionadores",
        lazy: async () => ({ Component: (await import("./pages/Condicionadores")).default }),
      },
      {
        path: "fertilizantes",
        lazy: async () => ({ Component: (await import("./pages/Fertilizantes")).default }),
      },
      {
        path: "iluminacao",
        lazy: async () => ({ Component: (await import("./pages/Iluminacao")).default }),
      },
      {
        path: "substratos",
        lazy: async () => ({ Component: (await import("./pages/Substratos")).default }),
      },
      {
        path: "testes-medicamentos",
        lazy: async () => ({ Component: (await import("./pages/TestesMedicamentos")).default }),
      },
      {
        path: "aquarios",
        lazy: async () => ({ Component: (await import("./pages/Aquarios")).default }),
      },
      {
        path: "aquecimento",
        lazy: async () => ({ Component: (await import("./pages/Aquecimento")).default }),
      },
      {
        path: "acessorios",
        lazy: async () => ({ Component: (await import("./pages/Acessorios")).default }),
      },
      {
        path: "co2",
        lazy: async () => ({ Component: (await import("./pages/Co2")).default }),
      },
      {
        path: "alimentacao-congelada",
        lazy: async () => ({ Component: (await import("./pages/AlimentacaoCongelada")).default }),
      },
      {
        path: "troncos-rochas",
        lazy: async () => ({ Component: (await import("./pages/TroncosRochas")).default }),
      },
      {
        path: ":category/:subcategory?/:id/:slug",
        lazy: async () => ({ Component: (await import("./pages/Produto")).default }),
      },
      {
        path: "termos-legais",
        lazy: async () => ({ Component: (await import("./pages/TermosLegais")).default }),
      },
      {
        path: "envios-devolucoes",
        lazy: async () => ({ Component: (await import("./pages/EnviosDevolucoes")).default }),
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import("./pages/NotFound")).default }),
      },
    ],
  },
]);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Sonner />

          <RouterProvider router={router} />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
