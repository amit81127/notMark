
import BookmarksClient from './BookmarksClient';

export const metadata = {
  title: "Bookmarks",
  description:
    "Save and manage your important links with auto-fetched titles and metadata.",
};

export default function BookmarksPage() {
  return <BookmarksClient />;
}
