import { ArrowUpRight } from "lucide-react";
import Badges from "../../components/ui/Badges";
import Button from "../../components/ui/Button";
import { eclipe1, eclipe2, eclipe3, eclipe4, chat, cardImg } from '../../assets/images/index'


export default function () {
 return (
  <section
   className="w-full bg-linear-to-r from-[#F9FAFB] via-purple-50 to-blue-10 mt-2 "
   style={{ height: 760 }}
  >
   <div className="mx-auto max-w-7xl px-6 h-full ">
    <div className=" py-6">
     <div className="flex justify-center">
      <Badges > All in one solution </Badges>
     </div>

     <h1 className="text-center font-semibold mt-6 text-3xl/12  ">
      Your Personal AI Study Partner <br />
      That Helps You learn Faster and Stress Less</h1>
     <p className="text-center py-4 text-sm  font-medium">Plan your studies, chat with AI, summarize notes, and prepare for <br /> exams,  all in one place.</p>
    </div>
    <div className="flex items-center justify-center gap-4  ">

     <Button > <span className="
     flex items-center  justify-between gap-1 ">Study for free   <ArrowUpRight color='white' size={20} /></span>
     </Button>

     <Button variant="secondary"> How it works </Button>


    </div>
    <div className="flex justify-center items-center gap-3 mt-6">

     <div className="flex -space-x-3">
      <img
       src={eclipe1}
       alt=""
       className="w-10 h-10 rounded-full border-2 border-white object-cover"
      />
      <img
       src={eclipe2}
       alt=""
       className="w-10 h-10 rounded-full border-2 border-white object-cover"
      />
      <img
       src={eclipe3}
       alt=""
       className="w-10 h-10 rounded-full border-2 border-white object-cover"
      />
      <img
       src={eclipe4}
       alt=""
       className="w-10 h-10 rounded-full border-2 border-white object-cover"
      />
     </div>
     <p className="text-sm font-medium text-gray-800">
      500+ Trusted students
     </p>
    </div>
    <div className="flex justify-center relative overflow-hidden mt-20  ">
     <div style={{ width: 543.47 }}>
      <img src={chat} alt="" className="rotate-[-8deg]  " />
     </div>


    </div>
    <div className="relative ">
     <img src={cardImg} alt="" className="w-48 h-48 absolute  bottom-0 left-0 rotate-45 " />
    </div>
   </div>
  </section>
 )
}
