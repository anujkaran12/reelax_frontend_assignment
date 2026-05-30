import "./App.css";
import { ArrowLeft } from "lucide-react";
import { BillingInformation } from "./components/BillingInformation";
import { Navbar } from "./components/Navbar";
import { OrderSummary } from "./components/OrderSummary";

function App() {
  return (
    <div className="min-h-screen bg-(--color-page-bg)">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-5 md:px-6">
        <button className="mb-3 flex items-center gap-2 text-xs font-medium text-(--color-text-secondary) transition hover:text-(--color-text-primary)">
          <ArrowLeft className="size-4" strokeWidth={1.5} />
          Back to plans
        </button>

        <div className="grid items-start gap-3 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <BillingInformation />
          </div>
          <OrderSummary />
        </div>
      </main>
    </div>
  );
}

export default App;
