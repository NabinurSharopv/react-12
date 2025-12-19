import BU from '../assets/BU.png'

const About = () => {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white ml-9">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12 ">
        
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">About Us</h2>
          
          <p className="text-gray-600 max-w-150 leading-relaxed">
            The model offers a framework for discussing problems related to the user's experience, as well as possible ways and means of solving them. Application development begins at the top level (strategy), where the future software product is described quite abstractly from the point of view of the expectations of both users and the customer.
          </p>

          <div className="grid grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-800">800</div>
              <div className="text-sm text-gray-500">Pupils</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-800">18</div>
              <div className="text-sm text-gray-500">Teachers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-800">6</div>
              <div className="text-sm text-gray-500">Foreign languages</div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 flex justify-center">
          <img 
            src={BU}
            alt="About Us Illustration"
            className="w-full max-w-md h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default About;