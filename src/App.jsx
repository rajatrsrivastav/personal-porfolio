import React from 'react'
import CuratedWork from './components/CuratedWork'
import Skills from './components/Skills'
import AboutMe from './components/AboutMe'
import CareerSection from './components/CareerSection'
import OpenSource from './components/OpenSource'
import FinalCta from './components/FinalCta'
import HomeHero from './components/HomeHero'
import Navbar from './components/Navbar'
import ContributionsPage from './site-pages/ContributionsPage'
import BlogSection from './components/BlogSection.tsx'
import usePosts from './hooks/usePosts'
import './components/Portfolio.css'
import AdminPage from './site-pages/AdminPage'
import BlogPage from './site-pages/BlogPage'
import BlogPostPage from './site-pages/BlogPostPage'

function LegacyWriting() {
  const { posts } = usePosts()
  return <BlogSection posts={posts} />
}

function App() {
  const isContributionsPage = window.location.pathname.replace(/\/+$/, '') === '/contributions'
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const isBlogPage = normalizedPath === '/blog'
  const blogPostMatch = normalizedPath.match(/^\/blog\/([^/]+)$/)

  if (normalizedPath === "/admin") return <AdminPage />

  if (isContributionsPage) {
    return (
      <>
        <ContributionsPage />
      </>
    )
  }

  if (isBlogPage || blogPostMatch) {
    return (
      <>
        {isBlogPage ? <BlogPage /> : <BlogPostPage slug={decodeURIComponent(blogPostMatch[1])} />}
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
        <OpenSource />
        <LegacyWriting />
        <Skills />
      </main>
      <FinalCta />
    </div>
  )
}

export default App
