// WordPress API client for Astro
// src/lib/wordpress.ts

const WP_URL = import.meta.env.PUBLIC_WP_URL || 'https://cms.example.com';

export interface WPPost {
    id: number;
    slug: string;
    title: { rendered: string };
    excerpt: { rendered: string };
    content: { rendered: string };
    date: string;
    modified: string;
    _embedded?: {
        'wp:featuredmedia'?: Array<{
            source_url: string;
            alt_text: string;
        }>;
        'wp:term'?: Array<Array<{
            id: number;
            name: string;
            slug: string;
        }>>;
    };
}

export interface WPPage {
    id: number;
    slug: string;
    title: { rendered: string };
    content: { rendered: string };
}

/**
 * Fetch multiple posts
 */
export async function getPosts(count = 10): Promise<WPPost[]> {
    const res = await fetch(
        `${WP_URL}/wp-json/wp/v2/posts?per_page=${count}&_embed`
    );

    if (!res.ok) {
        console.error('Failed to fetch posts:', res.status);
        return [];
    }

    return res.json();
}

/**
 * Fetch single post by slug
 */
export async function getPost(slug: string): Promise<WPPost | null> {
    const res = await fetch(
        `${WP_URL}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed`
    );

    if (!res.ok) {
        console.error('Failed to fetch post:', res.status);
        return null;
    }

    const posts = await res.json();
    return posts[0] || null;
}

/**
 * Fetch all post slugs for static generation
 */
export async function getAllPostSlugs(): Promise<string[]> {
    const posts = await getPosts(100);
    return posts.map(post => post.slug);
}

/**
 * Fetch pages
 */
export async function getPages(): Promise<WPPage[]> {
    const res = await fetch(`${WP_URL}/wp-json/wp/v2/pages?_embed`);

    if (!res.ok) {
        console.error('Failed to fetch pages:', res.status);
        return [];
    }

    return res.json();
}

/**
 * Get featured image URL from post
 */
export function getFeaturedImage(post: WPPost): string | null {
    return post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
}

/**
 * Get categories from post
 */
export function getCategories(post: WPPost): Array<{ name: string; slug: string }> {
    const terms = post._embedded?.['wp:term']?.[0] || [];
    return terms.map(t => ({ name: t.name, slug: t.slug }));
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
