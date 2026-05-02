import Image from "next/image";
import Link from "next/link";
import photo from "./1563908.jpg"
export default function Galeria(){
    return (
        <main className="grid auto-rows-max grid-flow-col gap-10  h-screen bg-emerald-950">
          <article className=" p-0 m-10 w-98"  >

            <span><Image src={photo} alt=""/></span>
          </article>
          <article className=" flex flex-col gap-4  m-10 w-150 "  >
         <h1 className="">Meu nome é Nathan Souza programador junior </h1>
            What is Lorem Ipsum?
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </article>

        </main>
    )
} 