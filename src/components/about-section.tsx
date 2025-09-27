import { skills } from '@/lib/data';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-2">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            About Me
          </h2>
          <p className="max-w-[800px] text-muted-foreground md:text-lg">
            I am a passionate full-stack developer with a knack for creating
            dynamic and user-friendly web applications. With a strong
            foundation in both front-end and back-end technologies, I enjoy
            bringing ideas to life, from concept to deployment. I am always
            eager to learn new technologies and take on challenging
            projects.
          </p>
        </div>
        <div className="mt-8">
          <h3 className="font-headline text-2xl font-bold">My Skills</h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-3 rounded-lg bg-card p-3 shadow-sm transition-colors hover:bg-muted/50"
              >
                <skill.icon className="h-6 w-6 text-accent" />
                <span className="font-medium text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
