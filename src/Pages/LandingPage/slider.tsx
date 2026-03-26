import { logo1, logo2, logo3, logo4, logo6, logo7 } from '../../assets/images/index'

const items = [logo1, logo2, logo3, logo4, logo6, logo7]

export default function Slider() {
  return (
    <section className="mt-14 sm:mt-20">
      <p className="text-center text-lg font-medium text-[#1f2937]">Trusted by word best university</p>
      <div className='mt-6 flex items-center justify-center overflow-hidden gap-x-8 gap-y-4 opacity-55'>
        <div className='flex w-max animate-scroll gap-6 hover:[animation-play-state:paused] '>
          {[...items, ...items].map((item, index) => (
            <img key={index} src={item} alt={`Items ${index + 1}`} className="h-10 w-auto object-contain" />


          ))}

        </div>

      </div>

    </section>
  )
}

