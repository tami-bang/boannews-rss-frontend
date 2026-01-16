export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50 py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} BoanNews RSS. All rights reserved.</p>
        <p className="text-xs text-muted-foreground/70 mt-1">Powered by tami-bang</p>
      </div>
    </footer>
  )
}
