import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, GraduationCap, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LeadershipModal({ leader, onClose }) {
  useEffect(() => {
    if (!leader) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [leader, onClose]);

  if (!leader) return null;

  const initials = leader.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-background shadow-2xl"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute right-6 top-6 z-20 rounded-full p-2 hover:bg-muted transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid lg:grid-cols-5">
            {/* Photo */}
            <div className="lg:col-span-2 bg-muted">
              <div className="aspect-[4/5] lg:h-full">
                {leader.image ? (
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <span className="text-7xl font-bold text-primary">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3 p-8 lg:p-12">
              <span className="uppercase tracking-[0.25em] text-primary text-sm font-semibold">
                Leadership Profile
              </span>

              <h2 className="text-4xl font-bold mt-4">
                {leader.name}
              </h2>

              <p className="text-xl text-accent font-semibold mt-2">
                {leader.title}
              </p>

              {/* Biography */}
              <section className="mt-10">
                <h3 className="text-xl font-semibold mb-4">
                  Biography
                </h3>

                <p className="text-muted-foreground leading-8">
                  {leader.bio}
                </p>
              </section>

              {/* Highlights */}
              {leader.highlights?.length > 0 && (
                <section className="mt-10">
                  <h3 className="text-xl font-semibold mb-4">
                    Professional Highlights
                  </h3>

                  <div className="space-y-3">
                    {leader.highlights.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />

                        <span className="text-muted-foreground">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Education */}
              {leader.education?.length > 0 && (
                <section className="mt-10">
                  <div className="flex items-center gap-2 mb-4">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold">
                      Education
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {leader.education.map((edu, index) => (
                      <div
                        key={index}
                        className="border-l-2 border-primary pl-4"
                      >
                        <p className="font-semibold">
                          {edu.institution}
                        </p>

                        <p className="text-muted-foreground">
                          {edu.degree}
                        </p>

                        {edu.faculty && (
                          <p className="text-sm text-muted-foreground">
                            {edu.faculty}
                          </p>
                        )}

                        {edu.graduationYear && (
                          <p className="text-sm text-muted-foreground">
                            {edu.graduationYear}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Experience */}
              {leader.experience?.length > 0 && (
                <section className="mt-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-semibold">
                      Professional Experience
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {leader.experience.map((exp, index) => (
                      <div
                        key={index}
                        className="border-l-2 border-primary pl-4"
                      >
                        <p className="font-semibold">
                          {exp.position}
                        </p>

                        <p className="text-muted-foreground">
  {exp.organization}
</p>

{(exp.startDate || exp.current) && (
  <p className="text-sm text-muted-foreground">
    {exp.current
      ? `Since ${exp.startDate}`
      : exp.startDate && exp.endDate
      ? `${exp.startDate} – ${exp.endDate}`
      : exp.startDate}
  </p>
)}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Vision */}
              {leader.vision && (
                <section className="mt-10">
                  <h3 className="text-xl font-semibold mb-4">
                    Leadership Vision
                  </h3>

                  <blockquote className="border-l-4 border-primary pl-5 italic text-muted-foreground leading-8">
                    "{leader.vision}"
                  </blockquote>
                </section>
              )}

              <div className="mt-12">
                <Button onClick={onClose}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
    
    
  );
}