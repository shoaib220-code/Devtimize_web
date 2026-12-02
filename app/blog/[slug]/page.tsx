import { Metadata } from 'next';
import { ogImage } from '@/lib/og';
import { BlogPostContent } from '@/components/BlogPostContent';
import { JsonLd } from '@/components/JsonLd';
import { blogPosts } from '@/lib/blog-data';
import { articleSchema, canonicalUrl } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The blog post you are looking for does not exist.',
    };
  }

  const title = post.seoTitle ?? post.title;
  const url = canonicalUrl(`/blog/${post.slug}`);

  return {
    title: { absolute: title },
    description: post.metaDescription,
    alternates: { canonical: url },
    robots: post.indexable === false ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description: post.metaDescription,
      url,
      siteName: 'Devtimize',
      locale: 'en_US',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      images: ogImage(post.title, post.category),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.metaDescription,
      images: ogImage(post.title, post.category),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  return (
    <>
      {post && (
        <JsonLd
          data={articleSchema({
            title: post.title,
            description: post.metaDescription,
            path: `/blog/${post.slug}`,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            authorName: post.author,
          })}
        />
      )}
      <BlogPostContent slug={slug} />
    </>
  );
}
