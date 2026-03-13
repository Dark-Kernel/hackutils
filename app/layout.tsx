import './globals.css';

export const metadata = {
  title: 'CTF Utils',
  description: 'Hacker utilities for CTF competitions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
