import { motion } from "framer-motion";

function InfoCard({
  icon,
  title,
  description,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`
        bg-card
        border
        border-border
        rounded-2xl
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:shadow-lg
        hover:border-primary/20
        ${className}
      `}
    >
      {icon && (
        <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
      )}

      <h3 className="text-lg font-semibold text-foreground mb-3">
        {title}
      </h3>

      {description && (
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default InfoCard;