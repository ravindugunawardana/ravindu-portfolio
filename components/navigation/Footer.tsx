// import Container from "../layout/Container";

// export default function Footer() {
//   return (
//     <footer className="border-t border-zinc-800">
//       <Container className="py-10 flex items-center justify-between">
//         <p className="text-zinc-500">© 2026 Ravindu Gunawardana</p>

//         <p className="text-zinc-500">Built with Next.js</p>
//       </Container>
//     </footer>
//   );
// }


import Link from "next/link";

const links = [
  {
    label: "Work",
    href: "/work",
  },
  {
    label: "Journey",
    href: "/journey",
  },
  {
    label: "Lab",
    href: "/lab",
  },
  {
    label: "Writing",
    href: "/writing",
  },
  {
    label: "Beyond Code",
    href: "/beyond-code",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <Link
              href="/"
              className="text-lg font-semibold tracking-tight"
            >
              Ravindu Gunawardana
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-600">
              Software engineer building backend systems,
              digital products and practical solutions.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-500 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-zinc-900 pt-6 text-xs text-zinc-700 md:flex-row">
          <p>
            © {new Date().getFullYear()} Ravindu Gunawardana
          </p>

          <p>
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}