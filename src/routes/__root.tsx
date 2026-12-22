import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "../styles.css";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="title-xl text-foreground">404</h1>
        <h2 className="mt-4 text-3xl text-foreground">Pagina nu există</h2>
        <p className="mt-3 text-muted-foreground">
          Adresa e greșită sau pagina a fost mutată.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-[0.9375rem] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Înapoi la prima pagină
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-4xl text-foreground">Pagina nu s-a încărcat</h1>
        <p className="mt-3 text-muted-foreground">
          A apărut o problemă la noi. Încearcă din nou sau întoarce-te la prima pagină.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-[0.9375rem] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Încearcă din nou
          </button>
          <a
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-input bg-background px-6 text-[0.9375rem] font-medium text-foreground transition-colors hover:bg-accent"
          >
            Prima pagină
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#f3f0ea" },
      { title: "Metallic Group — garduri și acoperișuri metalice" },
      {
        name: "description",
        content:
          "Producător român de garduri metalice. Țiglă metalică și tablă click de la toți producătorii. Consultanță gratuită și livrare în toată țara.",
      },
      { name: "author", content: "Metallic Group" },
      { property: "og:site_name", content: "Metallic Group" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Metallic Group — garduri și acoperișuri metalice" },
      { name: "twitter:title", content: "Metallic Group — garduri și acoperișuri metalice" },
      { property: "og:description", content: "Producător român de garduri metalice. Țiglă metalică și tablă click de la toți producătorii. Consultanță gratuită și livrare în toată țara." },
      { name: "twitter:description", content: "Producător român de garduri metalice. Țiglă metalică și tablă click de la toți producătorii. Consultanță gratuită și livrare în toată țara." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/191d9569-b7c5-4936-8375-2c74d7e264d5/id-preview-c1fdf252--70211a83-ddde-4c96-a677-ad391d4db3ed.lovable.app-1785676294055.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/191d9569-b7c5-4936-8375-2c74d7e264d5/id-preview-c1fdf252--70211a83-ddde-4c96-a677-ad391d4db3ed.lovable.app-1785676294055.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        // In dev the sandbox server doesn't serve /src/*, so use the dev CSS endpoint.
        href: import.meta.env.DEV ? "/@tanstack-start/styles.css?routes=__root__" : appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ro">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
