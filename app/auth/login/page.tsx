import Image from "next/image";
import { titleFont } from "../../../config/font";

export default function HomePage() {
  return (
    <div className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
      <h1 className={titleFont.className}>Titulo 1</h1>
    </div>
  );
}
