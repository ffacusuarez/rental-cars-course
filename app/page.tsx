import { Button } from "@/components/ui/button";
import { SignIn, SignUp } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <p>Hola como estas</p>
      <Button>This is a button</Button>
    </div>
  );
}
