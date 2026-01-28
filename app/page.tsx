import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <div>
      <section className='w-full min-h-screen  bg-[url("/assets/1.webp")] bg-cover bg-position-[50%_0] flex flex-col items-center justify-center relative'>
        <header className='absolute left-0 top-0  p-[2vw] w-full flex items-center justify-between'>
          <Image
            className='h-15 w-30 object-contain'
            width={200}
            height={60}
            src='/assets/logo.webp'
            alt='Stranger Things Logo'
          />

          <Image
            className='h-15 w-30 object-contain'
            width={200}
            height={60}
            src='/assets/netflix.svg'
            alt='Netflix Logo'
          />
        </header>
        <main className='w-full h-auto flex items-center justify-between gap-2 pb-[8vw] px-[8vw]'>
          <div className='flex flex-col gap-3'>
            <h3 className='text-white/80 tracking-[0.4em] text-2xl uppercase'>
              The Experience
            </h3>
            <h1 className='text-white/95 text-6xl font-(family-name:--font-benguiat) word-break'>
              Stranger
              <br /> Things
            </h1>
          </div>
          <div className='flex flex-col gap-3 items-end'>
            <p className='text-white/90 text-2xl max-w-[20vw] text-right'>
              Descubra os seus poderes e vire o herói de sua própria aventura!
            </p>
            <Select>
              <SelectTrigger
                className={`border-0  rounded-none border-b border-zinc-300 hover:border-zinc-200 p-2  text-xl bg-transparent text-right  flex items-center justify-between [&>svg:last-of-type]:hidden  *:text-zinc-300 hover:*:text-zinc-200 ease-linear cursor-pointer data-[state=closed]:ring-0
data-[state=closed]:ring-offset-0 data-[state=closed]:shadow-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none`}
              >
                <SelectValue placeholder='Escolha sua cidade' />
                <ArrowUpRight className=' h-4 w-4 ' />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value='0'>Escolha sua cidade</SelectItem>
                <SelectItem value='1'>São Paulo</SelectItem>
                <SelectItem value='2'>Rio de Janeiro</SelectItem>
                <SelectItem value='3'>Belo Horizonte</SelectItem>
                <SelectItem value='4'>Salvador</SelectItem>
                <SelectItem value='5'>Curitiba</SelectItem>
                <SelectItem value='6'>Porto Alegre</SelectItem>
                <SelectItem value='7'>Recife</SelectItem>
                <SelectItem value='8'>Fortaleza</SelectItem>
                <SelectItem value='9'>Brasília</SelectItem>
                <SelectItem value='10'>Manaus</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </main>
      </section>
    </div>
  )
}
