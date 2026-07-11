import { motion } from 'framer-motion';
import { 
  BiBarChartAlt2, 
  BiCodeAlt, 
  BiBrain, 
  BiShieldQuarter, 
  BiWrench, 
  BiCheck 
} from 'react-icons/bi';
import { portfolioData } from '../data/portfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  BiBarChartAlt2,
  BiCodeAlt,
  BiBrain,
  BiShieldQuarter,
  BiWrench,
  BiCheck,
};

export function Services() {
  const { services } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5 } 
    }
  };

  const renderIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName] || BiCheck;
    return <IconComponent size={28} />;
  };

  return (
    <section id="services" className="section-padding section-wrapper-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Services & <span className="text-gradient">Offerings</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            className="title-line"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Leveraging my cross-functional skill set to deliver secure, intelligent, and analytics-driven software solutions.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid-layout grid-3"
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="service-card"
            >
              <div>
                {/* Icon wrapper */}
                <div className="service-icon flex-center">
                  {renderIcon(service.iconName)}
                </div>

                <h3 className="service-title">
                  {service.title}
                </h3>
                
                <p className="service-desc">
                  {service.description}
                </p>
              </div>

              <div className="service-inquire">
                <span>Inquire About Service</span>
                <span>➔</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Inline styles for responsive grid columns */}
      <style>{`
        @media (min-width: 768px) and (max-width: 1023px) {
          .grid-3 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
