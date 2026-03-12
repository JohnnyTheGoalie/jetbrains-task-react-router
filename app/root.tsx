import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import Header from "./legacy/ktl-component/header/index.jsx";
import Footer from "./legacy/ktl-component/footer/index.jsx";
import "./legacy/css/styles-v2.scss";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "dns-prefetch", href: "//fonts.googleapis.com" },
  {
    rel: "dns-prefetch",
    href: "//fonts.gstatic.com",
  },
  {
    rel: "dns-prefetch",
    href: "//resources.jetbrains.com",
  },
  { rel: "icon", type: "image/svg+xml", href: "/assets/images/favicon.svg" },
  { rel: "alternate icon", href: "/assets/images/favicon.ico" },
  { rel: "apple-touch-icon", href: "/assets/images/apple-touch-icon.png" },
  {
    rel: "apple-touch-icon",
    sizes: "72x72",
    href: "/assets/images/apple-touch-icon-72x72.png",
  },
  {
    rel: "apple-touch-icon",
    sizes: "114x114",
    href: "/assets/images/apple-touch-icon-114x114.png",
  },
  {
    rel: "apple-touch-icon",
    sizes: "144x144",
    href: "/assets/images/apple-touch-icon-144x144.png",
  },
  {
    rel: "preload",
    href: "/assets/fonts/JetBrainsMono/JetBrainsMono-Regular.woff2",
    as: "font",
    type: "font/woff2",
  },
  {
    rel: "preload",
    href: "/assets/fonts/JetBrainsMono/JetBrainsMono-Bold.woff2",
    as: "font",
    type: "font/woff2",
  },
  {
    rel: "preload",
    href: "/assets/fonts/JetBrainsMono/JetBrainsMono-Italic.woff2",
    as: "font",
    type: "font/woff2",
  },
];

const headerProps = {
  productWebUrl: "https://github.com/JetBrains/kotlin/releases/tag/v1.6.20",
  hasSearch: false,
  dropdownTheme: "dark",
  onSearchClick: () => {},
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="page__index-new page_restyled_v2">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge,chrome=1" />
        <Meta />
        <Links />
      </head>
      <body className="page_js_yes">
        <div className="global-layout">
          <Header {...headerProps} />
          {children}
          <Footer />
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="route-error">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
