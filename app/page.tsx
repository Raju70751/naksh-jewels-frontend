import Image from "next/image";
import HomePage from '@/app/components/HomeContainer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-full items-center justify-center font-sans bg-[#F4EFE9]">
      <HomePage />
    </div>
  );
}
