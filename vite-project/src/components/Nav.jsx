
const Nav = () => {

  return (
    <>
    <nav className="flex items-center justify-around mt-3 flex-wrap">
      <h1 className=" w-26.5 font-normal text-4xl leading-[100%] tracking-[0%]">Brit<span className="text-pink-500">lex</span></h1>
      <ul className="flex items-center gap-5 flex-wrap">
       <li className="text-[#263238] font-medium text-xl leading-[100%] tracking-[0%]">Home</li>
       <li className="text-[#263238] font-medium text-xl leading-[100%] tracking-[0%]">Skills</li>
       <li className="text-[#263238] font-medium text-xl leading-[100%] tracking-[0%]">About Us</li>
       <li className="text-[#263238] font-medium text-xl leading-[100%] tracking-[0%]">Pricing</li>
       <li className="text-[#263238] font-medium text-xl leading-[100%] tracking-[0%]">Contacts</li>
      </ul>
       <button className="w-55 h-17.5 rounded-[5px] border-2  border-[#263238]">
        <p className="font-normal text-2xl leading-[100%] tracking-[0%]">Let’s Talk </p>   
        </button>
    </nav>
    </>
  )
}

export default Nav