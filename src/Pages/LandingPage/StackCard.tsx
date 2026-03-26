import { AiChat, Calender, LeftImg } from '../../assets/images'

export default function StackCard() {
  return (
    <section className="relative mt-20 h-[360px] overflow-hidden rounded-[28px] bg-linear-to-b from-[#f5f2ff] to-[#f4f3fb] sm:h-[430px] lg:h-[520px]">
      <img
        src={LeftImg}
        alt="Left preview"
        className="absolute left-2 top-1/2 z-10 hidden w-[180px] -translate-y-1/2 -rotate-[14deg] rounded-xl shadow-xl md:block lg:left-10 lg:w-[240px]"
      />

      <img
        src={AiChat}
        alt="Main preview"
        className="absolute left-1/2 top-1/2 z-20 w-[88%] max-w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#ece8fb] shadow-2xl"
      />

      <img
        src={Calender}
        alt="Right preview"
        className="absolute right-0 top-1/2 z-10 hidden w-[48%] -translate-y-1/2 rotate-[10deg] rounded-xl shadow-xl md:block"
      />
    </section>
  )
}
