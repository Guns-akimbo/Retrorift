import { WholesaleOrderBar } from "@/components/wholesale/order-bar";

export default function WholesaleLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <WholesaleOrderBar />
    </>
  );
}
