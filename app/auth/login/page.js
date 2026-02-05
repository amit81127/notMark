
import LoginClient from './LoginClient';

export const metadata = {
  title: "Login",
  description: "Login to your NoteMark account to manage your notes and bookmarks.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Login() {
  return <LoginClient />;
}
