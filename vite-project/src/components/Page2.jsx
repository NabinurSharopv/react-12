import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.png";

const Page2 = () => {
  return (
    <>
      <h1 className=" font-semibold text-5xl   tracking-[0%] text-center mt-9">
        Skills
      </h1>
      <div className="flex items-center justify-center gap-4 mt-8">
        <div className="w-[435px] h-[894px] rounded-[10px] bg-[#F5F5F5]">
          <img className="m-auto mt-5" src={img4} alt="" />
          <h1 className=" w-36 h-20 font-semibold text-3xl leading-10 tracking-[0%] ml-11">
            Speaking
          </h1>
          <p className="w-[310px] h-48 font-normal text-base tracking-[0%] text-[#8F95A5]  ml-11">
            Improve your English skills and confidence. Live classes and
            interactive lessons online. 20% extra free for a limited time only
            <br />
            <br />
            Learn English online and improve your skills through our
            high-quality courses and resources – all designed for adult language
            learners.
          </p>
          <button className="w-57.5 h-[60px] rounded-[5px] bg-[#263238]  ml-11 mt-9">
            <p className="font-medium text-lg leading-[100%] tracking-[0%] text-white">
              Learn more
            </p>
          </button>
        </div>
        <div>
          <div className="flex items-center gap-4">
            <div className="w-[434px] h-[531px] rounded-[10px] bg-[#F5F5F5]">
              <img className="m-auto mr-1" src={img5} alt="" />
              <h1 className="font-semibold text-3xl leading-[50px] ml-11">
                Writing
              </h1>
              <p className="w-80 h-[72px] ml-11 font-normal text-base text-[#8F95A5] tracking-[0%]">
                One of the most important and extensive areas of natural
                science, the science that studies substances, also their
                composition
              </p>
                 <button className="w-57.5 h-[60px] rounded-[5px] bg-[#263238]  ml-11 mt-9">
            <p className="font-medium text-lg leading-[100%] tracking-[0%] text-white">
              Learn more
            </p>
          </button>
            </div>
               <div className="w-[434px] h-[531px] rounded-[10px] bg-[#F5F5F5]">
              <img className="m-auto mr-1" src={img6} alt="" />
              <h1 className="font-semibold text-3xl leading-[50px] mt-11 ml-11">
                Reading
              </h1>
              <p className="w-80 h-[72px] ml-11 font-normal text-base text-[#8F95A5] tracking-[0%]">
              perception and response actions of the user
resulting from the use and/or upcoming use 
of the product, system or service 
              </p>
                 <button className="w-57.5 h-[60px] rounded-[5px] bg-[#263238]  ml-11 mt-9">
            <p className="font-medium text-lg leading-[100%] tracking-[0%] text-white">
              Learn more
            </p>
          </button>
            </div>
          </div>
          <div className="w-[885px] h-[343px] mt-5 rounded-[10px] bg-[#F5F5F5] flex items-center justify-center gap-9">
       <div>
         <h1 className="font-semibold text-3xl leading-[50px] ml-11">
                Listening
              </h1>
                         <p className="w-75 h-[72px] ml-11 font-normal text-base text-[#8F95A5] tracking-[0%]">
 Here you can find activities to practise
your listening skills. Listening will help you
to improve your understanding 
              </p>
                        <button className="w-57.5 h-[60px] rounded-[5px] bg-[#263238]  ml-11 mt-9">
            <p className="font-medium text-lg leading-[100%] tracking-[0%] text-white">
              Learn more
            </p>
          </button>
       </div>
       <img src={img7} alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Page2;
