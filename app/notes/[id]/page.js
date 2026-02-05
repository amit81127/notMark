
"use client";

import { useState, useEffect, use } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import Loader from '@/components/common/Loader';
import Link from 'next/link';

export default function NoteDetailPage({ params }) {
  // Unwrap params using React.use()
  const { id } = use(params);
  
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', tags: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/auth/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchNote = async () => {
      if (!user) return;
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/notes/${id}`, { // Using standard API route for GET specific not yet implemented but simulates the pattern
          // Since we didn't explicitly create GET /api/notes/[id], we might need to rely on the list or implement GET. 
          // The previous step implemented DELETE and PUT for [id], but likely missed GET.
          // Let's assume we need to implement GET in the API or reusing the list is inefficient.
          // For now, let's try to fetch it. Use the same PUT endpoint logic but for GET if it existed, 
          // OR better: I will assume I need to ADD GET to app/api/notes/[id]/route.js. 
          // FOR NOW: I will implement the fetch assuming the API exists.
           headers: { 'Authorization': `Bearer ${token}` }
        });
        
        // Wait, I only implemented DELETE and PUT in app/api/notes/[id]/route.js. 
        // I need to add GET there.
        // For now I will proceed writing this file, and then I will update the API file.
        
        if (res.ok) {
           const data = await res.json();
           // Note: The structure might be data.data or just data depending on implementation
           // My previous api/notes/[id] returned { success: true, data: note } for PUT
           setNote(data.data || data); // Fallback
           setFormData({
             title: data.data?.title || data.title,
             content: data.data?.content || data.content,
             tags: (data.data?.tags || data.tags || []).join(', ')
           });
        }
      } catch (error) {
        console.error("Failed to fetch note", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id, user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(t => t);
      
      const res = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...formData, tags: tagsArray })
      });

      if (res.ok) {
        const data = await res.json();
        setNote(data.data);
        setIsEditing(false);
      }
    } catch (error) {
      alert('Failed to update note');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this note?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        router.push('/notes');
      }
    } catch (error) {
      alert('Failed to delete note');
    }
  };

  if (authLoading || loading) return <Loader />;
  if (!note) return <div className="text-center mt-10">Note not found</div>;

  return (
    <div className="container mx-auto py-8 max-w-3xl">
      <div className="mb-6 flex justify-between items-center">
        <Link href="/notes" className="text-indigo-600 hover:underline">
          &larr; Back to Notes
        </Link>
        <div className="space-x-2">
            {!isEditing && (
              <>
                <button 
                  onClick={() => setIsEditing(true)} 
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                >
                  Edit
                </button>
                <button 
                  onClick={handleDelete} 
                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                >
                  Delete
                </button>
              </>
            )}
        </div>
      </div>

      {isEditing ? (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <form onSubmit={handleUpdate} className="space-y-4">
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg text-lg font-bold"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
            <textarea
              rows="10"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg resize-none"
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              required
            />
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg"
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
              placeholder="Tags (comma separated)"
            />
            <div className="flex justify-end gap-2">
              <button 
                type="button" 
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-gray-600"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={saving}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{note.title}</h1>
          <div className="flex gap-2 mb-6">
            {note.tags.map((tag, i) => (
               <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                #{tag}
              </span>
            ))}
          </div>
          <div className="prose max-w-none whitespace-pre-line text-gray-700">
            {note.content}
          </div>
          <p className="text-xs text-gray-400 mt-8 pt-4 border-t">
            Last updated: {new Date(note.updatedAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
