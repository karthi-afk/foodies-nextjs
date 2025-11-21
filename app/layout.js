import MainHeader from '@/component/main-header/main-header.js';
import './globals.css';
import MainHeaderBackground from '@/component/main-header/main-header-background';

export const metadata = {
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MainHeaderBackground />
        {/* reffering the main header components here */}
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
