import {
 File, Conversation,
 Progress
} from "../../assets/images"

export default function Cards() {
 return (
  <div className='flex-col justify-center mt-20  '>
   <div className="py-6">
    <h1 className="text-center text-2xl font-semibold">How it Works </h1>
    <p className="text-center text-sm font-medium text-[#1A1A1A]">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt .</p>
   </div>
   <div className=" flex flex-row justify-center gap-6">

    {/* Card 1 */}
    <div className="relative w-[300px] rounded-3xl bg-white shadow-lg overflow-hidden">


     <div className="absolute top-0 left-0 w-full h-[250px] 
        bg-gradient-to-b from-[#4F46E5]/10 via-[#A78BFA]/10 to-[#fffff] to-transparent" />


     <div className="relative z-10 p-6">


      <div className="flex justify-center">
       <div className="rounded-xl overflow-hidden shadow-md">
        <img
         src={File}
         alt="Upload UI"
         className="w-[234px]"
        />
       </div>
      </div>


      <div className="mt-6 text-center">
       <h3 className="text-lg font-semibold">
        Add Your Study Material
       </h3>

       <p className="mt-2 text-sm text-gray-600">
        Upload or choose courses, or paste question to get started
       </p>
      </div>

     </div>
    </div>
    {/* Card 2 */}
    <div className="relative w-[300px] rounded-3xl bg-white shadow-lg overflow-hidden">


     <div className="absolute top-0 left-0 w-full h-[250px] 
        bg-gradient-to-b from-[#4F46E5]/10 via-[#A78BFA]/10 to-[#fffff] to-transparent" />


     <div className="relative z-10 p-6">


      <div className="flex justify-center">
       <div className="rounded-xl overflow-hidden shadow-md items-center mt-6">
        <img
         src={Conversation
         }
         alt="Upload UI"
         className="w-[234px]"
        />
       </div>
      </div>


      <div className="mt-20">
       <h3 className="text-lg font-semibold">
        Study With AI
       </h3>

       <p className="mt-2 text-sm text-gray-600">
        Ask questions, summarize notes, <br /> generate quizzes and flashcards.
       </p>
      </div>

     </div>
    </div>
    {/* Card 3 */}
    <div className="relative w-[300px] rounded-3xl bg-white shadow-lg overflow-hidden">


     <div className="absolute top-0 left-0 w-full h-[250px] 
        bg-gradient-to-b from-[#4F46E5]/10 via-[#A78BFA]/10 to-[#fffff] to-transparent" />


     <div className="relative z-10 p-6">


      <div className="flex justify-center">
       <div className="rounded-xl overflow-hidden shadow-md">
        <img
         src={Progress}
         alt="Upload UI"
         className="w-[234px]"
        />
       </div>
      </div>


      <div className="mt-6 text-center">
       <h3 className="text-lg font-semibold">
        Track Progress
       </h3>

       <p className="mt-2 text-sm text-gray-600">
        Stay organized with planners, goals, <br /> and study reminders.
       </p>
      </div>

     </div>
    </div>
   </div>

  </div>
 )

}