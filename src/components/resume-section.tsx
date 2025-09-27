import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function ResumeSection() {
    return (
        <section id="resume" className="w-full py-16 md:py-24 lg:py-32 bg-card">
            <div className="container mx-auto px-4 md:px-6 text-center">
                 <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                    My Resume
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
                    Download my CV to get a more detailed look at my skills and experience.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <a href="#" download>
                        Download CV <Download className="ml-2 h-5 w-5" />
                    </a>
                </Button>
            </div>
        </section>
    );
}
