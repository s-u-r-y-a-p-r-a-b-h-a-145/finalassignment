// No 'use client' here; this is a server component
export const metadata = {
  title: 'Task Sharing App',
  description: 'A simple local-only task manager',
};

import './globals.css';
import styles from './page.module.css';
import Link from 'next/link';

import LayoutClient from './LayoutClient';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
