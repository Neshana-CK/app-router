import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <nav>
          <Link href="/">Home</Link> |
          <Link href="/about">About</Link> |
          <Link href="/contact">Contact</Link> |
          <Link href="/info">Info</Link> |
          <Link href="/blog">Blog</Link> |
          <Link href="/blog/1">Blog1</Link>|
          <Link href="/blog/2">Blog2</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
