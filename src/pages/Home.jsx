import { motion } from 'framer-motion'

const Home = () => {

    return (
        <section
            className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center relative overflow-hidden" >

            <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-cyan-500/30 rounded-full blur-[120px]" >
            
            </div>


            <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-violet-500/30 rounded-full blur-[120px]" >

            </div>

            <div className="text-center z-10 px-6">

                <motion.p

                    initial={{
                        opacity: 0,
                        y: -40
                    }}

                    animate={{
                        opacity: 1,
                        y: 0
                    }}

                    transition={{
                        duration: 0.8
                    }}

                    className="text-cyan-400 text-xl mb-5"
                >

                    FRONTEND DEVELOPER

                </motion.p>


                <motion.h1

                    initial={{
                        opacity: 0,
                        scale: 0.8
                    }}

                    animate={{
                        opacity: 1,
                        scale: 1
                    }}

                    transition={{
                        duration: 1
                    }}

                    className="text-7xl lg:text-8xl font-extrabold leading-tight" >
                    Hi, I'm{' '}
                    <span
                        className="bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
                        Karan
                    </span>

                </motion.h1>


                <motion.p

                    initial={{
                        opacity: 0,
                        y: 40
                    }}

                    animate={{
                        opacity: 1,
                        y: 0
                    }}

                    transition={{
                        duration: 1,
                        delay: 0.3
                    }}

                    className="text-gray-300 text-xl mt-8 max-w-[700px] mx-auto" >

                    I create modern, responsive and visually attractive
                    web experiences using React and Tailwind CSS.

                </motion.p>

                <motion.div

                    initial={{
                        opacity: 0
                    }}

                    animate={{
                        opacity: 1
                    }}

                    transition={{
                        delay: 0.6
                    }}

                    className="flex justify-center gap-6 mt-12">

                    <button
                        className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 text-white font-semibold
                        hover:scale-105 hover:shadow-[0px_0px_40px_rgba(6,182,212,0.8)] duration-300" >
                        View Projects
                    </button>
                    <button
                        className="px-8 py-4 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300" >
                        Contact Me
                    </button>

                </motion.div>

            </div>

        </section>
    )
}

export default Home