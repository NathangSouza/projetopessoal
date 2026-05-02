import Image from "next/image";
import backbg from "./background.jpg"
import backgd from  "./backgroundeffecta.jpg"
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="grid auto-rows-max grid-flow-col gap-10 w-screen  h-screen  p-6">
            <section className={` p-8 mask-[url(./background.jpg)] bg-[url(./backgroundeffecta.jpg)] bg-cover h-65 bg-center  ...`}>
                     <br />       
                  <span>Bem vindo!</span>      <br />
                  <span>Nathan-Souza desenvolvedor de software  </span> 
                        <br />

                  <span> Me conte agora mesmo sua ideia e vamos juntos transforma-la em realidade </span> 
                  <span> <br />Não fique fora desse universo digital e alcançe um novo nivel para sua empresa....</span>

            </section>
      </main>
    </div>
  );
}
