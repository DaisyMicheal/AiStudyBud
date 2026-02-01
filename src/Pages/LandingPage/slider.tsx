import {
 logo1,
 logo2,
 logo3,
 logo4,

 logo6,
 logo7
} from '../../assets/images/index'

export default function slider() {
 return (
  <div className="flex-col justify-center mt-20">
   <div>
    <p className="text-lg font-medium text-center mb-2">Trusted by word best university </p>
   </div>


   <div className="flex flex-row justify-center gap-4 mt-6 opacity-50 " >
    <img src={logo1} alt="" style={{ width: 57, height: 50 }} />
    <img src={logo2} alt="" style={{ width: 131, height: 50 }} />
    <img src={logo3} alt="" style={{ width: 38, height: 50 }} />
    <img src={logo4} alt="" style={{ width: 172, height: 50 }} />

    <img src={logo6} alt="" style={{ width: 172, height: 50 }} />
    <img src={logo7} alt="" style={{ width: 172, height: 50 }} />


   </div>

  </div>

 )
}