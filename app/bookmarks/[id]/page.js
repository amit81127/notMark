
"use client";

import { useState, useEffect, use } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Loader from '@/components/common/Loader';
import Link from 'next/link';

export default function BookmarkDetailPage({ params }) {
  const { id } = use(params);
  
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [bookmark, setBookmark] = useState(null);
  const [loading, setLoading] = useState(true);
  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/bookmarks/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        router.push('/bookmarks');
      }
    } catch (error) {
      alert('Failed to delete bookmark');
    }
  };

  useEffect(() => {
    const fetchBookmark = async () => {
      // Need to implement GET in api/bookmarks/[id] or handle it via a list filter if lazy.
      // Assuming I'll add GET.
      if (!user) return;
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/bookmarks/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setBookmark(data.data || data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmark();
  }, [id, user]);

  if (authLoading || loading) return <Loader />;
  if (!bookmark) return <div className="text-center mt-10">Bookmark not found</div>;

  return (
    <div className="container mx-auto py-8 max-w-3xl">
       <div className="mb-6 flex justify-between items-center">
        <Link href="/bookmarks" className="text-indigo-600 hover:underline">
          &larr; Back to Bookmarks
        </Link>
        <button 
          onClick={handleDelete} 
          className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
        >
          Delete
        </button>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{bookmark.title}</h1>
        <a 
          href={bookmark.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-indigo-600 hover:underline break-all mb-4 block"
        >
          {bookmark.url}
        </a>
        
        {bookmark.description && (
          <p className="text-gray-700 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
            {bookmark.description}
          </p>
        )}

        <div className="flex gap-2">
            {bookmark.tags.map((tag, i) => (
               <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                #{tag}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
}
