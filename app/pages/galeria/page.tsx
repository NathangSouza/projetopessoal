import Link from "next/link";

export default function Galeria(){
    return (
        <main className="grid auto-rows-max grid-flow-col gap-10  h-screen">
          <article className=" p-3 m-1 w-100"  >
              <h1>Meu nome é Nathan Souza programador junior </h1>
            <span>foto</span>
          </article>
          <article className="p-3 m-1 w-200"  >
            What is Lorem Ipsum?
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
          </article>

        </main>
    )
} 