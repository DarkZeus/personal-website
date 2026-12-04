import { computed, type ComputedRef } from 'vue'

import type { BlogPostSummary } from '~/data/portfolio'

export async function useBlogPosts(key = 'blog-posts'): Promise<ComputedRef<BlogPostSummary[]>> {
  const { data } = await useAsyncData(key, () => {
    return queryCollection('blog')
      .select('path', 'title', 'description', 'date', 'category')
      .order('date', 'DESC')
      .all()
  })

  return computed<BlogPostSummary[]>(() => {
    return (data.value ?? []).map((post) => ({
      path: post.path,
      title: post.title,
      description: post.description,
      date: post.date,
      category: post.category,
    }))
  })
}
