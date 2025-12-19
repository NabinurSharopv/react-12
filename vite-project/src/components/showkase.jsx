import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png"
import img3 from "../assets/img3.png"

const showkase = () => {
  return (
    <div className="flex items-center justify-center gap-52 flex-wrap">
      <div>
        <div className="flex items-center">
          <h1 className="max-w-96.5 max-h-60 font-semibold text-[64px] leading-20 tracking-[0%]">
            Learn Any Foreign Language
          </h1>
          <img src={img1} alt="" />
        </div>
        <p className="w-116 h-27 font-normal text-2xl text-[#8F95A5] mt-10 ">
          With our teachers who write a program for each student, you will be
          able to make your first sketch after the first lesson.
        </p>
        <button className="w-[438px] h-[118px] rounded-[15px] bg-[#263238] mt-8">
           <p className="font-normal text-4xl leading-[100%] tracking-[0%] text-white">Get started</p>
        </button>
      </div>
      <div>
        <div className="grid items-center justify-center">
<img className="ml-53" src={img2} alt="" />
<img className="size-140" src={img3} alt="" />
        </div>
      </div>
    </div>
  );
};

export default showkase;
