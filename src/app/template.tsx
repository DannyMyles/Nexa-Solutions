/** Soft fade between pages. CSS only, so a page is never hidden while JavaScript loads. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page">{children}</div>
}
