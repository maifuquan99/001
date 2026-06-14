import { WatchDeviceMockup } from "@/components/WatchDeviceMockup";

export default function WatchPage() {
  return (
    <section className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-white via-cream to-mint/50 pb-20 pt-20">
      <div className="container">
        <WatchDeviceMockup />
      </div>
    </section>
  );
}
