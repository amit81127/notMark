
import NotesClient from './NotesClient';

export const metadata = {
  title: "Notes",
  description:
    "Create, edit, search, and organize your personal notes using tags and favorites.",
};

export default function NotesPage() {
  return <NotesClient />;
}
