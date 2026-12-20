import { appId, configured } from "@/lib/joorchin";
import { image } from "@/lib/images";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 32, maxWidth: 640 }}>
      <h1>J-T starter</h1>
      <p>Replace this page with your app. Read START_HERE.md first.</p>
      <img src={image("sample")} width={160} height={80} alt="Sample repository image" />
      <p>Joorchin: {configured ? `connected to app ${appId}` : "not configured (VITE_APP_ID missing)"}</p>
    </main>
  );
}
