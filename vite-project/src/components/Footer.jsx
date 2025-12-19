import BR from '../assets/BR.png'

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-6">
      <div className="container max-w-[1340px] mx-auto px-2 flex flex-col mt-5 sm:flex-row justify-between items-center">
        <img src={BR} alt="" />
        <div className="text-sm text-gray-500 flex flex-wrap justify-center sm:justify-end gap-3">
          <a href="#" className="hover:text-gray-700">Terms and Conditions</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-700">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-700">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;