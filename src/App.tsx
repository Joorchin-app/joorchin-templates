import { appId, asset, configured } from "@/lib/joorchin";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 32, maxWidth: 640 }}>
      <h1>J-T starter</h1>
      <p>Replace this page with your app. Read START_HERE.md first.</p>
      <p>
        Joorchin: {configured ? `connected to app ${appId}` : "not configured (VITE_APP_ID missing)"}
      </p>
      <img src={asset("favicon.svg")} width={48} height={48} alt="" />
    </main>
  );
}
