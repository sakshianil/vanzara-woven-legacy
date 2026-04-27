import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vanzara Studio — Knitwear Atelier · Made with care since 1990" },
      { name: "description", content: "B2B ladies cardigan & knitwear atelier from Ludhiana. 1,000 pieces a month, hand-finished, since 1990." },
      { name: "author", content: "Vanzara Studio" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Vanzara Studio — Knitwear Atelier · Made with care since 1990" },
      { name: "twitter:title", content: "Vanzara Studio — Knitwear Atelier · Made with care since 1990" },
      { property: "og:description", content: "B2B ladies cardigan & knitwear atelier from Ludhiana. 1,000 pieces a month, hand-finished, since 1990." },
      { name: "twitter:description", content: "B2B ladies cardigan & knitwear atelier from Ludhiana. 1,000 pieces a month, hand-finished, since 1990." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/89114136-1bc1-40f9-87ad-78d7ce3ea936/id-preview-ec5ceb94--fa21c13b-9c81-45ab-8d70-be03209c76fa.lovable.app-1777059930688.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/89114136-1bc1-40f9-87ad-78d7ce3ea936/id-preview-ec5ceb94--fa21c13b-9c81-45ab-8d70-be03209c76fa.lovable.app-1777059930688.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
  return <Outlet />;
}
