
"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import BookmarkCard from '@/components/bookmarks/BookmarkCard';
import BookmarkForm from '@/components/bookmarks/BookmarkForm';
import Loader from '@/components/common/Loader';
import SearchBar from '@/components/common/SearchBar';
import useDebounce from '@/hooks/useDebounce';
import Link from 'next/link';

export default function BookmarksClient() {
  const { user, loading: authLoading } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  const fetchBookmarks = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch('/api/bookmarks', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setBookmarks(data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchBookmarks();
    }
  }, [user]);

  const filteredBookmarks = bookmarks.filter(bookmark => {
    if (!debouncedSearch) return true;
    const lowerSearch = debouncedSearch.toLowerCase();
    return (
      bookmark.title.toLowerCase().includes(lowerSearch) ||
      (bookmark.description && bookmark.description.toLowerCase().includes(lowerSearch)) ||
      bookmark.url.toLowerCase().includes(lowerSearch) ||
      bookmark.tags.some(tag => tag.toLowerCase().includes(lowerSearch))
    );
  });

  if (authLoading || (loading && user)) return <Loader />;

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Bookmarks</h1>
        <div className="flex w-full md:w-auto gap-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search bookmarks..." />
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md whitespace-nowrap h-full flex items-center"
          >
            {showForm ? 'Close Form' : '+ New Bookmark'}
          </button>
        </div>
      </div>

      {showForm && (
        <BookmarkForm 
          onSuccess={() => {
            fetchBookmarks();
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {bookmarks.length === 0 ? (
        <div className="text-center text-gray-500 mt-12">
          <p className="text-xl">No bookmarks yet.</p>
          <p className="text-sm">Save your first bookmark to get started!</p>
        </div>
      ) : filteredBookmarks.length === 0 ? (
         <div className="text-center text-gray-500 mt-12">
          <p className="text-xl">No bookmarks found.</p>
          <p className="text-sm">Try using different search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookmarks.map(bookmark => (
             <Link key={bookmark._id} href={`/bookmarks/${bookmark._id}`} className="block h-full"> 
               <BookmarkCard bookmark={bookmark} />
             </Link>
          ))}
        </div>
      )}
    </div>
  );
}
