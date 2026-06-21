export const metadata = {
  title: 'Ekotex CMS Studio',
  description: 'Content management dashboard for Ekotex blog',
}

export default function StudioLayout({ children }) {
  return (
    <div style={{ height: '100vh' }}>
      {children}
    </div>
  )
}
