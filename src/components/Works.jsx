import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects, projects_2015, projects_mini, projects_maimang, projects_2026, projects_data } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        tiltMaxAngleX={45}
        tiltMaxAngleY={45}
        scale={1}
        transitionSpeed={450}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full cursor-pointer'
      >
        <div onClick={() => window.open(source_code_link, "_blank")} className="w-full h-full">
          <div className='relative w-full h-[230px]'>
            <img
              src={image}
              alt='project_image'
              className='w-full h-full object-cover rounded-2xl'
            />

            <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
              <div
                className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer'
              >
                <span className='text-white font-bold text-[16px]'>{index + 1}</span>
              </div>
            </div>
          </div>

          <div className='mt-5'>
            <h3 className='text-white font-bold text-[24px]'>{name}</h3>
            <p className='mt-2 text-secondary text-[14px]'>{description}</p>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            {tags.map((tag) => (
              <p
                key={`${name}-${tag.name}`}
                className={`text-[14px] ${tag.color}`}
              >
                #{tag.name}
              </p>
            ))}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      {/* Module 00: 2026 新项目 */}
      <div className='w-full flex mt-20'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          2026 最新交友预约订台系统（相关案例）
        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects_2026.map((project, index) => (
          <ProjectCard key={`project-2026-${index}`} index={index} {...project} />
        ))}
      </div>

      {/* Module 0: 麦芒互娱 */}
      <div className='w-full flex mt-20'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          麦芒互娱系统（2021.09 - 2025.7）
        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects_maimang.map((project, index) => (
          <ProjectCard key={`project-maimang-${index}`} index={index} {...project} />
        ))}
      </div>

      {/* Module 1.5: 数据可视化 */}
      <div className='w-full flex mt-20'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          数据大屏可视化平台
        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects_data.map((project, index) => (
          <ProjectCard key={`project-data-${index}`} index={index} {...project} />
        ))}
      </div>

      {/* Module 2:  小程序 */}
      <div className='w-full flex mt-20'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          小程序（由于环境不允许，无法提供在线体验，这里只展示我的账号开发过的小程序）


        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects_mini.map((project, index) => (
          <ProjectCard key={`project-mini-${index}`} index={index} {...project} />
        ))}
      </div>

      {/* Module 2:  上海奕铢 */}
      <div className='w-full flex mt-20'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          上海奕铢互联网金融信息服务有限责任公司（相关案例）2015-2018
        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>



      {/* Module 1: 微信公众号 */}
      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >

          微信公众号早期教育（相关案例）2015
        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects_2015.map((project, index) => (
          <ProjectCard key={`project-2015-${index}`} index={index} {...project} />
        ))}
      </div>

    </>
  );
};

export default SectionWrapper(Works, "");
