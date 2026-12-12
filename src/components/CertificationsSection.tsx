import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, ShieldCheck } from "lucide-react";
import certEkhie from "@/assets/cert-ekhie.jpg";
import certTata from "@/assets/cert-tata.jpg";
import certOracle from "@/assets/cert-oracle.jpg";
import certIda from "@/assets/cert-ida.jpg";
import certSupraja from "@/assets/cert-supraja.jpg";
import certNovitech from "@/assets/cert-novitech-masterclass.jpg";
import certCydenium from "@/assets/cert-cydenium.jpg";
import certZenith from "@/assets/cert-zenith.jpg";
import certSkillsync from "@/assets/cert-skillsync.jpg";
import certOasisCompletion from "@/assets/cert-oasis-completion.jpg";
import certOasisStar from "@/assets/cert-oasis-star.jpg";
import certSimats from "@/assets/cert-simats.jpg";
import certNexaura from "@/assets/cert-nexaura.jpg";
import certCisco from "@/assets/cert-cisco.jpg";
import certCursa from "@/assets/cert-cursa.jpg";
import certKaspersky from "@/assets/cert-kaspersky.jpg";
import certAmd from "@/assets/cert-amd.jpg";
import certPrepinsta from "@/assets/cert-prepinsta.jpg";
import certCursaTesting from "@/assets/cert-cursa-testing.jpg";

type CertificateItem = {
  src?: string;
  provider?: string;
  title?: string;
  detail?: string;
  alt: string;
};

const certificates: CertificateItem[] = [
  { src: certOasisCompletion, alt: "OASIS Infobyte - Web Development and Designing Internship Completion" },
  { src: certOasisStar, alt: "OASIS Infobyte - Star Performer of AICTE Internship" },
  { src: "/certificates/hackfront-india.jpg", alt: "HackFront India Edition 01, 2026 - Certificate of Participation" },
  { src: "/certificates/deloitte-cyber-job-simulation.png", alt: "Deloitte Cyber Job Simulation - Certificate of Completion" },
  { src: certAmd, alt: "AMD AI Academy - Kubernetes on AMD Instinct GPUs, From Zero to AI Inference" },
  { src: certPrepinsta, alt: "PrepInsta - Ethical Hacking Course Completion" },
  { src: certCursaTesting, alt: "Cursa - Software Testing for Beginners" },
  { src: certSimats, alt: "SIMATS Engineering - TechMaze at TechTrove 3.0 Achievement" },

  { src: certNexaura, alt: "NEXAURA'26 - Mind Maze Appreciation, New Prince Shri Bhavani College" },
  { src: certCisco, alt: "Cisco Networking Academy - Introduction to Cybersecurity" },
  { provider: "Microsoft Learn", title: "Azure Fundamentals", detail: "Cloud Computing · Benefits of Cloud Services", alt: "Microsoft Learn - Azure Fundamentals modules" },
  { provider: "Coursera", title: "Software Testing", detail: "Course completion", alt: "Coursera - Software Testing" },
  { src: certCursa, alt: "Cursa - Principles of Management Course Completion" },
  { src: certKaspersky, alt: "Kaspersky CTF - Participation" },
  { src: certEkhie, alt: "Ekhie Business Solutions - Web Developer Internship" },
  { src: certTata, alt: "Tata Strive & Microsoft - Cybersecurity Certificate" },
  { src: certOracle, alt: "Oracle Certified Foundations Associate" },
  { src: certIda, alt: "Industrial Design & Animations - UI/UX Internship" },
  { src: certSupraja, alt: "Supraja Technologies - Cyber Security & Ethical Hacking" },
  { src: certNovitech, alt: "NoviTech - Full Stack Development MasterClass" },
  { src: certCydenium, alt: "Cydenium - Ethical Hacking Masterclass" },
  { src: certZenith, alt: "Jeppiaar Engineering College - Zenith'26 Participation" },
  { src: certSkillsync, alt: "SkillSync - Front-End Developer Internship" },
];

const CertificationsSection = () => {
  const doubled = [...certificates, ...certificates];

  return (
    <section id="certifications" className="py-20 bg-card/30 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            My <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-16 h-1 shimmer-line rounded" />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mb-10">
        <Card className="overflow-hidden border-2 border-primary/30 bg-card shadow-lg">
          <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-3">
                <p className="text-sm font-semibold text-primary">EC-Council</p>
                <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">Completed</Badge>
              </div>
              <h3 className="text-xl font-bold text-foreground">Certified Ethical Hacker (CEH v13)</h3>
              <p className="mt-1 text-sm text-muted-foreground">Professional cybersecurity certification</p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <a href="/certificates/ceh-v13-certificate.pdf" target="_blank" rel="noopener noreferrer">
                View Certificate <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex w-max items-center gap-5 animate-marquee-fast hover:[animation-play-state:paused]">
          {doubled.map((cert, i) => (
            <div
              key={`r1-${i}`}
              className="h-40 w-64 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-card shadow-lg transition-all duration-300 hover:scale-[1.03] hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 md:h-52 md:w-80"
            >
              {cert.src ? (
                <img src={cert.src} alt={cert.alt} className="h-full w-full object-contain" loading="lazy" />
              ) : (
                <div className="flex h-full flex-col justify-center border-l-4 border-primary bg-gradient-to-br from-card to-primary/5 px-6 py-5">
                  <p className="mb-2 text-sm font-semibold text-primary">{cert.provider}</p>
                  <p className="text-xl font-bold text-foreground">{cert.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{cert.detail}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
