
"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import NoteCard from '@/components/notes/NoteCard';
import BookmarkCard from '@/components/bookmarks/BookmarkCard';
import Loader from '@/components/common/Loader';

export default function TrashPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState({ notes: [], bookmarks: [] });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) router.push('/auth/login');
  }, [user, authLoading, router]);

  const fetchData = async () => {
    if (!user) return;
    try {
      const token = localStorage.getItem('token');
      const [notesRes, bookmarksRes] = await Promise.all([
        fetch('/api/notes?isDeleted=true', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/bookmarks?isDeleted=true', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);

      const notesData = await notesRes.json();
      const bookmarksData = await bookmarksRes.json();
      setData({
        notes: notesData.data || [],
        bookmarks: bookmarksData.data || []
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleRestore = async (id, type) => {
     try {
        const token = localStorage.getItem('token');
        const endpoint = type === 'note' ? `/api/notes/${id}` : `/api/bookmarks/${id}`;
        
        // We need to implement RESTORE logic in the API PATCH
        // For now, assuming PATCH handles partial updates
        await fetch(endpoint, {
            method: 'PUT', // or PATCH
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ isDeleted: false })
        });
        
        fetchData(); // Refresh
     } catch (e) {
         alert('Failed to restore');
     }
  };

  const handlePermanentDelete = async (id, type) => {
    if(!confirm("Permanently delete? This cannot be undone.")) return;
    try {
        const token = localStorage.getItem('token');
        const endpoint = type === 'note' ? `/api/notes/${id}` : `/api/bookmarks/${id}`;
        await fetch(endpoint, {
            method: 'DELETE', // Real DELETE
            headers: { 'Authorization': `Bearer ${token}` }
        });
        fetchData();
    } catch (e) {
        alert('Failed to delete');
    }
  };

  if (authLoading || loading) return <Loader />;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Trash 🗑️</h1>
      <p className="text-gray-500 mb-8">Items in trash are visible here. Restore them or delete permanently.</p>

      <div className="space-y-12">
        <section>
             <h2 className="text-xl font-semibold mb-4">Deleted Notes</h2>
             {data.notes.length === 0 ? <p className="text-gray-400">Trash is empty.</p> : (
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {data.notes.map(note => (
                         <div key={note._id} className="relative group">
                            <NoteCard note={note} />
                            <div className="absolute inset-0 bg-white/80 dark:bg-black/80 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
                                <button onClick={() => handleRestore(note._id, 'note')} className="px-3 py-1 bg-green-500 text-white rounded text-sm">Restore</button>
                                <button onClick={() => handlePermanentDelete(note._id, 'note')} className="px-3 py-1 bg-red-600 text-white rounded text-sm">Delete Forever</button>
                            </div>
                         </div>
                     ))}
                 </div>
             )}
        </section>

         <section>
             <h2 className="text-xl font-semibold mb-4">Deleted Bookmarks</h2>
              {data.bookmarks.length === 0 ? <p className="text-gray-400">Trash is empty.</p> : (
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {data.bookmarks.map(bk => (
                         <div key={bk._id} className="relative group">
                            <BookmarkCard bookmark={bk} />
                            <div className="absolute inset-0 bg-white/80 dark:bg-black/80 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
                                <button onClick={() => handleRestore(bk._id, 'bookmark')} className="px-3 py-1 bg-green-500 text-white rounded text-sm">Restore</button>
                                <button onClick={() => handlePermanentDelete(bk._id, 'bookmark')} className="px-3 py-1 bg-red-600 text-white rounded text-sm">Delete Forever</button>
                            </div>
                         </div>
                     ))}
                 </div>
             )}
        </section>
      </div>
    </div>
  );
}
