import ON from '../assets/ON.png'
import LI from '../assets/LI.png'
import WE from '../assets/WE.png'

const Pricing = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      <div className="container mx-auto">
       
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Pricing</h2>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          
          <div className=" rounded-lg p-6 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="mb-4 flex justify-center">
              <img 
                src={ON}
                alt="Self-study online course"
                className="w-full max-w-[280px] h-auto rounded-md"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Self-study online course</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
              Start learning English online in live classes with qualified EC teachers and students from all over the world.
            </p>
            <div className="mt-auto">
              <div className="bg-gray-100 rounded-md py-2 px-4 inline-block">
                <span className="text-2xl font-bold text-gray-800">£5.99</span>
                <span className="text-sm text-gray-500 ml-1">per month</span>
              </div>
            </div>
          </div>

          
          <div className=" rounded-lg p-6 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="mb-4 flex justify-center">
              <img 
                src={LI}
                alt="Live online classes"
                className="w-full max-w-[280px] h-auto rounded-md"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Live online classes</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
              Interactive group classes with expert teachers. Free 7-day trial.
            </p>
            <div className="mt-auto">
              <div className="bg-gray-100 rounded-md py-2 px-4 inline-block">
                <span className="text-2xl font-bold text-gray-800">£12.99</span>
                <span className="text-sm text-gray-500 ml-1">per month</span>
              </div>
            </div>
          </div>

          
          <div className=" rounded-lg p-6 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="mb-4 flex justify-center">
              <img 
                src={WE}
                alt="Personal Tuition"
                className="w-full max-w-[280px] h-auto rounded-md"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Personal Tuition</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
              Online one-to-one English tutoring — enjoy our first session for only $1!
            </p>
            <div className="mt-auto">
              <div className="bg-gray-100 rounded-md py-2 px-4 inline-block">
                <span className="text-2xl font-bold text-gray-800">£20.99</span>
                <span className="text-sm text-gray-500 ml-1">per month</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;