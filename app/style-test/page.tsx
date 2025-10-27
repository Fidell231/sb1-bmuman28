export default function StyleTest() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-5xl font-bold text-foreground">Style Test Page</h1>

        <div className="bg-red-500 text-white p-4">
          This should have a RED background
        </div>

        <div className="bg-blue-500 text-white p-4">
          This should have a BLUE background
        </div>

        <div className="bg-green-500 text-white p-4">
          This should have a GREEN background
        </div>

        <button className="bg-primary text-primary-foreground px-8 py-4">
          Primary Button
        </button>

        <button className="btn-primary">
          Custom Button Style
        </button>

        <div className="border-2 border-border p-4">
          Bordered content
        </div>

        <p className="text-muted-foreground">
          This text should be muted (gray)
        </p>

        <div className="space-y-2">
          <p className="font-light">Font weight 300 (light)</p>
          <p className="font-normal">Font weight 400 (normal)</p>
          <p className="font-medium">Font weight 500 (medium)</p>
          <p className="font-bold">Font weight 700 (bold)</p>
        </div>
      </div>
    </div>
  );
}
