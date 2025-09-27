export function Footer() {
  return (
    <footer className="w-full py-8">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center text-sm text-muted-foreground md:px-6">
        <p>© {new Date().getFullYear()} Milagros Tongo. All rights reserved.</p>
      </div>
    </footer>
  );
}
