import RE from '../assets/img8.png'

const ContactSection = () => {
  return (
    <section className="max-w-[1340px] mx-auto  md:px-8 lg:px-16 bg-white">
      <div className="container mx-auto  flex flex-col lg:flex-row items-center gap-12">
        
       
        <div className="lg:w-1/2 flex justify-center">
          <img 
            src={RE} 
            alt="Contact Illustration"
            className="w-full max-w-md h-auto"
          />
        </div>

       
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">Contact Us</h2>
          
          <p className="text-gray-500 leading-relaxed">
            Discover your current English level by taking our free online English test. 
            Sign up to our newsletter for learning tips and free resources.
          </p>

         
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter Your E-mail"
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;