// Metadata lives on each page (the listing and every article set their own
// title and canonical), so nothing is inherited by mistake.
export default function PublicationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
