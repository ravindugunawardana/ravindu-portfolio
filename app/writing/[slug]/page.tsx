import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import Container from "@/components/layout/Container";
import { articles } from "@/data/articles";
import type { ArticleBlock } from "@/data/articles";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <section className="border-b border-zinc-900">
          <Container className="py-24 md:py-32">
            <div className="max-w-4xl">
              <p className="mb-6 text-sm uppercase tracking-[0.25em] text-blue-500">
                {article.category}
              </p>

              <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
                {article.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
                {article.excerpt}
              </p>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-zinc-500">
                <span>{article.date}</span>
                <span>{article.readTime} read</span>
              </div>
            </div>
          </Container>
        </section>

        <article>
          <Container className="py-24">
            <div className="max-w-3xl">
              {article.blocks.map((block, index) => (
                <ArticleBlockRenderer
                  key={`${block.type}-${index}`}
                  block={block}
                />
              ))}

              <div className="mt-24 border-t border-zinc-900 pt-8">
                <Link
                  href="/writing"
                  className="text-sm text-zinc-500 transition hover:text-white"
                >
                  Back to writing
                </Link>
              </div>
            </div>
          </Container>
        </article>
      </main>

      <Footer />
    </>
  );
}

function ArticleBlockRenderer({ block }: { block: ArticleBlock }) {
  if (block.type === "heading") {
    return (
      <h2 className="mt-16 text-2xl font-semibold tracking-tight first:mt-0">
        {block.content}
      </h2>
    );
  }

  if (block.type === "subheading") {
    return (
      <h3 className="mt-10 text-xl font-semibold tracking-tight text-zinc-100">
        {block.content}
      </h3>
    );
  }

  if (block.type === "list") {
    return (
      <ul className="mt-6 space-y-4">
        {block.items.map((item) => (
          <li key={item} className="flex gap-4 leading-8 text-zinc-400">
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "ordered-list") {
    return (
      <ol className="mt-6 list-decimal space-y-4 pl-5 leading-8 text-zinc-400 marker:text-blue-500">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  }

  if (block.type === "code") {
    return (
      <pre className="mt-6 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-5 text-sm leading-7 text-zinc-300">
        <code>{block.content}</code>
      </pre>
    );
  }

  return <p className="mt-6 text-lg leading-9 text-zinc-400">{block.content}</p>;
}
