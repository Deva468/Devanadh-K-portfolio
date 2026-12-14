import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Languages, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { icon: Briefcase, label: "Internships", value: "5" },
  { icon: Award, label: "Certificates", value: "19+" },
  { icon: GraduationCap, label: "Study period", value: "2023–27" },
  { icon: Languages, label: "Languages", value: "3" },
];

const AboutSection = () => (
  <section id="about" className="relative overflow-hidden py-20 md:py-24">
    <div className="site-container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">A little about me</p>
            <h2 className="text-3xl font-bold md:text-4xl">
              About <span className="text-gradient">Me</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-2">
              <MapPin className="h-4 w-4 text-primary" /> Kanchipuram, India
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-2">
              <Languages className="h-4 w-4 text-primary" /> English · Tamil · Japanese (Learning)
            </span>
          </div>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <Card className="relative overflow-hidden border-border bg-card shadow-sm">
            <div className="absolute inset-y-0 left-0 w-1 bg-primary" />
            <CardContent className="flex h-full flex-col justify-center p-6 pl-8 md:p-9 md:pl-10">
              <p className="text-lg leading-relaxed text-foreground md:text-xl">
                I’m a B.E. Computer Science and Engineering student specializing in Cyber Security at Dhanalakshmi College of Engineering, with interests in software development, quality assurance, and building useful web products.
              </p>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Across internships and personal projects, I’ve worked with React, JavaScript, and Node.js, while exploring secure web development. My CoreDesk service desk project brings ticket management together with a later-added AI assistant using RAG and MCP.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Software Development", "Quality Assurance", "Cyber Security", "React.js"].map((item) => (
                  <span key={item} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                    {item}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="border-border bg-card sm:col-span-2">
              <CardContent className="flex h-full flex-col justify-center p-5 md:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Education</p>
                    <h3 className="font-semibold text-foreground">B.E. CSE (Cyber Security)</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">Dhanalakshmi College of Engineering · 2023–2027</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Current CGPA <span className="font-semibold text-primary">8.14 / 10</span>
                  <span className="ml-1 text-xs">through 6th semester</span>
                </p>
              </CardContent>
            </Card>
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -3 }}
              >
                <Card className="h-full border-border bg-card transition-colors hover:border-primary/40">
                  <CardContent className="flex h-full items-center gap-3 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <stat.icon className="h-5 w-5 text-primary" />
                    </span>
                    <div>
                      <p className="text-lg font-bold leading-tight text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;