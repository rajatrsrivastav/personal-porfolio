import React from 'react'
import CuratedWork from './components/CuratedWork'
import Skills from './components/Skills'
import AboutMe from './components/AboutMe'
import CareerSection from './components/CareerSection'
import OpenSource from './components/OpenSource'
import FinalCta from './components/FinalCta'
import HomeHero from './components/HomeHero'
import Navbar from './components/Navbar'
import OpenSourcePage from './site-pages/OpenSourcePage'
import snapshot from './content/github-snapshot.json'
import BlogSection from './components/BlogSection.tsx'
import usePosts from './hooks/usePosts'
import './components/Portfolio.css'
import './components/GitHubActivity.css'
import AdminPage from './site-pages/AdminPage'
import BlogPage from './site-pages/BlogPage'
import BlogPostPage from './site-pages/BlogPostPage'
import BlogPostSkeleton from './components/BlogSkeleton'

const activity = { pulls: snapshot.pulls, days: snapshot.days, snapshotOn: snapshot.capturedOn }

function LegacyArticle({ slug }) {
  const { posts, loading, error } = usePosts(slug)
  if (loading) return <BlogPostSkeleton />
  if (!posts.length) return <main id="main-content" className="blog-page">{error || 'Post not found.'}</main>
  return <BlogPostPage post={posts[0]} />
}

function LegacyWriting() {
  const { posts } = usePosts()
  return <BlogSection posts={posts} />
}

function App() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const isBlogPage = normalizedPath === '/blog'
  const blogPostMatch = normalizedPath.match(/^\/blog\/([^/]+)$/)

  if (normalizedPath === "/admin") return <AdminPage />

  if (normalizedPath === '/open-source' || normalizedPath === '/contributions') {
    return <><Navbar /><OpenSourcePage activity={activity} /></>
  }

  if (isBlogPage || blogPostMatch) {
    return (
      <>
        {isBlogPage ? <BlogPage /> : <LegacyArticle slug={decodeURIComponent(blogPostMatch[1])} />}
      </>
    )
  }

  return (
    <div>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <AboutMe />
        <CareerSection />
        <CuratedWork />
        <OpenSource activity={activity} />
        <LegacyWriting />
        <Skills />
      </main>
      <FinalCta />
    </div>
  )
}

export default App
