export const metadata = {
  title: {
    default: "Admin | Arbaz Murme",
    template: "%s | Arbaz Murme",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminLayout({ children }) {
  return <>{children}</>;
}
