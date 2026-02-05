
"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import NoteCard from '@/components/notes/NoteCard';
import NoteForm from '@/components/notes/NoteForm';
import Loader from '@/components/common/Loader';
import SearchBar from '@/components/common/SearchBar';
import useDebounce from '@/hooks/useDebounce';
import Link from 'next/link';

export default function NotesClient() {
  const { user, loading: authLoading } = useAuth();
  const [notes, setNotes] = useState([]);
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

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch('/api/notes', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setNotes(data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const filteredNotes = notes.filter(note => {
    if (!debouncedSearch) return true;
    const lowerSearch = debouncedSearch.toLowerCase();
    return (
      note.title.toLowerCase().includes(lowerSearch) ||
      note.content.toLowerCase().includes(lowerSearch) ||
      note.tags.some(tag => tag.toLowerCase().includes(lowerSearch))
    );
  });

  if (authLoading || (loading && user)) return <Loader />;

  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Notes</h1>
        <div className="flex w-full md:w-auto gap-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search notes or tags..." />
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md whitespace-nowrap h-full flex items-center"
          >
            {showForm ? 'Close Form' : '+ New Note'}
          </button>
        </div>
      </div>

      {showForm && (
        <NoteForm 
          onSuccess={() => {
            fetchNotes();
            setShowForm(false);
          }} 
          onCancel={() => setShowForm(false)}
        />
      )}

      {notes.length === 0 ? (
        <div className="text-center text-gray-500 mt-12">
          <p className="text-xl">No notes yet.</p>
          <p className="text-sm">Create your first note to get started!</p>
        </div>
      ) : filteredNotes.length === 0 ? (
         <div className="text-center text-gray-500 mt-12">
          <p className="text-xl">No notes found.</p>
          <p className="text-sm">Try using different search terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map(note => (
            <NoteCard key={note._id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
