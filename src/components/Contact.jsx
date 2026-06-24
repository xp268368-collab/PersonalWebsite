import React, { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const [copied, setCopied] = useState("");

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>期待与您的合作</p>
        <h3 className={styles.sectionHeadText}>联系我.</h3>

        <div className='mt-12 flex flex-col gap-8'>
          <p className="text-secondary text-[16px] leading-[30px]">
            目前我正在寻找新的前端开发/全栈开发机会。如果您觉得我的项目经验与您的团队契合，欢迎随时通过以下方式与我联系！
          </p>

          <div className="flex flex-col gap-6 mt-4">
            {/* Email Card */}
            <div
              onClick={() => handleCopy("xp268368@163.com", "email")}
              className="bg-tertiary p-5 rounded-2xl flex justify-between items-center cursor-pointer hover:bg-black-200 transition-all border border-transparent hover:border-secondary group"
            >
              <div>
                <p className="text-secondary text-[14px] uppercase tracking-wider mb-1">Email 邮箱</p>
                <p className="text-white text-[18px] font-medium">xp268368@163.com</p>
              </div>
              <div className="text-white font-bold text-[14px] group-hover:text-[#915EFF] transition-colors">
                {copied === "email" ? "✅ 已复制" : "点击复制"}
              </div>
            </div>

            {/* WeChat / Phone Card */}
            <div
              onClick={() => handleCopy("18811475435", "wechat")}
              className="bg-tertiary p-5 rounded-2xl flex justify-between items-center cursor-pointer hover:bg-black-200 transition-all border border-transparent hover:border-secondary group"
            >
              <div>
                <p className="text-secondary text-[14px] uppercase tracking-wider mb-1">WeChat / 电话</p>
                <p className="text-white text-[18px] font-medium">18811475435</p>
              </div>
              <div className="text-white font-bold text-[14px] group-hover:text-[#915EFF] transition-colors">
                {copied === "wechat" ? "✅ 已复制" : "点击复制"}
              </div>
            </div>
          </div>

          <a
            href="mailto:xp268368@163.com"
            className='mt-4 bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary text-center hover:bg-black-200 transition-colors'
          >
            直接拉起邮箱发送
          </a>
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
