import './globals.css';
import type { ReactNode } from 'react';
import ChatWidget from './(marketing)/components/ChatWidget';
import Navbar from './(marketing)/components/Navbar';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <div className="pt-16">{children}</div>
        <ChatWidget />
      </body>
    </html>
  );
}
