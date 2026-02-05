
"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import NoteCard from '@/components/notes/NoteCard';
import BookmarkCard from '@/components/bookmarks/BookmarkCard';
import Loader from '@/components/common/Loader';

export default function FavoritesPage() {
  const { user, loading: authLoading } = useAuth();
  const [notes, setNotes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) router.push('/auth/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        const token = localStorage.getItem('token');
        const [notesRes, bookmarksRes] = await Promise.all([
          fetch('/api/notes?isFavorite=true', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('/api/bookmarks?isFavorite=true', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);

        const notesData = await notesRes.json();
        const bookmarksData = await bookmarksRes.json();

        if (notesData.success) setNotes(notesData.data);
        if (bookmarksData.success) setBookmarks(bookmarksData.data);

      } catch (error) {
        console.error("Failed to fetch favorites", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (authLoading || loading) return <Loader />;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Favorites ⭐</h1>

      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Favorite Notes</h2>
        {notes.length === 0 ? (
          <p className="text-gray-500">No favorite notes yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map(note => <NoteCard key={note._id} note={note} />)}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Favorite Bookmarks</h2>
        {bookmarks.length === 0 ? (
          <p className="text-gray-500">No favorite bookmarks yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarks.map(bookmark => <BookmarkCard key={bookmark._id} bookmark={bookmark} />)}
          </div>
        )}
      </div>
    </div>
  );
}
