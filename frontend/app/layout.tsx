// app/layout.tsx
import './global.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Task Manager',
  description: 'Simple To-Do / Recurring Task Demo',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
