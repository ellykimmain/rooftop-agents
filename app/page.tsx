import App from "@/components/App";
import { AppProvider } from "@/lib/store";

export default function Page() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
