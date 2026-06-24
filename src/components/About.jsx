import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt tiltMaxAngleX={45} tiltMaxAngleY={45} scale={1} transitionSpeed={450} className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card group relative cursor-pointer'
    >
      <div
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col relative z-10 transition-all duration-500 group-hover:bg-opacity-0'
      >
        <img
          src={icon}
          alt={title}
          className='w-16 h-16 object-contain z-20 group-hover:scale-110 transition-transform duration-300'
        />

        <h3 className='text-white text-[20px] font-bold text-center z-20'>
          {title}
        </h3>
      </div>

      {/* 酷炫的悬浮弹出图片效果 */}
      <div className='absolute inset-0 z-0 flex justify-center items-center opacity-0 group-hover:opacity-100 group-active:scale-95 transition-all duration-500 overflow-hidden rounded-[20px]'>
        <img
          src="/oldporject/ai/Snipaste_2026-06-24_18-33-33.png"
          alt="hover effect"
          className="w-full h-full object-cover scale-150 group-hover:scale-100 transition-transform duration-500"
        />
        {/* 增加一层黑色遮罩，让上面的字和图标依然清晰可见 */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        我是一名熟练的软件开发工程师，我的核心优势在于<b>极强的学习能力与工具运用能力</b>。在这个 AI 工具大爆发的时代，我深刻理解工作模式的变革：只要思路清晰，就能利用先进工具高效解决复杂问题。<br /><br />
        我注重实操与探索，能够快速将 AI 转化为实际生产力。持续关注科技前沿，热衷于尝试最新的开发工具与工作流，致力于以最高效、理性的方式，不断提升自身的开发效率与创新边界。
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
