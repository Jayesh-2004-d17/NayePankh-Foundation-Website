/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

// Page Components
import Home from "./components/Home";
import About from "./components/About";
import Internships from "./components/Internships";
import RegisterVolunteer from "./components/RegisterVolunteer";
import Contact from "./components/Contact";

import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Standard beautiful initial splash loader timer
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={handleNavigate} />;
      case "about":
        return <About />;
      case "internships":
        return <Internships />;
      case "volunteer":
        return <RegisterVolunteer />;
      case "contact":
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div id="application-container" className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 flex flex-col justify-between overflow-x-hidden selection:bg-teal-500 selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="pre-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Loader />
          </motion.div>
        ) : (
          <motion.div
            key="application-scaffolding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex flex-col justify-between"
          >
            {/* Header Sticky Navbar Section */}
            <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

            {/* Main Interactive Route Section */}
            <main className="flex-grow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                >
                  {renderActivePage()}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* Footer Coordinator Section */}
            <Footer onNavigate={handleNavigate} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
