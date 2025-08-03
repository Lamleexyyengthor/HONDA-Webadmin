import Image from "next/image";
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/switch-mode";
import LanguageSwitcher from "@/components/LanguageSwitcher";
export default function Home() {
  return (
    <>
      <Button className="">Click me</Button>
      <ModeToggle/>
      <LanguageSwitcher/>
    </>
  );
}
