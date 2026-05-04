import React from 'react';
import Link from 'next/link';

// Dummy content generator for the demo
const getDummyPost = (slug: string) => {
  return {
    slug,
    title: slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    category: 'Adventure & Travel',
    date: 'April 20, 2026',
    readTime: '5 min read',
    author: {
      name: 'Alex Wanderer',
      avatar: 'https://ui-avatars.com/api/?name=Alex+Wanderer&background=6366f1&color=fff'
    },
    imageUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1600&auto=format&fit=crop',
    content: `
      <p class="lead">Traveling changes you. As you move through this life and this world you change things slightly, you leave marks behind, however small. And in return, life—and travel—leaves marks on you.</p>
      
      <h2>The Beginning of the Journey</h2>
      <p>There is nothing quite like the feeling of stepping off a plane into a completely new environment. The air smells different, the light falls at an unfamiliar angle, and suddenly, every sense is heightened. Our journey started in the early hours of the morning, just as the sun was beginning to peek over the horizon.</p>
      
      <blockquote>
        "The world is a book and those who do not travel read only one page." - St. Augustine
      </blockquote>
      
      <h2>Discovering Hidden Gems</h2>
      <p>We spent our days wandering aimlessly through cobblestone streets, intentionally getting lost. This is often the best way to discover the true heart of a place. We stumbled upon tiny cafes that served the most incredible local dishes, and met people whose stories we will carry with us forever.</p>
      
      <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop" alt="Scenic mountain view" class="rounded-2xl my-8 w-full object-cover h-[400px]" />
      
      <h2>The Local Cuisine</h2>
      <p>One cannot truly experience a new culture without diving headfirst into its food. From street food vendors selling spicy delicacies to family-run restaurants offering secret recipes passed down through generations, every meal was an adventure in itself.</p>
      
      <ul>
        <li><strong>Spicy Noodles:</strong> A revelation of flavor that left us craving more.</li>
        <li><strong>Fresh Seafood:</strong> Caught that very morning and grilled to perfection.</li>
        <li><strong>Sweet Treats:</strong> Delicate pastries that perfectly balanced the strong, local coffee.</li>
      </ul>
      
      <h2>Looking Back</h2>
      <p>As our trip came to an end, we realized that the souvenirs we were bringing back weren't physical items, but rather a collection of moments, feelings, and a broader perspective on the world. Travel doesn't just show you new places; it shows you new ways of seeing.</p>
    `
  };
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getDummyPost(params.slug);

  return (
    <article className="min-h-screen bg-white dark:bg-gray-950 font-sans pb-20">
      
      {/* Hero Section */}
      <div className="relative w-full h-[50vh] md:h-[70vh] min-h-[400px]">
        <img 
          src={post.imageUrl} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/90"></div>
        
        <div className="absolute bottom-0 left-0 w-full px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center text-indigo-300 hover:text-white transition-colors mb-6 text-sm font-medium">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Back to Blog
            </Link>
            
            <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full mb-4">
              {post.category}
            </span>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center text-gray-300">
              <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full mr-4 border-2 border-indigo-500" />
              <div>
                <p className="text-white font-medium">{post.author.name}</p>
                <div className="flex items-center text-sm">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div 
          className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed
                     [&>p]:mb-6 [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:text-gray-900 [&>h2]:dark:text-white [&>h2]:mt-12 [&>h2]:mb-6
                     [&>blockquote]:border-l-4 [&>blockquote]:border-indigo-500 [&>blockquote]:bg-indigo-50 [&>blockquote]:dark:bg-indigo-900/20 [&>blockquote]:p-6 [&>blockquote]:rounded-r-xl [&>blockquote]:italic [&>blockquote]:my-8 [&>blockquote]:text-indigo-900 [&>blockquote]:dark:text-indigo-200
                     [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-8 [&>ul>li]:mb-2 [&>ul>li>strong]:text-gray-900 [&>ul>li>strong]:dark:text-white
                     [&>.lead]:text-2xl [&>.lead]:font-light [&>.lead]:text-gray-600 [&>.lead]:dark:text-gray-400 [&>.lead]:mb-10"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        
        {/* Share & Tags (Footer of post) */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex space-x-2">
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium">Travel</span>
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium">Adventure</span>
            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium">Photography</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-500 font-medium">Share:</span>
            <button className="text-gray-400 hover:text-indigo-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>
            </button>
            <button className="text-gray-400 hover:text-indigo-400 transition-colors">
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
