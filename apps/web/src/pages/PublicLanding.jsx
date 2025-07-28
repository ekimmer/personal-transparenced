import b1 from '../assets/b2.jpg'
import b2 from '../assets/b1.jpg'
import b3 from '../assets/b3.avif'
import b4 from '../assets/b4.jpg'

import '@fontsource/poppins/800.css'; 
import '@fontsource/playfair-display/400-italic.css';

const PublicLanding = () => {
  const backgroundImage = `url(${b1})`

  return (
    <div
      className="
        flex 
        justify-center 
        pt-[15vh] 
        pr-[30vw]
        bg-white
        h-[100vh]
        w-[100vw]
      "
      style={{
        backgroundImage: `url(${b4})`,
        backgroundSize: 'cover',
        backgroundPosition: '+130px -100px',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="
        flex-col
      ">
        <div className="border-t border-b border-gray-400 w-fit px-[1rem] py-[1rem]">
          <div
            className="
              text-transparent
              bg-clip-text
              bg-cover
              bg-center
              font-extrabold
              text-center
              leading-none
              filter brightness-150
              px-[1rem]
              py-[1rem]
              mb-[2rem]
            "
            style={{
              backgroundImage: backgroundImage,
              fontSize: 'clamp(2rem, 10vw, 9rem)', // Responsive font size
              backgroundSize: 'cover',
              backgroundPosition: 'center -1050px',
            }}
          >
            {/* <span className="font-['Playfair_Display'] italic">Transparenc</span>
            Ed */}
            <span className="font-bold">Transparenc</span>
            <span className="font-['Playfair_Display'] italic">Ed</span>
          </div>
        </div>

        <div className="flex justify-center mt-[5rem] space-x-[10rem]">
          <button type="button" className="
            px-20 py-5 text-xl
            text-blue-700 hover:text-white 
            border border-blue-700 hover:bg-blue-800 
            focus:ring-4 focus:outline-none focus:ring-blue-300 
            font-medium rounded-lg 
            text-center 
            dark:border-blue-500 dark:text-blue-500 
            dark:hover:text-white dark:hover:bg-blue-500 
            dark:focus:ring-blue-800
            cursor-pointer
          ">
            Login
          </button>
          <button type="button" className="
            px-20 py-5 text-xl
            text-blue-700 hover:text-white 
            border border-blue-700 hover:bg-blue-800 
            focus:ring-4 focus:outline-none focus:ring-blue-300 
            font-medium rounded-lg 
            text-center 
            dark:border-blue-500 dark:text-blue-500 
            dark:hover:text-white dark:hover:bg-blue-500 
            dark:focus:ring-blue-800
            cursor-pointer
          ">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default PublicLanding
