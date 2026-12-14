// The approved scene is designed for a dark stage, whatever theme is saved.
export default function SceneLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="dark" className="min-h-svh bg-canvas text-ink">
      {children}
    </div>
  );
}
