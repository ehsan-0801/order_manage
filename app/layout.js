import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Order Management System",
  description: "Modern Order Management System for Bangladesh",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const storage = localStorage.getItem('ui-storage');
                  if (storage) {
                    const { state } = JSON.parse(storage);
                    const root = document.documentElement;
                    
                    // Apply Theme Color
                    if (state && state.theme && state.theme !== 'default') {
                      root.setAttribute('data-theme', state.theme);
                    }
                    
                    // Apply Mode (Light/Dark)
                    if (state && state.mode) {
                      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                      if (state.mode === 'dark' || (state.mode === 'system' && systemTheme === 'dark')) {
                        root.classList.add('dark');
                      } else {
                        root.classList.remove('dark');
                      }
                    }
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
