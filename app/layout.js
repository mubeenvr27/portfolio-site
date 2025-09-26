import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap', // Add this for better font loading
});

export const metadata = {
  title: "Portfolio of Muhammad Mubeen - Software Developer",
  description: "I am Muhammad Mubeen, a Data Scientist and Machine Learning Enthusiast with a passion for transforming data into meaningful solutions. Specializing in machine learning, statistical analysis, and real-world data applications, I’ve built projects in fraud detection, recommendation systems, and employee analytics using Python, SQL, and tools like Scikit-learn, Streamlit, and XGBoost. Certified in Google Advanced Data Analytics and DeepLearning.AI’s Machine Learning and Deep Learning Specializations, I’m eager to explore LLMs and Generative AI to tackle complex challenges. Always learning, building, and experimenting, I’m ready to turn data into impact. Let’s connect and create value through data!",
  icons: {
    icon: "/image/pic.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastContainer />
        <Navbar />
        <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          {children}
        </main>
        <ScrollToTop />
        <Footer />
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
      </body>
    </html>
  );
}











